/**
 * Badge visual padronizado para status de pedidos e restaurantes.
 * Props: status (string), labels (map opcional)
 */
const LABELS = {
  RECEBIDO: "Recebido",
  EM_PREPARO: "Em preparo",
  EM_ROTA: "Em rota",
  ENTREGUE: "Entregue",
  CANCELADO: "Cancelado",
  PENDENTE: "Pendente",
  APROVADO: "Aprovado",
  REJEITADO: "Rejeitado",
  BLOQUEADO: "Bloqueado",
  ATIVO: "Ativo",
};

export default function StatusBadge({ status }) {
  if (!status) return null;
  const cls = `badge-status badge-${status.toLowerCase()}`;
  return <span className={cls}>{LABELS[status] || status}</span>;
}
