"use client";

import { useState } from "react";
import PrimaryButton from "@/components/common/PrimaryButton";
import AlertMessage from "@/components/common/AlertMessage";

/**
 * Formulario de criacao/edicao de produto.
 * Props: categorias, initialData, onSubmit(data), submitLabel, loading, erro
 */
export default function ProductForm({ categorias, initialData, onSubmit, submitLabel = "Salvar", loading, erro }) {
  const [form, setForm] = useState({
    nome: initialData?.nome || "",
    descricao: initialData?.descricao || "",
    preco: initialData?.preco ?? "",
    categoriaId: initialData?.categoriaId || (categorias[0]?.id ?? ""),
    disponivel: initialData?.disponivel ?? true,
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      nome: form.nome,
      descricao: form.descricao,
      preco: parseFloat(form.preco),
      categoriaId: parseInt(form.categoriaId, 10),
      disponivel: form.disponivel,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="card-88food p-4">
      <AlertMessage type="danger">{erro}</AlertMessage>

      <div className="mb-3">
        <label className="form-label fw-semibold">Nome do produto</label>
        <input
          className="form-control rounded-3"
          value={form.nome}
          onChange={(e) => update("nome", e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold">Descrição</label>
        <textarea
          className="form-control rounded-3 mt-1"
          rows={3}
          value={form.descricao}
          onChange={(e) => update("descricao", e.target.value)}
        />
      </div>

      <div className="row">
        <div className="col-6 mb-3">
          <label className="form-label fw-semibold">Preço (R$)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            className="form-control rounded-3"
            value={form.preco}
            onChange={(e) => update("preco", e.target.value)}
            required
          />
        </div>
        <div className="col-6 mb-3">
          <label className="form-label fw-semibold">Categoria</label>
          <select
            className="form-select rounded-3"
            value={form.categoriaId}
            onChange={(e) => update("categoriaId", e.target.value)}
            required
          >
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-check mb-4">
        <input
          type="checkbox"
          className="form-check-input"
          id="disponivel"
          checked={form.disponivel}
          onChange={(e) => update("disponivel", e.target.checked)}
        />
        <label className="form-check-label" htmlFor="disponivel">
          Produto disponível para pedidos
        </label>
      </div>

      <PrimaryButton type="submit" loading={loading} className="w-100">
        {submitLabel}
      </PrimaryButton>
    </form>
  );
}
