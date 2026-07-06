"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import EmptyState from "@/components/common/EmptyState";
import CartItem from "@/components/client/CartItem";
import { CLIENT_NAV } from "@/lib/navItems";
import { useCart } from "@/hooks/useCart";

function CarrinhoContent() {
  const { itens, total, updateQuantidade, removeItem } = useCart();

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Meu carrinho" subtitle={`${itens.length} produto(s)`} />
      <div className="container" style={{ maxWidth: 640 }}>
        {itens.length === 0 && (
          <EmptyState
            title="Seu carrinho está vazio"
            description="Adicione produtos de um restaurante para continuar."
            icon="bi-cart"
          />
        )}

        {itens.length > 0 && (
          <>
            <div className="card-88food p-3 mb-3">
              {itens.map((item) => (
                <CartItem
                  key={item.produtoId}
                  item={item}
                  onIncrement={() => updateQuantidade(item.produtoId, item.quantidade + 1)}
                  onDecrement={() => updateQuantidade(item.produtoId, item.quantidade - 1)}
                  onRemove={() => removeItem(item.produtoId)}
                />
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="h5 mb-0">Total</span>
              <span className="h5 mb-0 fw-bold" style={{ color: "var(--food-orange)" }}>
                R$ {total.toFixed(2)}
              </span>
            </div>

            <Link href="/cliente/checkout" className="btn btn-88food-primary w-100">
              Finalizar pedido
            </Link>
          </>
        )}
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function CarrinhoPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <CarrinhoContent />
    </ProtectedRoute>
  );
}
