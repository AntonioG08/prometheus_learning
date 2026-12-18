// Scales the private layout down on desktop screens smaller than the POC design
// (1344 x 930), so the whole landing page fits without scrolling. It works like
// the browser zoom (Ctrl and minus), but automatic. Never below 70%, so text stays
// readable, and never above 100%. Phones and tablets are left alone.
import { useEffect, useState } from "react";

const DESIGN_WIDTH = 1344;
const DESIGN_HEIGHT = 930;
const MIN_SCALE = 0.7;
const DESKTOP_MIN_WIDTH = 1024;

function computeScale(): number {
  if (window.innerWidth < DESKTOP_MIN_WIDTH) {
    return 1;
  }
  const fit = Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
  return Math.min(1, Math.max(MIN_SCALE, fit));
}

export function useFitToScreen(): number {
  const [scale, setScale] = useState(computeScale);

  useEffect(() => {
    const onResize = () => setScale(computeScale());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return scale;
}
