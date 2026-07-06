"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import SearchBar from "@/components/common/SearchBar";
import LoadingState from "@/components/common/LoadingState";
import EmptyState from "@/components/common/EmptyState";
import RestaurantCard from "@/components/client/RestaurantCard";
import { CLIENT_NAV } from "@/lib/navItems";
import restauranteService from "@/services/restauranteService";

function RestaurantesContent() {
  const [busca, setBusca] = useState("");
  const [restaurantes, setRestaurantes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      restauranteService
        .list({ nome: busca || undefined, page: 1, limit: 30, auth: false })
        .then((res) => setRestaurantes(res.items))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timeout);
  }, [busca]);

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Restaurantes" subtitle="Todos os restaurantes disponíveis" />
      <div className="container">
        <div className="mb-4">
          <SearchBar value={busca} onChange={setBusca} placeholder="Buscar por nome do restaurante..." />
        </div>

        {loading && <LoadingState />}
        {!loading && restaurantes.length === 0 && (
          <EmptyState title="Nenhum restaurante encontrado" />
        )}
        {!loading && restaurantes.length > 0 && (
          <div className="row g-3">
            {restaurantes.map((r) => (
              <div className="col-12 col-md-6 col-lg-4" key={r.id}>
                <RestaurantCard restaurante={r} />
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function RestaurantesPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <RestaurantesContent />
    </ProtectedRoute>
  );
}
