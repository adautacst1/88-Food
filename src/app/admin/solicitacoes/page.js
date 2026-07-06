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
import RequestCard from "@/components/admin/RequestCard";
import ChecklistPanel from "@/components/admin/ChecklistPanel";
import { ADMIN_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";

const STATUS_OPTIONS = [
  { value: "PENDENTE", label: "Pendentes" },
  { value: "APROVADO", label: "Aprovados" },
  { value: "REJEITADO", label: "Rejeitados" },
];

function SolicitacoesContent() {
  const [status, setStatus] = useState("PENDENTE");
  const [busca, setBusca] = useState("");
  const [restaurantes, setRestaurantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  function carregar() {
    setLoading(true);
    restauranteService
      .list({ status, nome: busca || undefined, limit: 50, auth: true })
      .then((res) => setRestaurantes(res.items))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const timeout = setTimeout(carregar, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, busca]);

  async function handleApprove(id) {
    setErro("");
    try {
      await restauranteService.aprovar(id);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function handleReject(id, motivo) {
    setErro("");
    try {
      await restauranteService.rejeitar(id, motivo);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Solicitações de cadastro" subtitle="Analise e aprove novos restaurantes" />
      <div className="container">
        <AlertMessage type="danger">{erro}</AlertMessage>

        <div className="mb-3">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar restaurante..." />
        </div>
        <div className="mb-4">
          <FilterChips options={STATUS_OPTIONS} activeValue={status} onSelect={setStatus} />
        </div>

        {status === "PENDENTE" && <ChecklistPanel />}

        {loading && <LoadingState />}
        {!loading && restaurantes.length === 0 && <EmptyState title="Nenhuma solicitação encontrada" />}
        {!loading &&
          restaurantes.map((r) => (
            <RequestCard key={r.id} restaurante={r} onApprove={handleApprove} onReject={handleReject} />
          ))}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function SolicitacoesPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <SolicitacoesContent />
    </ProtectedRoute>
  );
}
