"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useSyncExternalStore } from "react";

export interface RfqItem {
  id: string;
  title: string;
  category: string;
  specs: string;
  qty: string;
  addedAt: number;
}

interface RfqContextValue {
  items: RfqItem[];
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<RfqItem, "id" | "addedAt" | "qty"> & { qty?: string }) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: string) => void;
  clearItems: () => void;
  toastMessage: string | null;
}

const RfqContext = createContext<RfqContextValue | null>(null);

const STORAGE_KEY = "pfp_rfq_package_v1";
const EMPTY_ITEMS: RfqItem[] = [];

let cachedRaw: string | null = null;
let cachedItems: RfqItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) listener();
}

function readItemsSnapshot(): RfqItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? (parsed as RfqItem[]) : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeItems(next: RfqItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedItems = next;
  } catch {
    cachedItems = next;
  }
  emitChange();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getServerSnapshot(): RfqItem[] {
  return EMPTY_ITEMS;
}

export function RfqProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, readItemsSnapshot, getServerSnapshot);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback(
    (item: Omit<RfqItem, "id" | "addedAt" | "qty"> & { qty?: string }) => {
      const newItem: RfqItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: item.title,
        category: item.category,
        specs: item.specs,
        qty: item.qty || "TBC",
        addedAt: Date.now(),
      };
      writeItems([newItem, ...readItemsSnapshot()]);
      setToastMessage(`Added "${item.title}" to RFQ Package`);
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    writeItems(readItemsSnapshot().filter((x) => x.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: string) => {
    writeItems(readItemsSnapshot().map((x) => (x.id === id ? { ...x, qty } : x)));
  }, []);

  const clearItems = useCallback(() => writeItems([]), []);

  return (
    <RfqContext.Provider
      value={{
        items,
        drawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQty,
        clearItems,
        toastMessage,
      }}
    >
      {children}
      {toastMessage && (
        <div className="v2-toast" role="status" aria-live="polite">
          <span className="v2-toast-dot" />
          <span>{toastMessage}</span>
          <button type="button" className="v2-toast-btn" onClick={openDrawer}>
            View RFQ ({items.length})
          </button>
        </div>
      )}
    </RfqContext.Provider>
  );
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) {
    throw new Error("useRfq must be used inside RfqProvider");
  }
  return ctx;
}
