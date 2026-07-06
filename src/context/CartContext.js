"use client";

import { createContext, useEffect, useState, useCallback } from "react";

export const CartContext = createContext(null);

const CART_KEY = "88food_cart";

// O carrinho guarda: restauranteId (todos os itens devem ser do mesmo
// restaurante) e uma lista de itens { produtoId, nome, preco, quantidade }.
export function CartProvider({ children }) {
  const [restauranteId, setRestauranteId] = useState(null);
  const [itens, setItens] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setRestauranteId(parsed.restauranteId || null);
        setItens(parsed.itens || []);
      } catch (e) {
        localStorage.removeItem(CART_KEY);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(CART_KEY, JSON.stringify({ restauranteId, itens }));
  }, [restauranteId, itens, loaded]);

  const addItem = useCallback((produto, quantidade = 1) => {
    setRestauranteId((prevRestauranteId) => {
      return prevRestauranteId && prevRestauranteId !== produto.restauranteId
        ? prevRestauranteId
        : produto.restauranteId;
    });

    setItens((prev) => {
      const existente = prev.find((i) => i.produtoId === produto.id);
      if (existente) {
        return prev.map((i) =>
          i.produtoId === produto.id ? { ...i, quantidade: i.quantidade + quantidade } : i
        );
      }
      return [
        ...prev,
        {
          produtoId: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          quantidade,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((produtoId) => {
    setItens((prev) => {
      const restante = prev.filter((i) => i.produtoId !== produtoId);
      return restante;
    });
  }, []);

  const updateQuantidade = useCallback((produtoId, quantidade) => {
    if (quantidade <= 0) {
      removeItem(produtoId);
      return;
    }
    setItens((prev) =>
      prev.map((i) => (i.produtoId === produtoId ? { ...i, quantidade } : i))
    );
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItens([]);
    setRestauranteId(null);
  }, []);

  const total = itens.reduce((acc, i) => acc + i.preco * i.quantidade, 0);
  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0);

  return (
    <CartContext.Provider
      value={{
        restauranteId,
        itens,
        total,
        totalItens,
        addItem,
        removeItem,
        updateQuantidade,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
