import { Search } from "lucide-react";
export default function SearchBar({
  value,
  onChange,
  placeholder = "Search sales, items or neighborhoods...",
}) {
  return (
    <div className="search-wrap">
      <Search className="search-icon" size={18} />
      <input
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
