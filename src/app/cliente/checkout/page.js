"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import AppHeader from "@/components/common/AppHeader";
import BottomNavigation from "@/components/common/BottomNavigation";
import EmptyState from "@/components/common/EmptyState";
import AlertMessage from "@/components/common/AlertMessage";
import PrimaryButton from "@/components/common/PrimaryButton";
import { CLIENT_NAV } from "@/lib/navItems";
import { useCart } from "@/hooks/useCart";
import pedidoService from "@/services/pedidoService";

function CheckoutContent() {
  const router = useRouter();
  const { itens, total, clearCart } = useCart();
  const [observacao, setObservacao] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleFinalizar() {
    setErro("");
    setLoading(true);
    try {
      const pedido = await pedidoService.create({
        observacao: observacao || undefined,
        itens: itens.map((i) => ({ produtoId: i.produtoId, quantidade: i.quantidade })),
      });
      clearCart();
      router.push(`/cliente/pedidos/${pedido.id}`);
    } catch (err) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (itens.length === 0) {
    return (
      <div className="pb-bottom-nav">
        <AppHeader title="Finalizar pedido" />
        <div className="container">
          <EmptyState title="Seu carrinho está vazio" description="Adicione produtos antes de finalizar." />
        </div>
        <BottomNavigation items={CLIENT_NAV} />
      </div>
    );
  }

  return (
    <div className="pb-bottom-nav">
      <AppHeader title="Finalizar pedido" subtitle="Revise seu pedido antes de confirmar" />
      <div className="container" style={{ maxWidth: 560 }}>
        <AlertMessage type="danger">{erro}</AlertMessage>

        <div className="card-88food p-3 mb-3">
          {itens.map((item) => (
            <div key={item.produtoId} className="d-flex justify-content-between border-bottom py-2">
              <span>
                {item.quantidade}x {item.nome}
              </span>
              <span>R$ {(item.preco * item.quantidade).toFixed(2)}</span>
            </div>
          ))}
          <div className="d-flex justify-content-between pt-3 fw-bold">
            <span>Total</span>
            <span style={{ color: "var(--food-orange)" }}>R$ {total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Observações (opcional)</label>
          <textarea
            className="form-control rounded-3"
            rows={3}
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            placeholder="Ex: sem cebola, troco para R$ 50..."
          />
        </div>

        <PrimaryButton onClick={handleFinalizar} loading={loading} className="w-100">
          Confirmar pedido
        </PrimaryButton>
      </div>
      <BottomNavigation items={CLIENT_NAV} />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <ProtectedRoute roles={["CLIENTE"]}>
      <CheckoutContent />
    </ProtectedRoute>
  );
}
