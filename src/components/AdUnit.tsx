import React, { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

interface AdUnitProps {
  /**
   * Google AdSense publisher ID (ca-pub-...)
   */
  adClient?: string;
  /**
   * Google AdSense slot ID
   */
  adSlot: string;
  /**
   * Layout format
   */
  adFormat?: "auto" | "rectangle" | "horizontal" | "vertical" | "fluid";
  /**
   * Whether the ad unit is full width responsive
   */
  fullWidthResponsive?: boolean;
  /**
   * Minimum height in px to reserve space and eliminate Cumulative Layout Shift (CLS)
   */
  minHeight?: number;
  /**
   * Optional custom styling
   */
  className?: string;
  /**
   * Display label for ad compliance
   */
  label?: string;
}

/**
 * Reusable Google AdSense & Mediavine-compatible ad unit for React SPAs.
 * Safely mounts `<ins class="adsbygoogle">` inside `useEffect` post-hydration.
 * Prevents CLS through reserved minimum height placeholder.
 * Never placed on transactional or confirmation pages.
 */
export default function AdUnit({
  adClient = "ca-pub-4438689819922760",
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
  minHeight = 280,
  className = "",
  label = "Publicité partenaire"
}: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const insRef = useRef<HTMLModElement>(null);
  const [isRendered, setIsRendered] = useState(false);
  const pushedRef = useRef(false);

  useEffect(() => {
    // Only execute on browser client
    if (typeof window === "undefined") return;

    const ins = insRef.current;
    if (!ins) return;

    // Guard against multiple pushes in React strict mode or re-renders
    if (pushedRef.current) return;

    const tryPushAd = () => {
      try {
        if (ins && ins.getAttribute("data-adsbygoogle-status") !== "done") {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          pushedRef.current = true;
          setIsRendered(true);
        }
      } catch (err) {
        // Suppress benign AdSense push errors on rapid route changes
      }
    };

    // Give DOM a microtask tick to ensure the container is stable in the layout
    const timer = setTimeout(() => {
      tryPushAd();
    }, 150);

    return () => {
      clearTimeout(timer);
    };
  }, [adSlot]);

  return (
    <aside
      ref={containerRef}
      className={`adunit-container my-6 w-full flex flex-col items-center justify-center overflow-hidden transition-all duration-200 ${className}`}
      style={{ minHeight: `${minHeight}px` }}
      aria-label={label}
    >
      <div className="w-full flex items-center justify-between px-2 py-1 text-[10px] uppercase font-mono tracking-wider text-slate-400">
        <span>{label}</span>
        <span className="text-[9px] text-slate-400 font-sans">ZoneTalent</span>
      </div>

      <div
        className="w-full bg-slate-50/70 border border-slate-200/80 rounded-2xl flex items-center justify-center p-2 shadow-xs"
        style={{ minHeight: `${minHeight - 24}px` }}
      >
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: "block", width: "100%", minHeight: `${minHeight - 40}px` }}
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
        />
      </div>
    </aside>
  );
}
