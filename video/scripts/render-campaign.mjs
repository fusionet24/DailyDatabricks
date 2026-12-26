#!/usr/bin/env node
/**
 * Render campaign media from JSON specs.
 *
 *   node scripts/render-campaign.mjs ../campaigns/merge-into-2027                 everything
 *   node scripts/render-campaign.mjs ../campaigns/merge-into-2027 undrop bin-by   some slugs
 *
 * Reads   <campaign>/specs/carousels/<slug>.json and <campaign>/specs/videos/<slug>.json
 * Writes  <campaign>/carousels/<slug>.pdf and <campaign>/videos/<slug>.mp4
 *
 * Set BROWSER_EXECUTABLE to use an existing Chrome Headless Shell.
 * Needs python3 with Pillow for the PDF step, like the other scripts in this repo.
 */
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderMedia,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const [campaignArg, ...only] = process.argv.slice(2);
if (!campaignArg) {
  console.error("Usage: render-campaign.mjs <campaign-folder> [slug ...]");
  process.exit(1);
}
const campaign = path.resolve(campaignArg);
const browserExecutable = process.env.BROWSER_EXECUTABLE ?? null;

const specs = (kind) => {
  const dir = path.join(campaign, "specs", kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
    .filter((s) => only.length === 0 || only.includes(s.slug));
};

const serveUrl = await bundle({
  entryPoint: path.join(here, "../src/campaign/entry.ts"),
  publicDir: path.join(here, "../public"),
});
const browser = await openBrowser("chrome", { browserExecutable });
const shared = { serveUrl, puppeteerInstance: browser, browserExecutable };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "campaign-"));

const renderCarousel = async (spec) => {
  const composition = await selectComposition({
    ...shared,
    id: "ReleaseCarousel",
    inputProps: spec,
  });
  const slides = [];
  for (let frame = 0; frame < composition.durationInFrames; frame++) {
    const output = path.join(tmp, `${spec.slug}-${frame}.png`);
    await renderStill({ ...shared, composition, inputProps: spec, frame, output, scale: 2 });
    slides.push(output);
  }
  const pdf = path.join(campaign, "carousels", `${spec.slug}.pdf`);
  fs.mkdirSync(path.dirname(pdf), { recursive: true });
  execFileSync("python3", [path.join(here, "../../scripts/slides_to_pdf.py"), pdf, ...slides]);
  console.log("carousel", path.relative(process.cwd(), pdf));
};

const renderVideo = async (spec) => {
  const composition = await selectComposition({
    ...shared,
    id: "ReleaseVideo",
    inputProps: spec,
  });
  const outputLocation = path.join(campaign, "videos", `${spec.slug}.mp4`);
  await renderMedia({
    ...shared,
    composition,
    inputProps: spec,
    codec: "h264",
    crf: 20,
    outputLocation,
  });
  const seconds = (composition.durationInFrames / composition.fps).toFixed(1);
  console.log("video", path.relative(process.cwd(), outputLocation), `${seconds}s`);
};

try {
  // Stills are light, so run three carousels at a time. Videos already use all cores.
  const queue = specs("carousels");
  await Promise.all(
    [0, 1, 2].map(async () => {
      while (queue.length) await renderCarousel(queue.shift());
    }),
  );
  for (const spec of specs("videos")) await renderVideo(spec);
} finally {
  await browser.close({ silent: true });
  fs.rmSync(tmp, { recursive: true, force: true });
}
