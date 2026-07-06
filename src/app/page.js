"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import restauranteService from "@/services/restauranteService";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import RestaurantCard from "@/components/client/RestaurantCard";

export default function HomePage() {
  const [restaurantes, setRestaurantes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restauranteService
      .list({ page: 1, limit: 6 })
      .then((res) => setRestaurantes(res.items))
      .catch(() => setRestaurantes([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <nav className="navbar-88food px-3 px-md-5 py-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
        <span className="brand-88food fs-3">88 Food</span>
        <div className="d-flex gap-2">
          <Link href="/login" className="btn btn-light rounded-pill fw-semibold">
            Entrar
          </Link>
          <Link href="/cadastro/cliente" className="btn btn-88food-outline bg-white">
            Criar conta
          </Link>
        </div>
      </nav>

      <section className="container my-4">
        <div className="hero-88food">
          <h1 className="display-6 fw-bold">Peça sua comida favorita com o 88 Food</h1>
          <p className="lead mb-4">
            Conectamos você aos melhores restaurantes da sua cidade. Rápido, simples e saboroso.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Link href="/cadastro/cliente" className="btn btn-light fw-semibold rounded-pill px-4">
              Quero pedir
            </Link>
            <Link href="/cadastro/restaurante" className="btn btn-outline-light fw-semibold rounded-pill px-4">
              Cadastrar meu restaurante
            </Link>
          </div>
        </div>
      </section>

      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="section-title h4">Restaurantes em destaque</h2>
          <Link href="/login" className="small fw-semibold" style={{ color: "var(--food-orange)" }}>
            Ver todos
          </Link>
        </div>

        {loading && <LoadingState label="Carregando restaurantes..." />}

        {!loading && restaurantes.length === 0 && (
          <EmptyState
            title="Ainda não há restaurantes aprovados"
            description="Assim que restaurantes forem aprovados pelo administrador, eles aparecerão aqui."
          />
        )}

        {!loading && restaurantes.length > 0 && (
          <div className="row g-3">
            {restaurantes.map((r) => (
              <div className="col-12 col-md-6 col-lg-4" key={r.id}>
                <RestaurantCard restaurante={r} href="/login" />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="container my-5">
        <div className="card-88food p-4 p-md-5 text-center">
          <h2 className="section-title h4 mb-2">Tem um restaurante?</h2>
          <p className="text-secondary mb-3">
            Cadastre-se na plataforma 88 Food e alcance milhares de novos clientes.
          </p>
          <Link href="/cadastro/restaurante" className="btn btn-88food-primary mx-auto" style={{ maxWidth: 260 }}>
            Solicitar cadastro
          </Link>
        </div>
      </section>

      <footer className="text-center text-secondary small py-4">
        88 Food &copy; {new Date().getFullYear()} - Projeto academico de Desenvolvimento de Software para Web
      </footer>
    </main>
  );
}
