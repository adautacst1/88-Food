"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import PrimaryButton from "@/components/common/PrimaryButton";
import { ADMIN_NAV } from "@/lib/navItems";
import categoriaService from "@/services/categoriaService";

function AdminCategoriasContent() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [novaDescricao, setNovaDescricao] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [edicao, setEdicao] = useState({ nome: "", descricao: "", ativo: true });

  function carregar() {
    setLoading(true);
    categoriaService.list().then(setCategorias).finally(() => setLoading(false));
  }

  useEffect(carregar, []);

  async function handleCreate(e) {
    e.preventDefault();
    setErro("");
    setSalvando(true);
    try {
      await categoriaService.create({ nome: novoNome, descricao: novaDescricao });
      setNovoNome("");
      setNovaDescricao("");
      carregar();
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  function startEdit(cat) {
    setEditandoId(cat.id);
    setEdicao({ nome: cat.nome, descricao: cat.descricao || "", ativo: cat.ativo });
  }

  async function handleUpdate(id) {
    setErro("");
    try {
      await categoriaService.update(id, edicao);
      setEditandoId(null);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Excluir esta categoria?")) return;
    setErro("");
    try {
      await categoriaService.remove(id);
      carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Categorias" subtitle="Gerencie as categorias da plataforma" />
      <div className="container">
        <AlertMessage type="danger">{erro}</AlertMessage>

        <form onSubmit={handleCreate} className="card-88food p-3 mb-4">
          <h3 className="h6 fw-bold mb-3">Nova categoria</h3>
          <div className="row g-2 align-items-end">
            <div className="col-12 col-md-4">
              <label className="form-label small fw-semibold">Nome</label>
              <input className="form-control rounded-3" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} required />
            </div>
            <div className="col-12 col-md-5">
              <label className="form-label small fw-semibold">Descrição</label>
              <input className="form-control rounded-3" value={novaDescricao} onChange={(e) => setNovaDescricao(e.target.value)} />
            </div>
            <div className="col-12 col-md-3">
              <PrimaryButton type="submit" loading={salvando} className="w-100">
                Adicionar
              </PrimaryButton>
            </div>
          </div>
        </form>

        {loading && <LoadingState />}
        {!loading && categorias.length === 0 && <EmptyState title="Nenhuma categoria cadastrada" />}

        {!loading &&
          categorias.map((cat) => (
            <div className="card-88food p-3 mb-2" key={cat.id}>
              {editandoId === cat.id ? (
                <div className="d-flex gap-2 flex-wrap align-items-center">
                  <input
                    className="form-control rounded-3"
                    style={{ maxWidth: 200 }}
                    value={edicao.nome}
                    onChange={(e) => setEdicao((p) => ({ ...p, nome: e.target.value }))}
                  />
                  <input
                    className="form-control rounded-3"
                    style={{ maxWidth: 260 }}
                    value={edicao.descricao}
                    onChange={(e) => setEdicao((p) => ({ ...p, descricao: e.target.value }))}
                  />
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={edicao.ativo}
                      onChange={(e) => setEdicao((p) => ({ ...p, ativo: e.target.checked }))}
                      id={`ativo-${cat.id}`}
                    />
                    <label className="form-check-label small" htmlFor={`ativo-${cat.id}`}>
                      Ativa
                    </label>
                  </div>
                  <button className="btn btn-sm btn-88food-primary" onClick={() => handleUpdate(cat.id)}>
                    Salvar
                  </button>
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditandoId(null)}>
                    Cancelar
                  </button>
                </div>
              ) : (
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="fw-semibold d-block">
                      {cat.nome} {!cat.ativo && <span className="badge-status badge-bloqueado ms-2">Inativa</span>}
                    </span>
                    <span className="text-secondary small">{cat.descricao}</span>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => startEdit(cat)}>
                      <i className="bi bi-pencil" />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cat.id)}>
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
      <BottomNavigation items={ADMIN_NAV} />
    </div>
  );
}

export default function AdminCategoriasPage() {
  return (
    <ProtectedRoute roles={["ADMIN"]}>
      <AdminCategoriasContent />
    </ProtectedRoute>
  );
}
