"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import ProductCardClient from "@/components/client/ProductCardClient";
import { CLIENT_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";
import { useCart } from "@/hooks/useCart";

function CardapioContent() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem, restauranteId } = useCart();
  const [restaurante, setRestaurante] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    setLoading(true);
    Promise.all([
      restauranteService.getById(id),
      restauranteService.listProdutos(id, true),
    ])
      .then(([r, p]) => {
        setRestaurante(r);
        setProdutos(p);
      })
      .catch(() => setRestaurante(null))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAdd(produto) {
    if (restauranteId && restauranteId !== produto.restauranteId) {
      setAviso("Seu carrinho já contém itens de outro restaurante. Finalize ou esvazie o carrinho antes de adicionar itens de outra loja.");
      return;
    }
    setAviso("");
    addItem(produto, 1);
  }

  if (loading) return <LoadingState />;
  if (!restaurante) return <EmptyState title="Restaurante não encontrado" />;

  return (
    <div className="pb-bottom-nav">
      <AppHeader title={restaurante.nome} subtitle={restaurante.descricao} />
      <div className="container">
        <button className="btn btn-sm btn-outline-secondary rounded-pill mb-3" onClick={() => router.back()}>
          <i className="bi bi-arrow-left me-1" /> Voltar
        </button>

        <AlertMessage type="warning" onClose={() => setAviso("")}>
          {aviso}
        </AlertMessage>

        <h2 className="section-title h5 mb-3">Cardápio</h2>
        {produtos.length === 0 && <EmptyState title="Este restaurante ainda não tem produtos disponíveis." />}
        <div className="row g-3">
          {produtos.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p.id}>
              <ProductCardClient produto={{ ...p, restauranteId: restaurante.id }} onAddToCart={handleAdd} />
            </div>
          ))}
        </div>
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function RestauranteCardapioPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <CardapioContent />
    </ProtectedRoute>
  );
}
