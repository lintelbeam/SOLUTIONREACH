export function Chip({
  label,
  onRemove,
  className,
}: {
  label: string;
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex h-11 items-center gap-3 rounded-[0.6rem] border border-black/45 bg-[#efefef] px-5 text-[1.04rem] text-black ${className ?? ""}`}
    >
      <span>{label}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="text-lg leading-none text-black/80 transition hover:text-black"
        >
          x
        </button>
      ) : null}
    </div>
  );
}
