"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import ProductDetailsCard from "@/components/client/ProductDetailsCard";
import { CLIENT_NAV } from "@/lib/navItems";
import produtoService from "@/services/produtoService";
import { useCart } from "@/hooks/useCart";

function ProdutoDetalheContent() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem, restauranteId } = useCart();
  const [produto, setProduto] = useState(null);
  const [quantidade, setQuantidade] = useState(1);
  const [loading, setLoading] = useState(true);
  const [aviso, setAviso] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    produtoService
      .getById(id)
      .then(setProduto)
      .catch(() => setProduto(null))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAdd() {
    if (restauranteId && restauranteId !== produto.restauranteId) {
      setAviso("Seu carrinho já contém itens de outro restaurante. Finalize ou esvazie o carrinho antes de adicionar itens de outra loja.");
      return;
    }
    setAviso("");
    addItem(produto, quantidade);
    setSucesso("Produto adicionado ao carrinho!");
  }

  if (loading) return <LoadingState />;
  if (!produto) return <EmptyState title="Produto não encontrado" />;

  return (
    <div className="pb-bottom-nav">
      <AppHeader title={produto.categoria?.nome} subtitle={produto.restaurante?.nome} />
      <div className="container" style={{ maxWidth: 560 }}>
        <button className="btn btn-sm btn-outline-secondary rounded-pill mb-3" onClick={() => router.back()}>
          <i className="bi bi-arrow-left me-1" /> Voltar
        </button>
        <AlertMessage type="warning" onClose={() => setAviso("")}>
          {aviso}
        </AlertMessage>
        <AlertMessage type="success" onClose={() => setSucesso("")}>
          {sucesso}
        </AlertMessage>
        <ProductDetailsCard
          produto={produto}
          quantidade={quantidade}
          onQuantidadeChange={setQuantidade}
          onAddToCart={handleAdd}
        />
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function ProdutoDetalhePage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <ProdutoDetalheContent />
    </ProtectedRoute>
  );
}
