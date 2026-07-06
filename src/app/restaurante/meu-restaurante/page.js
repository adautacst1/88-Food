"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import AlertMessage from "@/components/common/AlertMessage";
import PrimaryButton from "@/components/common/PrimaryButton";
import StatusBadge from "@/components/common/StatusBadge";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import { useAuth } from "@/hooks/useAuth";
import restauranteService from "@/services/restauranteService";

function MeuRestauranteContent() {
  const { user, refreshMe } = useAuth();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    if (!user?.restaurante?.id) return;
    restauranteService
      .getById(user.restaurante.id)
      .then((r) =>
        setForm({ nome: r.nome, descricao: r.descricao || "", telefone: r.telefone || "", endereco: r.endereco || "", status: r.status })
      )
      .finally(() => setLoading(false));
  }, [user]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    setErro("");
    setSucesso("");
    try {
      await restauranteService.update(user.restaurante.id, {
        nome: form.nome,
        descricao: form.descricao,
        telefone: form.telefone,
        endereco: form.endereco,
      });
      await refreshMe();
      setSucesso("Informações atualizadas com sucesso!");
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Meu restaurante" subtitle="Edite as informações da sua loja" />
      <div className="container" style={{ maxWidth: 560 }}>
        {loading || !form ? (
          <LoadingState />
        ) : (
          <form onSubmit={handleSubmit} className="card-88food p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fw-semibold">Status do cadastro</span>
              <StatusBadge status={form.status} />
            </div>

            <AlertMessage type="danger">{erro}</AlertMessage>
            <AlertMessage type="success">{sucesso}</AlertMessage>

            <div className="mb-3">
              <label className="form-label fw-semibold">Nome do restaurante</label>
              <input className="form-control rounded-3" value={form.nome} onChange={(e) => update("nome", e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Descrição</label>
              <textarea className="form-control rounded-3" rows={3} value={form.descricao} onChange={(e) => update("descricao", e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Telefone</label>
              <input className="form-control rounded-3" value={form.telefone} onChange={(e) => update("telefone", e.target.value)} />
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Endereço</label>
              <input className="form-control rounded-3" value={form.endereco} onChange={(e) => update("endereco", e.target.value)} />
            </div>
            <PrimaryButton type="submit" loading={salvando} className="w-100">
              Salvar alterações
            </PrimaryButton>
          </form>
        )}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function MeuRestaurantePage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <MeuRestauranteContent />
    </ProtectedRoute>
  );
}
