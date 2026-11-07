import React, { useEffect, useRef, useState } from "react";

interface AdSlotProps {
  id: string;
  adUnit: string;
  adSlot?: string;
  format?: "rectangle" | "leaderboard" | "billboard" | "halfpage" | "incontent";
  className?: string;
  minHeight?: number | string;
}

export default function AdSlot({
  id,
  adUnit,
  adSlot,
  format = "rectangle",
  className = "",
  minHeight,
}: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const [isFilled, setIsFilled] = useState(false);

  // Trigger Mediavine / Journey rendering when this slot mounts in the SPA DOM
  useEffect(() => {
    const notifyAdEngines = () => {
      const w = window as any;
      try {
        if (w.journey && typeof w.journey.renderAds === "function") {
          w.journey.renderAds();
        } else if (w.journey && typeof w.journey.refresh === "function") {
          w.journey.refresh();
        }
        if (w.$adManagementConfig && typeof w.$adManagementConfig.refresh === "function") {
          w.$adManagementConfig.refresh();
        }
        if (w.$adManagementConfig?.web && typeof w.$adManagementConfig.web.refresh === "function") {
          w.$adManagementConfig.web.refresh();
        }
      } catch (err) {
        // Safe silent catch
      }
    };

    const t1 = setTimeout(notifyAdEngines, 60);
    const t2 = setTimeout(notifyAdEngines, 300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [id, adUnit]);

  useEffect(() => {
    const el = adRef.current;
    if (!el) return;

    const checkFilled = () => {
      // Check if real ad content (iframe, img, or script-injected ad container) has been loaded
      const hasIframe = el.querySelector("iframe") !== null;
      const hasImg = el.querySelector("img") !== null;
      const hasAdContent = el.querySelector(".mv-ad-content, [data-mv-rendered], [data-ad-rendered]") !== null;
      const hasSubstantiveChildren = Array.from(el.children).some(
        (child: Element) => 
          !child.classList.contains("sr-only") && 
          !child.classList.contains("ad-fallback-placeholder") && 
          child.tagName !== "SPAN"
      );

      const filled = Boolean(hasIframe || hasImg || hasAdContent || hasSubstantiveChildren);
      setIsFilled((prev) => (prev !== filled ? filled : prev));
    };

    checkFilled();

    const observer = new MutationObserver(() => {
      checkFilled();
    });

    observer.observe(el, { childList: true, subtree: true, attributes: true });

    return () => observer.disconnect();
  }, []);

  // Format-specific class names for layout stability (anti-CLS)
  const formatClasses = {
    rectangle: "ad-slot-rectangle",
    leaderboard: "ad-slot-leaderboard",
    billboard: "ad-slot-billboard",
    halfpage: "ad-slot-halfpage",
    incontent: "ad-slot-incontent",
  }[format];

  // Default height according to format to prevent CLS
  const defaultMinHeights: Record<string, number> = {
    rectangle: 250,
    incontent: 250,
    billboard: 250,
    leaderboard: 90,
    halfpage: 600,
  };
  const resolvedMinHeight = minHeight || defaultMinHeights[format] || 250;
  const heightStyle = typeof resolvedMinHeight === "number" ? `${resolvedMinHeight}px` : resolvedMinHeight;

  const fillStateClass = isFilled ? "ad-slot-filled" : "ad-slot-pending";

  return (
    <div
      ref={adRef}
      id={id}
      className={`mediavine-ad ad-slot mv-ad-box journey-ad content-ad ${formatClasses} ${fillStateClass} ${className}`}
      data-ad-unit={adUnit}
      data-ad-slot={adSlot || adUnit}
      data-mv-ad={adUnit}
      data-journey-ad={adUnit}
      style={{ minHeight: heightStyle }}
      role="region"
      aria-label="Espace publicitaire"
    >
      {!isFilled && (
        <div className="ad-fallback-placeholder flex flex-col items-center justify-center text-center p-3 select-none pointer-events-none w-full h-full text-slate-400">
          <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">
            Publicité • Espace Annonceur
          </span>
          <span className="text-[11px] text-slate-400/80 mt-1">
            ZoneTalent Partenaires
          </span>
        </div>
      )}
      <span className="sr-only">Espace publicitaire Mediavine</span>
    </div>
  );
}
