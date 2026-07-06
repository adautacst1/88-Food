"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import RestaurantCard from "@/components/client/RestaurantCard";
import { CLIENT_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";
import categoriaService from "@/services/categoriaService";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";

function ClienteHomeContent() {
  const { user } = useAuth();
  const { totalItens, total } = useCart();
  const [restaurantesDestaque, setRestaurantesDestaque] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      restauranteService.list({ page: 1, limit: 4 }),
      categoriaService.list(true),
    ])
      .then(([restRes, cats]) => {
        setRestaurantesDestaque(restRes.items);
        setCategorias(cats);
      })
      .catch(() => {
        setRestaurantesDestaque([]);
        setCategorias([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title={`Olá, ${user?.nome?.split(" ")[0] || "cliente"}!`} subtitle="O que vamos pedir hoje?" />

      <div className="container">
        <div className="hero-88food mb-4">
          <h1 className="h4 fw-bold mb-2">Fome de quê hoje?</h1>
          <p className="mb-3">Explore restaurantes aprovados perto de você e monte seu pedido em poucos passos.</p>
          <Link href="/cliente/restaurantes" className="btn btn-light fw-semibold rounded-pill px-4">
            Ver restaurantes
          </Link>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-4">
            <Link href="/cliente/restaurantes" className="text-decoration-none text-reset">
              <div className="card-88food p-3 text-center h-100">
                <i className="bi bi-shop fs-4" style={{ color: "var(--food-orange)" }} />
                <div className="small fw-semibold mt-2">Restaurantes</div>
              </div>
            </Link>
          </div>
          <div className="col-4">
            <Link href="/cliente/categorias" className="text-decoration-none text-reset">
              <div className="card-88food p-3 text-center h-100">
                <i className="bi bi-grid fs-4" style={{ color: "var(--food-orange)" }} />
                <div className="small fw-semibold mt-2">Categorias</div>
              </div>
            </Link>
          </div>
          <div className="col-4">
            <Link href="/cliente/pedidos" className="text-decoration-none text-reset">
              <div className="card-88food p-3 text-center h-100">
                <i className="bi bi-receipt fs-4" style={{ color: "var(--food-orange)" }} />
                <div className="small fw-semibold mt-2">Meus Pedidos</div>
              </div>
            </Link>
          </div>
        </div>

        <Link href="/cliente/carrinho" className="text-decoration-none text-reset">
          <div className="card-88food p-3 mb-4 d-flex flex-row justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-cart3 fs-4" style={{ color: "var(--food-orange)" }} />
              <div>
                <div className="fw-semibold">Meu carrinho</div>
                <div className="text-secondary small">
                  {totalItens > 0 ? `${totalItens} item(ns) selecionados` : "Seu carrinho está vazio"}
                </div>
              </div>
            </div>
            {totalItens > 0 && (
              <span className="fw-bold" style={{ color: "var(--food-orange)" }}>
                R$ {total.toFixed(2)}
              </span>
            )}
          </div>
        </Link>

        {loading && <LoadingState />}

        {!loading && categorias.length > 0 && (
          <>
            <h2 className="section-title h5 mb-3">Categorias em destaque</h2>
            <div className="d-flex gap-2 flex-wrap mb-4">
              {categorias.map((categoria) => (
                <Link
                  key={categoria.id}
                  href={`/cliente/categorias?categoriaId=${categoria.id}`}
                  className="chip"
                >
                  {categoria.nome}
                </Link>
              ))}
            </div>
          </>
        )}

        {!loading && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="section-title h5 mb-0">Restaurantes em destaque</h2>
              <Link href="/cliente/restaurantes" className="small fw-semibold" style={{ color: "var(--food-orange)" }}>
                Ver todos
              </Link>
            </div>

            {restaurantesDestaque.length === 0 && (
              <EmptyState title="Nenhum restaurante disponível no momento" />
            )}

            {restaurantesDestaque.length > 0 && (
              <div className="row g-3">
                {restaurantesDestaque.map((r) => (
                  <div className="col-12 col-md-6 col-lg-3" key={r.id}>
                    <RestaurantCard restaurante={r} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function ClienteHomePage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <ClienteHomeContent />
    </ProtectedRoute>
  );
}
