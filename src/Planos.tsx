
import { useState } from "react";
import "./Planos.css";

type Modalidade = "Online" | "Presencial" | "Compartilhadas";

const planosPorModalidade = {
  Online: [
    {
      titulo: "Individual Inglês",
      subtitulo: "Exclusividade",
      preco: "R$ 280,00",
      idioma: "inglês",
      itens: [
        "Link enviado com antecedência.",
        "Aula ao vivo.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação.",
      ],
      destaque: false,
    },
    {
      titulo: "Individual Alemão",
      subtitulo: "Exclusividade",
      preco: "R$ 320,00",
      idioma: "alemão",
      itens: [
        "Link enviado com antecedência.",
        "Aula ao vivo.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação.",
      ],
      destaque: true,
    },
  ],

  Presencial: [
    {
      titulo: "Individual Inglês",
      subtitulo: "Aulas presenciais",
      preco: "R$ 320,00",
      idioma: "inglês",
      itens: [
        "Aulas presenciais com horário combinado.",
        "Acompanhamento individual.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação.",
      ],
      destaque: false,
    },
    {
      titulo: "Individual Alemão",
      subtitulo: "Aulas presenciais",
      preco: "R$ 400,00",
      idioma: "alemão",
      itens: [
        "Aulas presenciais com horário combinado.",
        "Acompanhamento individual.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação.",
      ],
      destaque: true,
    },
  ],

  Compartilhadas: [
    {
      titulo: "Inglês Compartilhado Online",
      subtitulo: "Aprenda em grupo",
      preco: "R$ 240,00",
      idioma: "inglês",
      itens: [
        "Aprenda com outros alunos.",
        "Aulas ao vivo e participativas.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação em grupo.",
      ],
      destaque: false,
    },
    {
      titulo: "Alemão Compartilhado Online",
      subtitulo: "Aprenda em grupo",
      preco: "R$ 320,00",
      idioma: "alemão",
      itens: [
        "Aprenda com outros alunos.",
        "Aulas ao vivo e participativas.",
        "1 hora de aula, 1 vez na semana.",
        "Exercícios, jogos e conversação em grupo.",      ],
      destaque: true,
    },
  ],
};

const modalidades: Modalidade[] = [
  "Online",
  "Presencial",
  "Compartilhadas",
];

function Planos() {
  const [modalidadeSelecionada, setModalidadeSelecionada] =
    useState<Modalidade>("Online");

  const planos = planosPorModalidade[modalidadeSelecionada];

  return (
    <section className="secao-planos">
      <div className="cabecalho-planos">
        <span className="rotulo-planos">ESCOLHA SEU PLANO</span>

        <h2 className="titulo-planos">
          Inglês e alemão
          <span>por menos.</span>
        </h2>

        <p className="descricao-planos">
          Aulas, conversação e exercícios. Tudo em um só lugar.
        </p>
      </div>

      <div className="opcoes-planos">
        {modalidades.map((modalidade) => (
          <button
            key={modalidade}
            type="button"
            className={`botao-opcao-plano ${
              modalidadeSelecionada === modalidade ? "ativo" : ""
            }`}
            aria-pressed={modalidadeSelecionada === modalidade}
            onClick={() => setModalidadeSelecionada(modalidade)}
          >
            {modalidade}
          </button>
        ))}
      </div>

      <p className="desconto-planos">
         5% de desconto em pagamento antecipado.
      </p>

      <div className="grade-planos">
        {planos.map((plano) => (
          <article
            className={`cartao-plano ${
              plano.destaque ? "cartao-plano-destaque" : ""
            }`}
            key={`${modalidadeSelecionada}-${plano.idioma}`}
          >
            <h3 className="titulo-cartao-plano">
              {plano.titulo}
            </h3>

            <p className="subtitulo-cartao-plano">
              {plano.subtitulo}
            </p>

            <div className="preco-cartao-plano">
              {plano.preco}
              <span>/mês</span>
            </div>

            <ul className="lista-beneficios-plano">
              {plano.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <button
              type="button"
              className="botao-plano"
              onClick={() => {
                document.getElementById("formulario")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              Quero aprender {plano.idioma}
            </button>
          </article>
        ))}
      </div>

                  <button
              type="button"
              className="botao-pagamento-plano"
              onClick={() => {
                document.getElementById("formulario")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              Pague com <span><img width="28" height="28" src="https://img.icons8.com/color/48/pix.png" alt="pix"/></span> Pix
            </button>
    </section>
  );
}
export default Planos;