/**
 * Estado de carregamento padronizado enquanto os dados sao buscados na API.
 */
export default function LoadingState({ label = "Carregando..." }) {
  return (
    <div className="loading-state-88food">
      <div className="spinner-border text-warning" role="status" />
      <p className="mt-3 mb-0">{label}</p>
    </div>
  );
}
