"use client";

import { useEffect } from "react";

// Carrega o bundle JS do Bootstrap (dropdowns, modais, etc.) apenas no
// cliente, evitando erros de "window is not defined" durante o SSR.
export default function BootstrapClient() {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
