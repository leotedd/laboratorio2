type Props = { value: string; onChange: (v: string) => void; placeholder?: string; };
export default function SearchBar({ value, onChange, placeholder="Buscar por título…" }: Props) {
  return (
    <input
      className="input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Buscar productos por título"
    />
  );
}
