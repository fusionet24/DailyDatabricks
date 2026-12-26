import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

// Local copies, so campaign renders don't depend on fonts.gstatic.com.
const FACES: Array<[family: string, file: string, weight: string]> = [
  ["Campaign Oswald", "Oswald.woff2", "400 700"],
  ["Campaign Mono", "JetBrainsMono.woff2", "400 700"],
  ["Campaign Poppins", "Poppins-400.woff2", "400"],
  ["Campaign Poppins", "Poppins-500.woff2", "500"],
  ["Campaign Poppins", "Poppins-600.woff2", "600"],
  ["Campaign Poppins", "Poppins-700.woff2", "700"],
];

const loadFonts = async () => {
  await Promise.all(
    FACES.map(async ([family, file, weight]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {
        weight,
      });
      document.fonts.add(await face.load());
    }),
  );
};
let loading: Promise<void> | undefined;

/**
 * Hold the render until the fonts are ready, and return whether they are.
 *
 * delayRender() has to run inside a component. Remotion resets its list of
 * handles while the bundle loads, so a handle created at module level is lost
 * and the render fails after 28 seconds.
 */
export const useCampaignFonts = () => {
  const [handle] = useState(() => delayRender("Loading campaign fonts"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loading ??= loadFonts();
    loading.then(() => setReady(true)).catch(cancelRender);
  }, []);
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  return ready;
};

let canvas: CanvasRenderingContext2D | null = null;

/** Width of the widest line in em. Call it only after the fonts are ready. */
export const widthInEm = (lines: string[], family: string, weight: number) => {
  canvas ??= document.createElement("canvas").getContext("2d");
  if (!canvas) throw new Error("No 2D canvas to measure text with");
  canvas.font = `${weight} 100px ${family}`;
  const context = canvas;
  return Math.max(...lines.map((l) => context.measureText(l).width)) / 100;
};

export const FONT = {
  display: "'Campaign Oswald', Oswald, sans-serif",
  body: "'Campaign Poppins', Poppins, sans-serif",
  code: "'Campaign Mono', 'JetBrains Mono', monospace",
} as const;
