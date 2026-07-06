import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/globals.css";
import Providers from "@/context/Providers";
import BootstrapClient from "@/components/common/BootstrapClient";

export const metadata = {
  title: "88 Food - Delivery de Alimentos",
  description: "Plataforma de delivery conectando clientes, restaurantes e administradores.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          {children}
          <BootstrapClient />
        </Providers>
      </body>
    </html>
  );
}
