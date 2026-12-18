"use client";

import { useEffect, useRef } from "react";

interface OptimizedVideoProps {
  src: string;
  className?: string;
  poster?: string;
  preload?: "none" | "metadata" | "auto";
  priority?: boolean;
  /** When false (e.g. inactive carousel slide), video will not download or decode until active. */
  active?: boolean;
  /** Skip the WebM source — useful when the WebM is larger than the MP4. */
  noWebm?: boolean;
}

/**
 * OptimizedVideo — serves WebM (VP9) with MP4 fallback, poster frame,
 * data-saver detection, and active-slide-only loading so hidden hero slides
 * don't waste 5+ MB of bandwidth on initial page load.
 */
export default function OptimizedVideo({
  src,
  className = "",
  poster,
  preload,
  priority = false,
  active = true,
  noWebm = false,
}: OptimizedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const webmSrc = src.replace(/\.mp4$/, ".webm");
  const posterSrc = poster || src.replace(/\.mp4$/, "-poster.jpg");
  const effectivePreload = !active ? "none" : priority ? "metadata" : preload || "none";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || conn?.effectiveType === "2g") {
      return;
    }

    if (!active) {
      video.pause();
      return;
    }

    if (priority) {
      video.play().catch(() => {});
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.load();
            video.play().catch(() => {});
            obs.unobserve(video);
          }
        });
      },
      { rootMargin: "200px" }
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, [priority, active]);

  return (
    <video
      ref={videoRef}
      className={className}
      poster={posterSrc}
      preload={effectivePreload}
      autoPlay={priority && active}
      loop
      muted
      playsInline
    >
      {active && !noWebm && <source src={webmSrc} type="video/webm" />}
      {active && <source src={src} type="video/mp4" />}
    </video>
  );
}
