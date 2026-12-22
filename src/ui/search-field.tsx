interface SearchFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function SearchField({ label, value, onChange }: SearchFieldProps) {
  return (
    <label className="flex min-w-0 items-center gap-3 border-b border-haze text-stone transition-colors focus-within:border-bone focus-within:text-bone">
      <span>{label}</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full min-w-0 bg-transparent py-1 text-bone outline-none sm:w-44"
      />
    </label>
  );
}
