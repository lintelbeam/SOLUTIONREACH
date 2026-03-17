import { SelectChevronIcon } from "@/features/calculator/components/ui/icons";

export function PlainSelect({
  value,
  onChange,
  options,
  className,
  formatLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  className?: string;
  formatLabel?: (value: string) => string;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 pr-11 text-[1.05rem] text-black outline-none transition focus:border-black"
      >
        <option value="">Choose insurance companies</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {formatLabel ? formatLabel(option) : option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
        <SelectChevronIcon />
      </span>
    </div>
  );
}
