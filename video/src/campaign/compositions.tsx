import React from "react";
import { Composition, Sequence, useCurrentFrame } from "remotion";
import { useCampaignFonts } from "./fonts";
import { ContentSlide, CtaSlide, TitleSlide } from "./slides";
import { DARK, LIGHT, Mode } from "./theme";
import type { ReleaseSpec } from "./types";
import example from "./example.json";

const FPS = 30;
const TITLE_SECONDS = 4.5;
const SLIDE_SECONDS = 7;
const CTA_SECONDS = 4.5;

/** One slide per frame, for `remotion still`. */
export const ReleaseCarousel: React.FC<ReleaseSpec> = (spec) => {
  const ready = useCampaignFonts();
  const frame = useCurrentFrame();
  const total = spec.slides.length + 2;
  if (!ready) return null;
  return (
    <Mode.Provider value={{ animated: false, palette: LIGHT }}>
      {frame === 0 ? (
        <TitleSlide spec={spec} arrow />
      ) : frame <= spec.slides.length ? (
        <ContentSlide
          spec={spec}
          slide={spec.slides[frame - 1]}
          page={`${frame + 1}/${total}`}
          arrow
        />
      ) : (
        <CtaSlide spec={spec} />
      )}
    </Mode.Provider>
  );
};

const sceneFrames = (spec: ReleaseSpec) => [
  Math.round((spec.title.seconds ?? TITLE_SECONDS) * FPS),
  ...spec.slides.map((s) => Math.round((s.seconds ?? SLIDE_SECONDS) * FPS)),
  Math.round((spec.cta.seconds ?? CTA_SECONDS) * FPS),
];

/** The same slides, animated on a dark theme. Silent, like the existing videos. */
export const ReleaseVideo: React.FC<ReleaseSpec> = (spec) => {
  const ready = useCampaignFonts();
  const frames = sceneFrames(spec);
  let from = 0;
  if (!ready) return null;
  return (
    <Mode.Provider value={{ animated: true, palette: DARK }}>
      {frames.map((durationInFrames, i) => {
        const start = from;
        from += durationInFrames;
        return (
          <Sequence key={i} from={start} durationInFrames={durationInFrames}>
            {i === 0 ? (
              <TitleSlide spec={spec} />
            ) : i <= spec.slides.length ? (
              <ContentSlide spec={spec} slide={spec.slides[i - 1]} />
            ) : (
              <CtaSlide spec={spec} />
            )}
          </Sequence>
        );
      })}
    </Mode.Provider>
  );
};

/** Pass a spec from campaigns/<name>/specs with --props to render another release. */
export const CampaignCompositions: React.FC = () => (
  <>
    <Composition
      id="ReleaseCarousel"
      component={ReleaseCarousel}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={6}
      defaultProps={example as ReleaseSpec}
      calculateMetadata={({ props }) => ({ durationInFrames: props.slides.length + 2 })}
    />
    <Composition
      id="ReleaseVideo"
      component={ReleaseVideo}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={900}
      defaultProps={example as ReleaseSpec}
      calculateMetadata={({ props }) => ({
        durationInFrames: sceneFrames(props).reduce((a, b) => a + b, 0),
      })}
    />
  </>
);
