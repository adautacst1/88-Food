"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import LoadingState from "@/components/common/LoadingState";
import ProductForm from "@/components/restaurant/ProductForm";
import { RESTAURANTE_NAV } from "@/lib/navItems";
import categoriaService from "@/services/categoriaService";
import produtoService from "@/services/produtoService";

function EditarProdutoContent() {
  const { id } = useParams();
  const router = useRouter();
  const [categorias, setCategorias] = useState([]);
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([categoriaService.list(true), produtoService.getById(id)])
      .then(([cats, p]) => {
        setCategorias(cats);
        setProduto(p);
      })
      .catch((err) => setErro(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(data) {
    setSalvando(true);
    setErro("");
    try {
      await produtoService.update(id, data);
      router.push("/restaurante/produtos");
    } catch (err) {
      setErro(err.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Editar produto" subtitle="Atualize as informações do item" />
      <div className="container" style={{ maxWidth: 560 }}>
        {loading || !produto ? (
          <LoadingState />
        ) : (
          <ProductForm
            categorias={categorias}
            initialData={produto}
            onSubmit={handleSubmit}
            submitLabel="Salvar alterações"
            loading={salvando}
            erro={erro}
          />
        )}
      </div>
      <BottomNavigation items={RESTAURANTE_NAV} />
    </div>
  );
}

export default function EditarProdutoPage() {
  return (
    <ProtectedRoute roles={["RESTAURANTE"]}>
      <EditarProdutoContent />
    </ProtectedRoute>
  );
}
