"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, HelpCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, type ButtonProps } from "@/components/ui/button";

type HelpButtonProps = Omit<ButtonProps, "children" | "variant"> & {
  label?: string;
  href?: string;
};

type HelpContent = {
  title: string;
  description: string;
  steps: string[];
};

const helpContentByRoute: Record<string, HelpContent> = {
  "/dashboard": {
    title: "Como usar o dashboard",
    description: "Use o resumo como ponto de partida para entender sua grana livre e o risco do mes.",
    steps: [
      "Confira a grana livre agora antes de assumir um novo gasto.",
      "Leia os cards principais para entender renda, contas, fatura e reserva.",
      "Use o bloco de calculo para ver de onde o valor principal saiu."
    ]
  },
  "/rendas": {
    title: "Como usar rendas",
    description: "Cadastre tudo que entra no mes para o Derycash calcular sua margem real.",
    steps: [
      "Registre salario, extras, freelas e reembolsos com data prevista.",
      "Marque entradas recorrentes quando elas acontecerem todo mes.",
      "Depois de salvar, confira o impacto no dashboard."
    ]
  },
  "/contas": {
    title: "Como usar contas",
    description: "Use esta area para manter vencimentos e compromissos fixos dentro do calculo.",
    steps: [
      "Cadastre cada conta com valor, vencimento e status.",
      "Atualize para pago quando a conta sair do caixa.",
      "Revise contas pendentes antes de decidir novos gastos."
    ]
  },
  "/cartoes": {
    title: "Como usar cartoes",
    description: "Organize limites, fechamentos e faturas para evitar surpresa no mes.",
    steps: [
      "Cadastre seus cartoes com limite, fechamento e vencimento.",
      "Acompanhe a fatura atual e parcelas abertas.",
      "Use os dados do cartao antes de simular compras novas."
    ]
  },
  "/gastos": {
    title: "Como registrar gastos",
    description: "Registre gastos avulsos para a grana livre continuar honesta.",
    steps: [
      "Informe valor, categoria e data do gasto.",
      "Use categorias consistentes para melhorar os graficos.",
      "Salve pequenos gastos tambem, porque eles mudam a sobra real."
    ]
  },
  "/metas": {
    title: "Como criar metas",
    description: "Use metas para reservar dinheiro antes que ele pareca disponivel para gastar.",
    steps: [
      "Crie uma meta com valor alvo e prazo.",
      "Defina quanto quer reservar neste mes.",
      "Acompanhe o progresso e ajuste quando a renda mudar."
    ]
  },
  "/posso-gastar": {
    title: "Como usar o Posso Gastar",
    description: "Simule uma compra antes de transformar vontade em compromisso.",
    steps: [
      "Informe o valor da compra e a forma de pagamento.",
      "Compare o resultado com sua grana livre atual.",
      "Se o risco subir, reduza o valor ou adie a compra."
    ]
  },
  "/investimentos": {
    title: "Como usar investimentos",
    description: "Acompanhe ativos e analises sem misturar investimento com dinheiro livre.",
    steps: [
      "Cadastre ou importe os investimentos que quer acompanhar.",
      "Leia os indicadores antes de tomar decisao.",
      "Mantenha reserva e metas separadas da grana para gastos."
    ]
  },
  "/indicadores": {
    title: "Como usar indicadores",
    description: "Use os indicadores para enxergar tendencia, risco e distribuicao do mes.",
    steps: [
      "Compare os principais numeros com o mes atual.",
      "Procure sinais de alerta antes de gastar mais.",
      "Volte ao dashboard para decidir a proxima acao."
    ]
  }
};

const fallbackHelpContent: HelpContent = {
  title: "Como usar esta pagina",
  description: "Use esta tela para consultar, cadastrar e revisar as informacoes que alimentam o Derycash.",
  steps: [
    "Comece pelo card ou formulario principal da pagina.",
    "Revise os dados antes de salvar qualquer alteracao.",
    "Volte ao dashboard para ver como a mudanca afetou sua grana livre."
  ]
};

function getHelpContent(pathname: string): HelpContent {
  const matchingRoute = Object.keys(helpContentByRoute)
    .sort((a, b) => b.length - a.length)
    .find((route) => pathname === route || pathname.startsWith(`${route}/`));

  return matchingRoute ? helpContentByRoute[matchingRoute] : fallbackHelpContent;
}

export function HelpButton({ label = "Como usar", href, ...props }: HelpButtonProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const helpContent = useMemo(() => getHelpContent(pathname), [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (href) {
    return (
      <Button asChild variant="secondary" {...props}>
        <Link href={href}>
          <HelpCircle className="h-4 w-4" />
          {label}
        </Link>
      </Button>
    );
  }

  return (
    <>
      <Button type="button" variant="secondary" {...props} onClick={() => setIsOpen(true)}>
        <HelpCircle className="h-4 w-4" />
        {label}
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 px-4 py-6 backdrop-blur-sm" role="presentation">
          <section
            aria-modal="true"
            className="w-full max-w-lg rounded-lg border bg-card p-5 shadow-2xl shadow-black/35"
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
                  <HelpCircle className="h-4 w-4" />
                  Ajuda rapida
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal">{helpContent.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{helpContent.description}</p>
              </div>
              <Button className="h-9 w-9 shrink-0 px-0" type="button" variant="ghost" onClick={() => setIsOpen(false)} aria-label="Fechar ajuda">
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ol className="mt-5 grid gap-3">
              {helpContent.steps.map((step) => (
                <li className="flex gap-3 rounded-md border bg-background/55 p-3 text-sm leading-6 text-muted-foreground" key={step}>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex justify-end">
              <Button type="button" onClick={() => setIsOpen(false)}>
                Entendi
              </Button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
