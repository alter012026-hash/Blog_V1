import Link from "next/link";

export default function ProdutoCta() {
  return (
    <section className="section reveal">
      <div className="container">
        <div
          style={{
            background: "linear-gradient(135deg, #0b3d5c 0%, #14557e 100%)",
            borderRadius: "var(--radius-xl)",
            padding: "36px 40px",
            color: "#fff",
          }}
        >
          <p style={{ margin: "0 0 8px", fontWeight: 700, letterSpacing: 1, fontSize: 13 }}>
            RECEITA FEDERAL · PROVA EM 21/03/2027
          </p>
          <h2 style={{ margin: "0 0 12px", fontSize: 28 }}>
            Receita Federal em 90 Dias
          </h2>
          <p style={{ margin: "0 0 20px", maxWidth: 640 }}>
            Cronograma de 90 dias até a prova, questões comentadas no estilo
            FGV com a pegadinha de cada uma, resumo de reta final e checklist
            de inscrição. Por <strong>R$ 37</strong>, com garantia de 7 dias.
          </p>
          <Link
            href="/receita-federal-90-dias"
            style={{
              display: "inline-block",
              background: "#0b7a3e",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: 10,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Ver o material completo
          </Link>
        </div>
      </div>
    </section>
  );
}
