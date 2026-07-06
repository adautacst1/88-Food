"use client";

/**
 * Barra de busca reutilizavel.
 * Props: value, onChange(value), placeholder
 */
export default function SearchBar({ value, onChange, placeholder = "Buscar..." }) {
  return (
    <div className="search-bar-88food d-flex align-items-center gap-2">
      <i className="bi bi-search text-secondary" />
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
      />
    </div>
  );
}
