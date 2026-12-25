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
  if (src) {
    return (
      <div className={`thumb thumb-${variant}`}>
        {/* Designer thumbnails can be dropped in later via the post JSON thumbnail field. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title} 썸네일`} />
      </div>
    );
  }

  return (
    <div
      className={`thumb thumb-${variant} thumb-placeholder`}
      role="img"
      aria-label={`${title} 썸네일 자리`}
    >
      <span className="thumb-kicker">{category}</span>
      <span className="thumb-label">16:9 썸네일 자리</span>
      <span className="thumb-note">이후 @디자인 이미지를 넣을 수 있습니다</span>
    </div>
  );
}
