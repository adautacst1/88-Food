"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import ProductForm from "@/components/restaurant/ProductForm";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import categoriaService from "@/services/categoriaService";
import produtoService from "@/services/produtoService";

function NovoProdutoContent() {
  const router = useRouter();
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    categoriaService.list(true).then(setCategorias).finally(() => setLoading(false));
  }, []);

  async function handleSubmit(data) {
    setSalvando(true);
    setErro("");
    try {
      await produtoService.create(data);
      router.push("/restaurante/produtos");
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Novo produto" subtitle="Cadastre um item no seu cardápio" />
      <div className="container" style={{ maxWidth: 560 }}>
        {loading ? (
          <LoadingState />
        ) : (
          <ProductForm categorias={categorias} onSubmit={handleSubmit} submitLabel="Cadastrar produto" loading={salvando} erro={erro} />
        )}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function NovoProdutoPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <NovoProdutoContent />
    </ProtectedRoute>
  );
}
