import { createFileRoute } from "@tanstack/react-router";
import SalesPage from "@/components/SalesPage";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Máquina de Vendas no WhatsApp™ — Rauan Pablo" },
      { name: "description", content: "O método para transformar conversas em clientes todos os dias. Acesso imediato por R$67." },
      { property: "og:title", content: "Máquina de Vendas no WhatsApp™" },
      { property: "og:description", content: "Aprenda a conduzir, quebrar objeções e fechar vendas no WhatsApp." },
    ],
  }),
});

function Index() {
  return <SalesPage />;
}
