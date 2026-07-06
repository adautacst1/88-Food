"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import SearchBar from "@/components/common/SearchBar";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import ProductCard from "@/components/restaurant/ProductCard";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import { useAuth } from "@/hooks/useAuth";
import produtoService from "@/services/produtoService";

function StoreProductsContent() {
  const { user } = useAuth();
  const restauranteId = user?.restaurante?.id;
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  function carregar() {
    if (!restauranteId) return;
    setLoading(true);
    produtoService
      .list({ restauranteId, nome: busca || undefined, limit: 100 })
      .then((res) => setProdutos(res.items))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    const timeout = setTimeout(carregar, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restauranteId, busca]);

  async function handleDelete(id) {
    if (!confirm("Tem certeza que deseja excluir este produto?")) return;
    setErro("");
    try {
      await produtoService.remove(id);
      setProdutos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Produtos" subtitle="Gerencie o cardápio da sua loja" />
      <div className="container">
        <AlertMessage type="danger">{erro}</AlertMessage>

        <div className="d-flex gap-2 mb-4 flex-wrap">
          <div className="flex-grow-1">
            <SearchBar value={busca} onChange={setBusca} placeholder="Buscar produto..." />
          </div>
          <Link href="/restaurante/produtos/novo" className="btn btn-88food-primary">
            <i className="bi bi-plus-lg me-1" /> Novo produto
          </Link>
        </div>

        {loading && <LoadingState />}
        {!loading && produtos.length === 0 && (
          <EmptyState title="Nenhum produto cadastrado" description="Cadastre seu primeiro produto para começar a vender." />
        )}
        {!loading && produtos.length > 0 && (
          <div className="row g-3">
            {produtos.map((p) => (
              <div className="col-12 col-md-6 col-lg-4" key={p.id}>
                <ProductCard produto={p} onDelete={handleDelete} />
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function StoreProductsPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <StoreProductsContent />
    </ProtectedRoute>
  );
}
