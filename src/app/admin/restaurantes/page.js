"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import SearchBar from "@/components/common/SearchBar";
import FilterChips from "@/components/common/FilterChips";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import RestaurantsTable from "@/components/admin/RestaurantsTable";
import { ADMIN_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";

const STATUS_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "APROVADO", label: "Aprovados" },
  { value: "PENDENTE", label: "Pendentes" },
  { value: "REJEITADO", label: "Rejeitados" },
  { value: "BLOQUEADO", label: "Bloqueados" },
];

function AdminRestaurantesContent() {
  const [status, setStatus] = useState("");
  const [busca, setBusca] = useState("");
  const [restaurantes, setRestaurantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  function carregar() {
    setLoading(true);
    restauranteService
      .list({ status: status || undefined, nome: busca || undefined, limit: 50, auth: true })
      .then((res) => setRestaurantes(res.items))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const timeout = setTimeout(carregar, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, busca]);

  async function handleSave(id, data) {
    setErro("");
    try {
      await restauranteService.update(id, data);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function handleBlock(id, bloquear) {
    setErro("");
    try {
      await restauranteService.update(id, { status: bloquear ? "BLOQUEADO" : "APROVADO" });
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Tem certeza que deseja excluir este restaurante? Essa ação não pode ser desfeita.")) return;
    setErro("");
    try {
      await restauranteService.remove(id);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Restaurantes" subtitle="Gerencie todos os restaurantes da plataforma" />
      <div className="container">
        <AlertMessage type="danger">{erro}</AlertMessage>

        <div className="mb-3">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar restaurante..." />
        </div>
        <div className="mb-4">
          <FilterChips options={STATUS_OPTIONS} activeValue={status} onSelect={setStatus} />
        </div>

        {loading && <LoadingState />}
        {!loading && restaurantes.length === 0 && <EmptyState title="Nenhum restaurante encontrado" />}
        {!loading && restaurantes.length > 0 && (
          <RestaurantsTable restaurantes={restaurantes} onSave={handleSave} onBlock={handleBlock} onDelete={handleDelete} />
        )}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminRestaurantesPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminRestaurantesContent />
    </ProtectedRoute>
  );
}
