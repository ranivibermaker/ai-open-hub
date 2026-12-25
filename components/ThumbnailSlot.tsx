import { getCategoryByName } from "@/lib/site";

type ThumbnailSlotProps = {
  title: string;
  category: string;
  src?: string | null;
  variant?: "card" | "hero";
};

export function ThumbnailSlot({
  title,
  category,
  src,
  variant = "card",
}: ThumbnailSlotProps) {
  const meta = getCategoryByName(category);
  const tone = meta?.tone === "ai" ? "ai" : "warm";
  const shortName = meta?.shortName ?? category;

  if (src) {
    return (
      <div className={`thumb thumb-${variant} thumb-${tone}`}>
        {/* Designer thumbnails can be dropped in later via the post JSON thumbnail field. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title} 썸네일`} />
      </div>
    );
  }

  return (
    <div
      className={`thumb thumb-${variant} thumb-${tone} thumb-placeholder`}
      role="img"
      aria-label={`${title} 썸네일 자리`}
    >
      <span className="thumb-kicker">
        <span className="moon-mark moon-mark-sm" aria-hidden="true" />
        {shortName}
      </span>
      <span className="thumb-label">{title}</span>
      <span className="thumb-foot">
        <span>영란대표</span>
        <span>sallyymoon.com</span>
      </span>
    </div>
  );
}
