"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import SearchBar from "@/components/common/SearchBar";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import { ADMIN_NAV } from "@/lib/navItems";
import clienteService from "@/services/clienteService";

function AdminClientesContent() {
  const [busca, setBusca] = useState("");
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  function carregar() {
    setLoading(true);
    clienteService
      .list({ nome: busca || undefined, limit: 50 })
      .then((res) => setClientes(res.items))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const timeout = setTimeout(carregar, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca]);

  async function handleBloquear(id, bloqueado) {
    setErro("");
    try {
      await clienteService.bloquear(id, bloqueado);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function handleExcluir(id) {
    if (!confirm("Tem certeza que deseja excluir este cliente?")) return;
    setErro("");
    try {
      await clienteService.remove(id);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Clientes" subtitle="Gerencie os clientes cadastrados" />
      <div className="container">
        <AlertMessage type="danger">{erro}</AlertMessage>

        <div className="mb-4">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar por nome..." />
        </div>

        {loading && <LoadingState />}
        {!loading && clientes.length === 0 && <EmptyState title="Nenhum cliente encontrado" />}

        {!loading && clientes.length > 0 && (
          <div className="card-88food p-3">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr className="text-secondary small text-uppercase">
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Status</th>
                    <th className="text-end">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((c) => (
                    <tr key={c.id}>
                      <td className="fw-semibold">{c.nome}</td>
                      <td className="text-secondary small">{c.email}</td>
                      <td>
                        <span className={`badge-status ${c.status === "BLOQUEADO" ? "badge-bloqueado" : "badge-aprovado"}`}>
                          {c.status === "BLOQUEADO" ? "Bloqueado" : "Ativo"}
                        </span>
                      </td>
                      <td className="text-end">
                        <div className="d-flex gap-2 justify-content-end">
                          <button
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => handleBloquear(c.id, c.status !== "BLOQUEADO")}
                          >
                            <i className={`bi ${c.status === "BLOQUEADO" ? "bi-unlock" : "bi-lock"}`} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleExcluir(c.id)}>
                            <i className="bi bi-trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminClientesPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminClientesContent />
    </ProtectedRoute>
  );
}
