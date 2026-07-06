"use client";

/**
 * Chips de filtro reutilizaveis (status, categoria, periodo, etc.)
 * Props: options = [{ value, label }], activeValue, onSelect(value)
 */
export default function FilterChips({ options, activeValue, onSelect }) {
  return (
    <div className="d-flex gap-2 flex-wrap overflow-auto pb-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`chip ${activeValue === opt.value ? "active" : ""}`}
          onClick={() => onSelect(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
