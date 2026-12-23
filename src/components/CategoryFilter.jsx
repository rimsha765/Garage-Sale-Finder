import { categories } from "../data/sales";
export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="toolbar" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-chip ${value === category ? "selected" : ""}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
