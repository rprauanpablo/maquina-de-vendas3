import { Check, X, MessageCircle, ShieldCheck, Zap, Lock, Flame, ArrowRight, Eye, HelpCircle, DollarSign, Frown, Target, Repeat, ChevronDown, MessagesSquare, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import rauanPhoto from "@/assets/rauan.jpg";
import rauanWhatsappHero from "@/assets/rauan-whatsapp-sales-hero.jpg";

const CTA_LINK = "https://pay.kiwify.com.br/Cdxckl8";
const WHATSAPP_SUPPORT = "5527996381880";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá! Tenho dúvidas sobre o Máquina de Vendas no WhatsApp.");
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_SUPPORT}?text=${WHATSAPP_MESSAGE}`;

const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "src",
  "sck",
  "fbclid",
  "gclid",
];

function buildCheckoutUrl(search: string) {
  const checkoutUrl = new URL(CTA_LINK);
  const pageParams = new URLSearchParams(search);

  ATTRIBUTION_PARAMS.forEach((param) => {
    const value = pageParams.get(param);
    if (value) checkoutUrl.searchParams.set(param, value);
  });

  return checkoutUrl.toString();
}

function GlowButton({ children, href = CTA_LINK, className = "" }: { children: React.ReactNode; href?: string; className?: string }) {
  const isCheckout = href === CTA_LINK;
  const [destination, setDestination] = useState(href);

  useEffect(() => {
    setDestination(isCheckout ? buildCheckoutUrl(window.location.search) : href);
  }, [href, isCheckout]);

  return (
    <a
      href={destination}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-xl px-8 py-5 text-base sm:text-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] ${className}`}
      style={{
        background: "var(--gradient-primary)",
        boxShadow: "var(--glow-primary), 0 10px 30px -10px oklch(0.72 0.22 145 / 0.6)",
      }}
    >
      <span className="absolute inset-0 rounded-xl bg-primary-hover opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="relative flex items-center gap-2 uppercase tracking-wide text-center">
        {children}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 shrink-0" />
      </span>
    </a>
  );
}

function PainCard({ icon: Icon, title, body }: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/40">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{body}</p>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold hover:bg-card/70"
      >
        <span>{q}</span>
        <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{a}</div>}
    </div>
  );
}

export default function SalesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 80% 20%, oklch(0.72 0.22 145 / 0.22), transparent 55%), radial-gradient(circle at 10% 90%, oklch(0.72 0.22 145 / 0.12), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-20 sm:pt-16 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
                Transforme seu <span className="text-primary">WhatsApp</span>
                <br className="hidden sm:block" /> em uma máquina de vendas
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0">
                Mensagens prontas, estratégias de persuasão e técnicas de fechamento para
                <span className="text-foreground font-semibold"> transformar conversas em clientes todos os dias.</span>
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2 text-left max-w-md mx-auto lg:mx-0 text-sm">
                {[
                  "Como recuperar clientes que desapareceram",
                  "Como gerar urgência sem pressão",
                  "Como aumentar sua taxa de fechamento",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary mt-0.5">📈</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm">
                <span>🎁</span>
                <span className="font-semibold">Bônus: <span className="text-primary">IA Fechamento Rápido</span></span>
              </div>

              <p className="mt-5 text-sm uppercase tracking-widest text-primary font-bold">
                ⚡ Assista hoje. Aplique hoje. Venda hoje.
              </p>

              <div className="mt-8 flex flex-col items-center lg:items-start gap-4">
                <GlowButton href="#oferta">Quero ter uma máquina de vendas no WhatsApp 🚀</GlowButton>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Liberação imediata</span>
                  <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Acesso vitalício</span>
                  <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Garantia de 7 dias</span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-3xl blur-3xl"
                style={{ background: "oklch(0.72 0.22 145 / 0.22)" }}
              />
              <img
                src={rauanWhatsappHero}
                alt="Rauan Pablo com celular na mão"
                className="relative aspect-square w-full rounded-2xl border border-border object-cover shadow-2xl"
              />
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Flame className="h-3.5 w-3.5" /> Serve para qualquer nicho
            </span>
          </div>
        </div>
      </section>

      {/* SEJA SINCERO — PAIN */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">Seja sincero</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Quantas vendas você já perdeu por <span className="text-destructive">não saber o que responder</span> no WhatsApp?
            </h2>
            <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
              Se você se identifica com alguma dessas situações, o problema não é o seu produto.
              <br />É que ninguém te ensinou a vender da forma certa.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <PainCard
              icon={Eye}
              title="😶 O cliente visualiza e desaparece"
              body={"Você responde rápido. Manda orçamento. Explica tudo.\nE o cliente simplesmente some.\n\nVocê fica olhando o WhatsApp esperando uma resposta que nunca chega. E a venda morre ali."}
            />
            <PainCard
              icon={HelpCircle}
              title={'🤔 O famoso: "Vou pensar"'}
              body={'O cliente demonstra interesse. Pergunta. Conversa. Parece que vai fechar.\n\nMas no final solta: "Vou pensar." E desaparece.\n\nA maioria dos vendedores não sabe conduzir a conversa para a decisão.'}
            />
            <PainCard
              icon={MessagesSquare}
              title="💬 Você improvisa em toda conversa"
              body={"Cada cliente faz uma pergunta diferente, e você responde do jeito que acha melhor.\nSem processo. Sem estratégia. Sem método.\n\nResultado? Vendas inconsistentes e muita oportunidade perdida."}
            />
            <PainCard
              icon={DollarSign}
              title="💸 O cliente fala que está caro — e você trava"
              body={"Quando surge a objeção de preço, você não sabe como reagir.\nDá desconto. Perde margem. Ou perde a venda.\n\nEnquanto outros vendedores fecham exatamente o mesmo tipo de cliente."}
            />
            <PainCard
              icon={Frown}
              title="📉 Você conversa muito e vende pouco"
              body={"Passa horas respondendo mensagens, mas no fim do mês percebe que trabalhou muito mais do que vendeu.\n\nResponder não é vender. Vender é conduzir."}
            />
            <div className="rounded-2xl border border-primary/40 bg-primary/5 p-7 flex flex-col justify-center">
              <Sparkles className="h-6 w-6 text-primary mb-3" />
              <p className="text-lg font-bold leading-snug">
                A verdade é simples: o problema <span className="text-muted-foreground">não é o produto, o serviço ou o preço.</span>
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                O problema é que você ainda não tem um <span className="text-primary font-semibold">processo de vendas</span> para o WhatsApp.
              </p>
              <p className="mt-3 text-xs text-muted-foreground italic">— Rauan Pablo</p>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTO DA COMUNICAÇÃO */}
      <section className="relative border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <div className="text-center">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Quanto dinheiro você está deixando de ganhar por <span className="text-destructive">não saber o que responder?</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">Todos os dias, oportunidades de venda estão escapando pelas suas mãos.</p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {[
              "Clientes que demonstram interesse, mas desaparecem.",
              "Conversas que parecem promissoras, mas nunca chegam ao fechamento.",
              "Objeções que travam a negociação.",
              "Horas investidas no WhatsApp sem gerar resultado.",
              "Frustração de ter um bom produto ou serviço e não conseguir converter mais clientes.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-6">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 mx-auto max-w-3xl space-y-5 text-center text-lg leading-relaxed text-muted-foreground">
            <p>
              A verdade é simples: na maioria das vezes, a venda não é perdida pelo preço.
              <span className="font-bold text-foreground"> Ela é perdida pela comunicação.</span>
            </p>
            <p>
              Enquanto você fica sem saber o que responder, alguém que domina vendas está fechando negócios com os mesmos tipos de clientes.
            </p>
            <p className="text-xl font-bold text-foreground">
              E é exatamente por isso que eu criei o <span className="text-primary">Máquina de Vendas no WhatsApp.</span>
            </p>
          </div>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24 text-center">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Nunca mais fique sem saber o que responder
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Um método prático que ensina como conduzir conversas, gerar conexão, quebrar objeções e aumentar suas vendas através do WhatsApp.
          </p>

          <div className="mt-12 mx-auto max-w-3xl rounded-2xl border border-primary/30 bg-card p-7 sm:p-10 text-left">
            <Target className="h-7 w-7 text-primary mb-5" />
            <p className="mb-5 font-bold text-foreground">Você vai aprender a:</p>
            <ul className="space-y-3">
              {["Manter o cliente engajado na conversa", "Responder objeções com confiança", "Evitar que o cliente desapareça após receber a proposta", "Conduzir a negociação de forma natural", "Transformar conversas em vendas"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 leading-relaxed text-muted-foreground">
              O método utiliza técnicas de persuasão, comunicação estratégica e fechamento para que você saiba exatamente o que dizer em cada etapa da conversa.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-foreground">
              {["Sem parecer robótico.", "Sem copiar scripts prontos.", "Sem depender da sorte."].map((item) => (
                <span key={item} className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">A transformação</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">O que muda quando você aplica o método</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Não é sobre decorar mensagens. É sobre entender o comportamento do cliente e saber exatamente o que falar, quando falar, como responder e como conduzir a conversa até a decisão de compra.
            </p>
            <p className="mt-4 font-bold text-foreground">Porque quem domina a comunicação não corre atrás de clientes. <span className="text-primary">Fecha mais vendas.</span></p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-destructive/30 bg-card p-7">
              <div className="flex items-center gap-2 mb-6">
                <X className="h-5 w-5 text-destructive" />
                <h3 className="text-lg font-black uppercase tracking-wider text-destructive">Hoje</h3>
              </div>
              <ul className="space-y-5">
                {[
                  { icon: "😶", text: "Você manda mensagem, o cliente visualiza e não responde. Fica no vácuo sem saber o que fazer." },
                  { icon: "🤷", text: 'Quando o cliente diz "vou pensar", você responde "ok, fico no aguardo" e nunca mais ouve dele.' },
                  { icon: "💸", text: "O cliente pede desconto e você cede — ou perde a venda porque não sabe mostrar o valor." },
                  { icon: "😰", text: "Você improvisa cada conversa e torce pra dar certo. Sem método, sem processo, sem confiança." },
                  { icon: "📉", text: "No final do mês, olha pro resultado e sabe que perdeu dezenas de vendas que podiam ter acontecido." },
                ].map((i) => (
                  <li key={i.text} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="text-xl shrink-0">{i.icon}</span>
                    <span>{i.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-primary/40 bg-card p-7"
                 style={{ boxShadow: "0 0 0 1px oklch(0.72 0.22 145 / 0.15), 0 20px 60px -30px oklch(0.72 0.22 145 / 0.4)" }}>
              <div className="flex items-center gap-2 mb-6">
                <Check className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-black uppercase tracking-wider text-primary">Com o método</h3>
              </div>
              <ul className="space-y-5">
                {[
                  { icon: "💬", text: "Você sabe exatamente o que mandar em cada etapa, do primeiro contato até o fechamento." },
                  { icon: "🔄", text: "Quando o cliente hesita, você usa técnicas de persuasão que reabrem a conversa e levam pro fechamento." },
                  { icon: "🎯", text: "Apresenta o preço com confiança e quebra objeções sem dar desconto desnecessário." },
                  { icon: "📋", text: "Cada conversa segue um processo testado — você sabe o que funciona e repete com consistência." },
                  { icon: "📈", text: "Seu faturamento aumenta porque você para de perder vendas que antes morriam no vácuo." },
                ].map((i) => (
                  <li key={i.text} className="flex gap-3 text-sm text-foreground leading-relaxed">
                    <span className="text-xl shrink-0">{i.icon}</span>
                    <span>{i.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-12 text-center text-lg max-w-2xl mx-auto">
            A diferença entre os dois cenários <span className="text-muted-foreground">não é talento.</span>
            {" "}É <span className="text-primary font-bold">técnica</span>. E você tem acesso a ela por
            <span className="text-foreground font-bold"> 12x de R$ 6,93.</span>
          </p>

          <div className="mt-8 flex justify-center">
            <GlowButton href="#oferta">Quero o método agora</GlowButton>
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">Bônus exclusivos</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Tudo isso vai com você</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { t: "IA personalizada para vendas", items: ["Respostas prontas", "Quebra de objeção", "Mensagens persuasivas"] },
              { t: "Como transmitir confiança no WhatsApp", items: ["Autoridade", "Segurança", "Posicionamento"] },
              { t: "37 mensagens persuasivas", items: ["Scripts de Persuasão & Direcionamento", "Recuperação", "Fechamento"] },
              { t: "Scripts de fechamento", items: ["Condução", "Urgência", "Fechamento natural"] },
            ].map((b, i) => (
              <div key={b.t} className="relative rounded-2xl border border-border bg-card p-7 overflow-hidden">
                <div className="absolute top-0 right-0 px-3 py-1 text-xs font-bold rounded-bl-xl bg-primary text-primary-foreground">
                  BÔNUS 0{i + 1}
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🎁</div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{b.t}</h3>
                    <ul className="space-y-1.5">
                      {b.items.map((it) => (
                        <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-primary" /> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section id="oferta" className="relative border-b border-border">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 50% 0%, oklch(0.72 0.22 145 / 0.18), transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-3xl px-6 py-20 sm:py-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">Oferta</p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Recapitulando…</h2>
          <p className="mt-4 text-muted-foreground">Você vai ter acesso à:</p>

          <div className="mt-10 rounded-3xl border border-primary/40 bg-card p-8 sm:p-12"
               style={{ boxShadow: "var(--glow-primary)" }}>
            <ul className="text-left space-y-2 text-muted-foreground max-w-md mx-auto">
              {[
                "O que fazer quando o cliente para de te responder",
                "Scripts prontos",
                "Estratégias de vendas",
                "Como levar seu cliente até o WhatsApp",
                "Ebook com 37 frases persuasivas",
                "Material de apoio para acelerar seus resultados",
                "Treinamento completo + 4 bônus exclusivos",
                "Arsenal de scripts + IA personalizada",
                "Acesso vitalício",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-primary shrink-0 mt-1" /> <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <div className="text-sm text-muted-foreground">De <span className="line-through">R$497</span> por apenas</div>
              <div className="mt-3 flex items-baseline justify-center gap-2">
                <span className="text-xl font-bold text-muted-foreground">12x de</span>
                <span className="text-2xl font-bold text-muted-foreground">R$</span>
                <span className="text-6xl sm:text-7xl font-black text-primary tracking-tighter">6,93</span>
              </div>
              <div className="mt-2 text-base text-foreground font-semibold">
                ou <span className="text-primary">R$ 67</span> à vista
              </div>
              <div className="text-sm text-muted-foreground mt-1">Pagamento único · Sem mensalidade</div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-4">
              <GlowButton className="w-full sm:w-auto">Garantir meu acesso agora</GlowButton>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5 text-primary" /> Acesso imediato</span>
                <span className="flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-primary" /> Compra segura</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> Garantia 7 dias</span>
                <span className="flex items-center gap-1.5"><Repeat className="h-3.5 w-3.5 text-primary" /> Vitalício</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUEM CRIOU — moved to end */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[260px]">
                <div
                  aria-hidden
                  className="absolute -inset-4 rounded-3xl blur-2xl"
                  style={{ background: "oklch(0.72 0.22 145 / 0.25)" }}
                />
                <img
                  src={rauanPhoto}
                  alt="Rauan Pablo"
                  className="relative aspect-[3/4] w-full rounded-2xl object-cover border border-border shadow-xl"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">Quem criou o método</p>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">RAUAN PABLO</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Nos últimos anos, desenvolvi métodos de condução, persuasão e fechamento que me ajudaram a faturar
                  <span className="text-foreground font-semibold"> mais de R$7 milhões</span> em vendas ao longo da minha trajetória comercial.
                </p>
                <p>
                  A <span className="text-primary font-semibold">Máquina de Vendas no WhatsApp</span> nasceu da prática. De conversas reais. Negociações reais. Fechamentos reais.
                </p>
                <p>Hoje, meu objetivo é ajudar outras pessoas a aprenderem como:</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {[
                  "prender atenção",
                  "conduzir decisões",
                  "aumentar fechamento",
                  "gerar autoridade",
                  "vender sem parecer desesperado",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-muted-foreground">
                    <Check className="h-4 w-4 text-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Dúvidas frequentes</h2>
          </div>
          <div className="space-y-3">
            <FaqItem
              q="Como vou receber acesso ao treinamento?"
              a="Assim que o pagamento for confirmado, você receberá imediatamente o acesso à área de membros para começar a aplicar o método ainda hoje."
            />
            <FaqItem
              q="Esse treinamento é para mim?"
              a={"Se você vende, agenda, negocia ou conversa com clientes pelo WhatsApp, sim.\n\nO Máquina de Vendas foi criado para empresários, vendedores, prestadores de serviço, profissionais da estética, consultores, afiliados e qualquer pessoa que queira transformar conversas em vendas."}
            />
            <FaqItem
              q="Por quanto tempo terei acesso?"
              a={"Seu acesso é vitalício.\n\nVocê poderá assistir às aulas quantas vezes quiser, no seu ritmo e de qualquer lugar."}
            />
            <FaqItem
              q="Quais são as formas de pagamento?"
              a={"Você pode pagar através de:\n\n✅ Pix\n✅ Cartão de crédito\n✅ PayPal\n✅ Parcelamento no cartão"}
            />
            <FaqItem
              q="Vou aprender exatamente o que responder para os clientes?"
              a={"Sim.\n\nO treinamento foi criado para mostrar mensagens, estratégias, técnicas de persuasão e respostas prontas para as situações mais comuns do WhatsApp.\n\nVocê saberá exatamente como agir em cada etapa da conversa."}
            />
            <FaqItem
              q="E se eu tiver dúvidas?"
              a={"Você terá acesso ao suporte dentro da área de alunos para enviar suas dúvidas e receber direcionamento.\n\nNosso objetivo é garantir que você consiga aplicar o método e gerar resultados."}
            />
          </div>
        </div>
      </section>

      {/* SUPORTE */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-whatsapp/15 text-whatsapp mb-5">
            <MessageCircle className="h-7 w-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Ainda tem alguma dúvida?</h2>
          <p className="mt-3 text-muted-foreground">
            Fale agora com nossa equipe. Teremos prazer em ajudar você a transformar seu WhatsApp em uma verdadeira Máquina de Vendas.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base font-bold text-primary-foreground transition-all hover:scale-[1.02]"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "0 10px 30px -10px oklch(0.78 0.18 150 / 0.6)",
            }}
          >
            <MessageCircle className="h-5 w-5" />
            Falar com o suporte
          </a>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com suporte no WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-primary-foreground shadow-2xl transition-transform hover:scale-110"
        style={{ background: "var(--whatsapp, #25D366)" }}
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rauan Pablo · Máquina de Vendas no WhatsApp · Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}