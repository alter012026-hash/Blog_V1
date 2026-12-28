import Link from "next/link";
import config from "../../site.config";

export const metadata = {
  title: `Receita Federal em 90 Dias — Cronograma + Questões Comentadas | ${config.name}`,
  description:
    "Cronograma de 90 dias até a prova da Receita Federal (21/03/2027), questões comentadas no estilo FGV, resumo de reta final e checklist. R$ 37, garantia de 7 dias.",
};

const CHECKOUT = "https://pay.kiwify.com.br/qEpE9f5";

const itens = [
  {
    icon: "🗓️",
    titulo: "Cronograma de 90 dias",
    texto:
      "12 semanas em 3 fases até a prova, com trilhas para quem trabalha (2h/dia) e para dedicação integral (6h/dia). Você sempre sabe o que estudar hoje.",
  },
  {
    icon: "🎯",
    titulo: "Questões comentadas no estilo FGV",
    texto:
      "Gabarito, comentário que ensina o conceito e a pegadinha de cada questão destacada — para você não cair nela na prova.",
  },
  {
    icon: "⚡",
    titulo: "Resumo de reta final",
    texto:
      "Fichas rápidas do que mais cai em cada disciplina, para revisar nas últimas 2 semanas sem matéria nova.",
  },
  {
    icon: "🖨️",
    titulo: "Calendário imprimível de 90 dias",
    texto:
      "12 semanas datadas até a prova para imprimir e colar na parede: escreva a matéria do dia, marque o que cumpriu e monte seu cronograma semanal. Inclui controle de simulados.",
  },
  {
    icon: "✅",
    titulo: "Checklist de inscrição e prova",
    texto:
      "Prazos, DARF, documentos e o dia da prova organizados — ninguém perde a vaga por eliminação boba.",
  },
];

export default function ReceitaFederal90Dias() {
  return (
    <main>
      <section
        style={{
          background: "linear-gradient(135deg, #0b3d5c 0%, #14557e 100%)",
          color: "#fff",
          padding: "48px 20px 40px",
        }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontWeight: 700, letterSpacing: 1.5, fontSize: 13, textTransform: "uppercase", margin: "0 0 12px" }}>
            Receita Federal · inscrições até 04/02 · prova em 21/03/2027
          </p>
          <h1 style={{ fontSize: 40, lineHeight: 1.15, margin: "0 0 16px" }}>
            Receita Federal em 90 Dias
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 680, margin: "0 auto 28px" }}>
            O plano completo para quem estuda sozinho: cronograma semana a
            semana, questões comentadas no estilo FGV e resumo de reta final.
            Sem teoria solta. Sem estudar no escuro.
          </p>
          <a
            href={CHECKOUT}
            style={{
              display: "inline-block",
              background: "#0b7a3e",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 18,
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            }}
          >
            Quero começar agora — R$ 37
          </a>
          <p style={{ margin: "14px 0 0", fontSize: 14, opacity: 0.85 }}>
            Acesso imediato · Pix ou cartão · Garantia de 7 dias
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "36px 20px 8px" }}>
        <img
          src="/images/receita-federal-90-dias.jpg"
          alt="Estudante se preparando para o concurso da Receita Federal com cronograma de estudos"
          style={{ width: "100%", borderRadius: 16, display: "block" }}
        />
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "24px 20px" }}>
        <h2 style={{ fontSize: 28, textAlign: "center", margin: "0 0 8px" }}>
          O que você recebe
        </h2>
        <p style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 28px", lineHeight: 1.6 }}>
          Tudo que você precisa entre hoje e o dia da prova, num material só —
          direto ao ponto, feito para a sua rotina.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 18,
          }}
        >
          {itens.map((item) => (
            <div
              key={item.titulo}
              style={{
                border: "1px solid #d7e3ee",
                borderRadius: 14,
                padding: "22px 20px",
                background: "#f7fafc",
                color: "#12212e",
              }}
            >
              <div style={{ fontSize: 30, marginBottom: 10 }}>{item.icon}</div>
              <h3 style={{ margin: "0 0 8px", fontSize: 18 }}>{item.titulo}</h3>
              <p style={{ margin: 0, lineHeight: 1.6 }}>{item.texto}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 28,
            border: "1px solid #d7e3ee",
            borderRadius: 14,
            padding: "22px 20px",
            lineHeight: 1.65,
            background: "#ffffff",
            color: "#12212e",
          }}
        >
          <h3 style={{ margin: "0 0 8px", fontSize: 18 }}>🎮 Treine no simulado gratuito</h3>
          <p style={{ margin: 0 }}>
            Antes de decidir, teste seu nível no{" "}
            <Link href="/simulado">simulado online do Passeja</Link> — questões
            comentadas, desafio do dia e resultado por matéria, sem pagar nada.
          </p>
        </div>
      </section>

      <section
        style={{
          background: "#f0f7f2",
          borderTop: "1px solid #d7e8dc",
          borderBottom: "1px solid #d7e8dc",
          padding: "40px 20px",
          textAlign: "center",
          color: "#12212e",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={{ margin: "0 0 6px", fontSize: 15, opacity: 0.75 }}>
            Investimento único, sem mensalidade
          </p>
          <p style={{ margin: "0 0 6px", fontSize: 44, fontWeight: 800, color: "#0b3d5c" }}>
            R$ 37
          </p>
          <p style={{ margin: "0 0 24px", lineHeight: 1.6 }}>
            Menos que uma pizza, pelo plano inteiro até a prova. Pagamento via
            Pix ou cartão, acesso imediato após a confirmação.
          </p>
          <a
            href={CHECKOUT}
            style={{
              display: "inline-block",
              background: "#0b7a3e",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: 12,
              fontWeight: 800,
              fontSize: 18,
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(11,122,62,0.3)",
            }}
          >
            Garantir meu material agora
          </a>
          <p style={{ margin: "16px 0 0", fontSize: 14, opacity: 0.8 }}>
            🛡️ Garantia de 7 dias: se não servir para você, devolvemos o valor.
          </p>
        </div>
      </section>

      <section style={{ maxWidth: 760, margin: "0 auto", padding: "32px 20px 48px", lineHeight: 1.65 }}>
        <h2 style={{ fontSize: 24 }}>Para quem é — e para quem não é</h2>
        <p>
          <strong>É para você</strong> se vai prestar auditor-fiscal ou
          analista-tributário, estuda sozinho, tem pouco tempo e precisa de
          direção e treino, não de mais teoria solta.
        </p>
        <p>
          <strong>Não é para você</strong> se procura promessa de aprovação —
          aqui ninguém promete resultado. Entregamos organização, treino e o
          caminho claro até 21 de março. O resto é o seu estudo, todo dia.
        </p>
        <p style={{ fontSize: 14, opacity: 0.75 }}>
          Material de apoio aos estudos. Não substitui a leitura do Edital nº
          1/2026 e suas retificações no site oficial da FGV.
        </p>
      </section>
    </main>
  );
}
