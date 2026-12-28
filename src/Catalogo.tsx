import { useState } from "react";
import "./Catalogo.css";

const planos = [
  {
    titulo: "Valor por hora inglês",
    valores: [
      "Online individual — R$ 70,00",
      "Online compartilhada — R$ 60,00",
      "Presencial individual — R$ 80,00",
      "Presencial compartilhada — R$ 70,00",
    ],
  },
  {
    titulo: "Valor por hora alemão",
    valores: [
      "Online individual — R$ 90,00",
      "Online compartilhada — R$ 80,00",
      "Presencial individual — R$ 100,00",
      "Presencial compartilhada — R$ 90,00",
    ],
  },
  {
    titulo: "Inglês online individual",
    valores: [
      "1x por semana — R$ 280,00",
      "2x por semana— R$ 560,00",
      "3x por semana — R$ 840,00",
    ],
  },
  {
    titulo: "Alemão online individual",
    valores: [
      "1x por semana — R$ 360,00",
      "2x por semana— R$ 720,00",
      "3x  por semana — R$ 1.080,00",
    ],
  },
  {
    titulo: "Inglês online compartilhada",
    valores: [
      "1x por semana — R$ 240,00",
      "2x por semana— R$ 480,00",
      "3x por semana —   R$ 720,00",
    ],
  },
  {
    titulo: "Alemão online compartilhada",
    valores: [
      "1x por semana — R$ 320,00",
      "2x por semana— R$ 640,00",
      "3x por semana —     R$ 960,00",
    ],
  },
    {
    titulo: "Inglês presencial individual",
    valores: [
      "1x por semana — R$ 320,00",
      "2x por semana— R$ 640,00",
      "3x por semana — R$ 960,00",
    ],
  },
    {
    titulo: "Alemão presencial individual",
    valores: [
      "1x por semana — R$ 400,00",
      "2x por semana— R$ 800,00",
      "3x por semana—R$ 1.200,00",
    ],
  },
   {
    titulo: "Inglês presencial compartilhada",
    valores: [
      "1x por semana — R$ 280,00",
      "2x por semana— R$ 560,00",
      "3x por semana— R$ 840,00",
    ],
  },
   {
    titulo: "Alemão presencial compartilhada",
    valores: [
      "1x por semana — R$ 360,00",
      "2x por semana— R$ 720,00",
      "3x por semana— R$ 1.080,00",
    ], 
  },
];

function Catalogo() {
  const [planoAtual, setPlanoAtual] = useState(0);

  function avancarPlano() {
    setPlanoAtual((atual) => (atual + 1) % planos.length);
  }

  const plano = planos[planoAtual];

  return (
    <section className="catalogo">
      <header className="catalogo-cabecalho">
        <h2>Catálogo</h2>

        <div className="catalogo-faixa">
          Conheça todos os planos
        </div>
      </header>

      <div className="catalogo-conteudo">
        <div
          className="catalogo-cartao"
          key={planoAtual}
          onClick={avancarPlano}
          role="button"
          tabIndex={0}
          aria-label={`${plano.titulo}. Clique para ver o próximo plano`}
          onKeyDown={(evento) => {
            if (evento.key === "Enter" || evento.key === " ") {
              evento.preventDefault();
              avancarPlano();
            }
          }}
        >


          <h3>{plano.titulo}</h3>

          <ul className="catalogo-lista-valores">
  {plano.valores.map((valor, indice) => {
    const [descricao, preco] = valor.split("—").map((parte) => parte.trim());

    const descricaoFormatada = descricao.match(
      /^(\d+x)\s*(por semana)?$/i
    );

    return (
      <li key={indice} className="catalogo-item-preco">
        <span className="catalogo-frequencia">
          {descricaoFormatada
            ? descricaoFormatada[1]
            : indice + 1}
        </span>

        <span className="catalogo-periodo">
          {descricaoFormatada
            ? descricaoFormatada[2] || "por semana"
            : descricao}
        </span>

        <span className="catalogo-preco">{preco}</span>
      </li>
    );
  })}
</ul>
        </div>
      </div>
    </section>
  );
}
export default Catalogo;