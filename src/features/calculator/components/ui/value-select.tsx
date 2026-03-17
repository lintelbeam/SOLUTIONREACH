import { SelectChevronIcon } from "@/features/calculator/components/ui/icons";

export function ValueSelect({
  value,
  options,
  onChange,
  formatLabel,
}: {
  value: number;
  options: number[];
  onChange: (value: number) => void;
  formatLabel?: (value: number) => string;
}) {
  return (
    <div className="relative w-fit">
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-12 w-[7.5rem] appearance-none rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 pr-10 text-[1.05rem] text-black outline-none transition focus:border-black"
      >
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
