// Single source for Ali's photo badge (shown floating over the hero's 3D
// scene). The image itself lives at public/images/ali-hero-badge.png —
// replace that file to update the photo everywhere, since every place that
// shows Ali renders <AliPortrait />. The source image is already a
// pre-cropped circular cutout with a transparent background, so it's shown
// with object-contain (no further cropping/clipping needed).
import { CONSULTANT_NAME, TITLE } from "../../lib/constants";

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}images/ali-hero-badge.png`;

export function AliPortrait({ className = "" }: { className?: string }) {
  return (
    <div
      className={`glass-panel flex items-center gap-3 rounded-full py-2 pl-2 pr-4 shadow-[0_12px_30px_rgba(20,18,14,0.10)] ${className}`}
    >
      <div className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
        <div
          className="absolute -inset-1.5 rounded-full bg-(--color-mocha)/20 blur-md"
          aria-hidden
        />
        <img
          src={PORTRAIT_SRC}
          alt={`${CONSULTANT_NAME}, ${TITLE}`}
          className="relative h-full w-full object-contain"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-(--color-ivory)">{CONSULTANT_NAME}</span>
        <span className="text-[11px] text-(--color-mist)">{TITLE}</span>
      </div>
    </div>
  );
}
