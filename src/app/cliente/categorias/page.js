"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import RestaurantCard from "@/components/client/RestaurantCard";
import { CLIENT_NAV } from "@/lib/navItems";
import categoriaService from "@/services/categoriaService";
import produtoService from "@/services/produtoService";

function CategoriasContent() {
  const searchParams = useSearchParams();
  const categoriaIdInicial = searchParams.get("categoriaId");

  const [categorias, setCategorias] = useState([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState(
    categoriaIdInicial ? parseInt(categoriaIdInicial, 10) : null
  );
  const [produtos, setProdutos] = useState([]);
  const [loadingCategorias, setLoadingCategorias] = useState(true);
  const [loadingRestaurantes, setLoadingRestaurantes] = useState(true);

  useEffect(() => {
    categoriaService.list(true).then((cats) => {
      setCategorias(cats);
      if (!categoriaAtiva && cats.length > 0) {
        setCategoriaAtiva(cats[0].id);
      }
      setLoadingCategorias(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!categoriaAtiva) return;
    setLoadingRestaurantes(true);
    produtoService
      .list({ categoriaId: categoriaAtiva, disponivel: true, limit: 100 })
      .then((res) => setProdutos(res.items))
      .finally(() => setLoadingRestaurantes(false));
  }, [categoriaAtiva]);

  // A categoria esta associada a produtos, nao diretamente a restaurantes.
  // Por isso, a partir dos produtos daquela categoria (ja filtrados pelo
  // backend para restaurantes APROVADOS), extraimos os restaurantes unicos
  // para exibir cards de restaurante em vez de produtos soltos.
  const restaurantesDaCategoria = useMemo(() => {
    const mapa = new Map();
    produtos.forEach((produto) => {
      const restaurante = produto.restaurante;
      if (restaurante && restaurante.status === "APROVADO" && !mapa.has(restaurante.id)) {
        mapa.set(restaurante.id, restaurante);
      }
    });
    return Array.from(mapa.values());
  }, [produtos]);

  const loading = loadingCategorias || loadingRestaurantes;

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Categorias" subtitle="Explore restaurantes por tipo de comida" />
      <div className="container">
        {loadingCategorias && <LoadingState label="Carregando categorias..." />}

        {!loadingCategorias && categorias.length > 0 && (
          <div className="d-flex gap-2 flex-wrap mb-4">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                className={`chip ${categoriaAtiva === cat.id ? "active" : ""}`}
                onClick={() => setCategoriaAtiva(cat.id)}
              >
                {cat.nome}
              </button>
            ))}
          </div>
        )}

        {!loadingCategorias && categorias.length === 0 && (
          <EmptyState title="Nenhuma categoria cadastrada" />
        )}

        {loadingRestaurantes && !loadingCategorias && <LoadingState />}

        {!loading && restaurantesDaCategoria.length === 0 && (
          <EmptyState
            title="Nenhum restaurante nesta categoria"
            description="Ainda não há restaurantes aprovados com produtos nessa categoria."
          />
        )}

        {!loading && restaurantesDaCategoria.length > 0 && (
          <div className="row g-3">
            {restaurantesDaCategoria.map((restaurante) => (
              <div className="col-12 col-md-6 col-lg-4" key={restaurante.id}>
                <RestaurantCard restaurante={restaurante} />
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function CategoriasPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <Suspense fallback={<LoadingState />}>
        <CategoriasContent />
      </Suspense>
    </ProtectedRoute>
  );
}
