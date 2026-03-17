export function TextInput({
  value,
  placeholder,
  onChange,
  type = "text",
}: {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: "text" | "email";
}) {
  return (
    <input
      value={value}
      type={type}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="h-12 w-full rounded-[0.65rem] border border-black/45 bg-[#efefef] px-4 text-[1.05rem] text-black outline-none transition placeholder:text-black/35 focus:border-black"
    />
  );
}
