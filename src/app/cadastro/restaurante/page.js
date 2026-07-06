"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import authService from "@/services/authService";
import AlertMessage from "@/components/common/AlertMessage";
import PrimaryButton from "@/components/common/PrimaryButton";

export default function CadastroRestaurantePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    nomeRestaurante: "",
    descricao: "",
    telefone: "",
    endereco: "",
  });
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setLoading(true);
    try {
      await authService.registerRestaurante(form);
      setSucesso(
        "Solicitação enviada! Seu restaurante entrará em análise e você poderá fazer login assim que for aprovado."
      );
      setTimeout(() => router.push("/login"), 2000);
    } catch (err) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="d-flex align-items-center justify-content-center py-5" style={{ minHeight: "100vh" }}>
      <div className="card-88food p-4 p-md-5" style={{ maxWidth: 520, width: "100%" }}>
        <div className="text-center mb-4">
          <Link href="/" className="brand-88food fs-3" style={{ color: "var(--food-orange)" }}>
            88 Food
          </Link>
          <p className="text-secondary mt-2 mb-0">Solicitação de cadastro de restaurante</p>
        </div>

        <AlertMessage type="danger">{erro}</AlertMessage>
        <AlertMessage type="success">{sucesso}</AlertMessage>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nome do responsável</label>
            <input className="form-control rounded-3" value={form.nome} onChange={update("nome")} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">E-mail de acesso</label>
            <input type="email" className="form-control rounded-3" value={form.email} onChange={update("email")} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Senha</label>
            <input type="password" className="form-control rounded-3" value={form.senha} onChange={update("senha")} minLength={6} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Nome do restaurante</label>
            <input className="form-control rounded-3" value={form.nomeRestaurante} onChange={update("nomeRestaurante")} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Descrição</label>
            <textarea className="form-control rounded-3" value={form.descricao} onChange={update("descricao")} rows={2} />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Telefone</label>
            <input className="form-control rounded-3" value={form.telefone} onChange={update("telefone")} />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Endereço</label>
            <input className="form-control rounded-3" value={form.endereco} onChange={update("endereco")} />
          </div>
          <PrimaryButton type="submit" loading={loading} className="w-100">
            Enviar solicitação
          </PrimaryButton>
        </form>

        <div className="text-center mt-4 small">
          <p className="mb-0">
            Já tem conta? <Link href="/login">Entrar</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
