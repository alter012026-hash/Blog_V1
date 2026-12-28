import Link from "next/link";
import config from "../../site.config";

export const metadata = {
  title: `Receita Federal em 90 Dias — Cronograma + Questões Comentadas | ${config.name}`,
  description:
    "Cronograma de 90 dias até a prova da Receita Federal (21/03/2027), questões comentadas no estilo FGV, resumo de reta final e checklist. R$ 37, garantia de 7 dias.",
};

const CHECKOUT = "https://pay.kiwify.com.br/qEpE9f5";

export default function ReceitaFederal90Dias() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 20px", lineHeight: 1.65 }}>
      <h1>Receita Federal em 90 Dias</h1>
      <p><strong>Cronograma + Questões Comentadas</strong></p>
      <p>
        A prova é dia <strong>21 de março de 2027</strong> e as inscrições fecham em{" "}
        <strong>4 de fevereiro</strong>. O que separa quem passa de quem só
        &quot;estudou&quot; é organização e treino com questão comentada — é isso
        que este material entrega.
      </p>
      <h2>O que você recebe</h2>
      <ul>
        <li><strong>Cronograma de 90 dias</strong> — 12 semanas em 3 fases até a prova, trilhas de 2h/dia e 6h/dia</li>
        <li><strong>Questões comentadas no estilo FGV</strong> — gabarito, comentário que ensina e a pegadinha de cada questão</li>
        <li><strong>Resumo de reta final</strong> — fichas de revisão para as últimas 2 semanas</li>
        <li><strong>Checklist de inscrição e prova</strong> — prazos, DARF, documentos e o dia da prova</li>
        <li><strong>Simulado online</strong> para treinar — <Link href="/simulado">teste grátis aqui</Link></li>
      </ul>
      <h2>Investimento</h2>
      <p>
        <strong>R$ 37</strong> — menos que uma pizza, pelo plano inteiro até a
        prova. Pix ou cartão, acesso imediato. Garantia de 7 dias: se não
        servir para você, devolvemos o valor.
      </p>
      <p>
        <a href={CHECKOUT} style={{ display: "inline-block", background: "#0b7a3e", color: "#fff", padding: "14px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
          Quero o Receita Federal em 90 Dias
        </a>
      </p>
      <p style={{ fontSize: 14, opacity: 0.75 }}>
        Material de apoio aos estudos. Não substitui a leitura do Edital nº
        1/2026 e suas retificações no site oficial da FGV. Ninguém promete
        aprovação: entregamos organização e treino.
      </p>
    </main>
  );
}
