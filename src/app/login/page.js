"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import AlertMessage from "@/components/common/AlertMessage";
import PrimaryButton from "@/components/common/PrimaryButton";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setLoading(true);
    try {
      const user = await login(email, senha);
      if (user.papel === "ADMIN") router.push("/admin");
      else if (user.papel === "RESTAURANTE") router.push("/restaurante");
      else router.push("/cliente");
    } catch (err) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
      <div className="card-88food p-4 p-md-5" style={{ maxWidth: 420, width: "100%" }}>
        <div className="text-center mb-4">
          <Link href="/" className="brand-88food brand-88food-onlight fs-3">
            88 Food
          </Link>
          <p className="text-secondary mt-2 mb-0">Entre na sua conta</p>
        </div>

        <AlertMessage type="danger">{erro}</AlertMessage>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">E-mail</label>
            <input
              type="email"
              className="form-control rounded-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label fw-semibold">Senha</label>
            <input
              type="password"
              className="form-control rounded-3"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>
          <PrimaryButton type="submit" loading={loading} className="w-100">
            Entrar
          </PrimaryButton>
        </form>

        <div className="text-center mt-4 small">
          <p className="mb-1">
            Não tem conta? <Link href="/cadastro/cliente">Cadastre-se como cliente</Link>
          </p>
          <p className="mb-0">
            É um restaurante? <Link href="/cadastro/restaurante">Solicite seu cadastro</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
