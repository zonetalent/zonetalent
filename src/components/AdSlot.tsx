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

  useEffect(() => {
    const el = adRef.current;
    if (!el) return;

    const checkFilled = () => {
      // Check if real ad content (iframe, img, or script-injected ad container) has been loaded
      const hasIframe = el.querySelector("iframe") !== null;
      const hasImg = el.querySelector("img") !== null;
      const hasAdContent = el.querySelector(".mv-ad-content, [data-mv-rendered], [data-ad-rendered]") !== null;
      const hasSubstantiveChildren = Array.from(el.children).some(
        (child: Element) => !child.classList.contains("sr-only") && child.tagName !== "SPAN"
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

  // If not filled, add ad-slot-empty class to collapse and hide empty borders / labels
  const fillStateClass = isFilled ? "ad-slot-filled" : "ad-slot-empty";

  return (
    <div
      ref={adRef}
      id={id}
      className={`mediavine-ad ad-slot mv-ad-box journey-ad ${formatClasses} ${fillStateClass} ${className}`}
      data-ad-unit={adUnit}
      data-ad-slot={adSlot || adUnit}
      data-mv-ad={adUnit}
      style={isFilled && minHeight ? { minHeight, containIntrinsicSize: `auto ${minHeight}px` } : undefined}
      role="region"
      aria-label="Espace publicitaire"
    >
      {/* Mediavine script injects dynamic creative here when live */}
      <span className="sr-only">Espace publicitaire Mediavine</span>
    </div>
  );
}
