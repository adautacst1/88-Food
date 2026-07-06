import RestaurantRow from "./RestaurantRow";

/**
 * Tabela de restaurantes cadastrados, com acoes administrativas.
 * Props: restaurantes, onSave, onBlock, onDelete
 */
export default function RestaurantsTable({ restaurantes, onSave, onBlock, onDelete }) {
  return (
    <div className="card-88food p-3">
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr className="text-secondary small text-uppercase">
              <th>Nome</th>
              <th>Endereço</th>
              <th>Status</th>
              <th className="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            {restaurantes.map((r) => (
              <RestaurantRow key={r.id} restaurante={r} onSave={onSave} onBlock={onBlock} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
