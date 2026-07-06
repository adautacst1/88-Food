"use client";

import { useEffect } from "react";

/**
 * Pagina que renderiza a documentacao Swagger/OpenAPI da API 88 Food
 * usando o Swagger UI carregado via CDN (evita dependencia extra no bundle).
 * O arquivo fonte da especificacao vive em docs/openapi.yaml e e servido
 * publicamente em /openapi.yaml.
 */
export default function DocsPage() {
  useEffect(() => {
    const cssLink = document.createElement("link");
    cssLink.rel = "stylesheet";
    cssLink.href = "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css";
    document.head.appendChild(cssLink);

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-bundle.min.js";
    script.onload = () => {
      // eslint-disable-next-line no-undef
      window.SwaggerUIBundle({
        url: "/openapi.yaml",
        dom_id: "#swagger-ui",
        presets: [window.SwaggerUIBundle.presets.apis],
        layout: "BaseLayout",
      });
    };
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(cssLink);
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      <div className="navbar-88food px-4 py-3">
        <span className="brand-88food fs-4">88 Food - Documentação da API</span>
      </div>
      <div id="swagger-ui" />
    </div>
  );
}
