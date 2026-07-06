"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import LoadingState from "./LoadingState";

/**
 * Protege uma pagina/fluxo por perfil. Redireciona para /login se nao
 * autenticado, ou para a home do perfil correto se o papel nao bater.
 * Props: roles (array de papeis permitidos), children
 */
export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (roles && roles.length > 0 && !roles.includes(user.papel)) {
      const home =
        user.papel === "ADMIN"
          ? "/admin"
          : user.papel === "RESTAURANTE"
          ? "/restaurante"
          : "/cliente";
      router.replace(home);
    }
  }, [loading, user, roles, router]);

  if (loading || !user || (roles && !roles.includes(user.papel))) {
    return <LoadingState label="Verificando acesso..." />;
  }

  return children;
}
