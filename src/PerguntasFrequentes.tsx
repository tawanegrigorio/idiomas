
import { useState } from "react";
import "./PerguntasFrequentes.css";

type PerguntaFrequente = {
  pergunta: string;
  resposta: string;
};

type CategoriaPerguntas = {
  titulo: string;
  perguntas: PerguntaFrequente[];
};

const categoriasPerguntas: CategoriaPerguntas[] = [
  {
    titulo: "Informações:",
    perguntas: [
      {
        pergunta: "Quem sou eu?",
        resposta:
          "Meu nome é Edalva Sampaio e sou professora de inglês e alemão. Morei um ano na Alemanha, experiência que ampliou minha perspectiva cultural e minha forma de ensinar idiomas.",
      },
      {
        pergunta: "Posso aprender inglês do zero?",
        resposta:
          "Sim! O aprendizado pode começar pelos primeiros passos, com pronúncia, vocabulário e frases essenciais. O conteúdo avança gradualmente, respeitando seu ritmo e desenvolvendo sua confiança para se comunicar.",
      },
      {
        pergunta: "Como funciona o curso com Edalva?",
        resposta:
          "As aulas são preparadas com antecedência e consideram seus objetivos e suas necessidades. A proposta é estudar com propósito, desenvolver suas habilidades e aprender a utilizar o idioma em situações de comunicação.",
      },
      {
        pergunta: "Posso estudar pelo celular e pelo computador?",
        resposta:
          "As aulas online permitem estudar à distância. Para confirmar os recursos necessários, a plataforma utilizada e os requisitos para participar das aulas, entre em contato com a professora.",
      },
       {
        pergunta: "A partir de qual idade podemos começar as aulas?",
        resposta:
          "Ofereço aulas para crianças a partir dos 5 anos, com atividades adaptadas à idade e ao nível de conhecimento de cada aluno.",
},
    ],
  },
  {
    titulo: "Conversação",
    perguntas: [
      {
        pergunta: "Como funcionam os grupos de conversação em inglês?",
        resposta:
          "Os grupos de conversação são uma oportunidade para praticar o idioma e desenvolver suas habilidades de comunicação. As aulas são feitas em grupos de no máximo 5 participantes, com o mesmo nível e mesma faixa etária.",
      },
       {
        pergunta:
          "Qual é a diferença de aulas individuais e compartilhadas?",
        resposta:
          "As aulas individuais permitem direcionar o aprendizado às suas necessidades específicas com aula exclusiva. Nas aulas compartilhadas, o estudo acontece com outros participantes, serão até 5 alunos por aula, com dia e horários fixos.",
      },
      {
        pergunta: "Como funcionará as aulas presenciais?",
        resposta:
          "A partir do dia 1º de janeiro de 2027, as aulas não serão a domicílio, elas passarão a acontecer na sala da professora, localizada na rua 13 de maio, 173, em Taboleiro, Iguatu (CE). ",
      },
      {
        pergunta: "Como funciona os atrasos nas aulas?",
        resposta:
          "O atraso do aluno não estende o horário da aula, com mais de 15 minutos de atraso, a aula contará como dada.",
      },
    ],
  },
  {
    titulo: "Planos e condições",
    perguntas: [
    
      {
        pergunta: "Posso desmarcar a aula?",
        resposta:
          "Para desmarcar uma aula deve ser avisado com antecedência de até 24 horas.",
      },
      {
        pergunta: "Faltei e não avisei, como prosseguir?",
        resposta:
          "Falta sem aviso, ou avisada em menoss de 24 horas, conta como aula dada e não há reposição.",
      },
      {
        pergunta: "Faltei por emergência, tenho reposição?",
        resposta:
          "As possibilidades de reposição das aulas perdidas por emergência devem ser comprovadas com atestado médico, tanto nas aulas individuais como nas aulas compartilhadas.",
      },
      {
        pergunta: "As aulas acontecerão nos feriados?",
        resposta:
          "A mensalidade fixa corresponde a reserva do horário semanal. Nos meses de 5 semanas, a quinta aula é dada normalmente, sem custo adicional, por isso aulas que caírem em feriados não serão repostas, nem haverá desconto na mensalidade.",
      },
      {
        pergunta: "Período remoto, como funciona?",
        resposta:
          "Haverá um mês que aulas acontecerão somente no formato online, comunicado com 30 dias de antecedência. Neste mês os alunos presenciais passam a ter aulas online, no mesmo dia e horário, pagando o valor referente a aulas online.",
      },
    ],
  },
  {
    titulo: "Vigência e concordância",
    perguntas: [
      {
        pergunta: "Como funciona as reposições?",
        resposta:
          "Nas aulas individuais há reposições para faltas avisadas dentro do prazo ou com atestado médico. Nas aulas compartilhadas, só para faltas com atestado médico. O limite é de uma reposição por mês para quem tem 4 aulas mensais, 2 para quem tem 8 aulas mensais e 3 para quem tem 12 aulas mensais. As reposições devem acontecer no mesmo mês, depois disso a aula é considerada como perdida e não acumula. A data da reposição dependerá da minha disponibilidade. Se o aluno faltar a reposição, a aula não será remarcada.",
      },
    ],
  },
  {
    titulo: "Pagamentos",
    perguntas: [
      {
        pergunta: "Quais são as formas de pagamento?",
        resposta:
          "A forma de pagamento será por pix, com 5% de desconto para pagamentos antecipados.",
      },
      {
        pergunta: "Atrasos no pagamento:",
        resposta:
          "O vencimento será todo dia 5 do mês. Com mais de 7 dias de atrasos no pagamento, as aulas ficarão suspensas até a regularização.",
      },
    ],
  },
];

export default function PerguntasFrequentes() {
  const [perguntaAberta, setPerguntaAberta] = useState<string | null>(
    "O próximo passo começa com uma escolha."
  );

  function alternarPergunta(identificador: string) {
    setPerguntaAberta((atual) =>
      atual === identificador ? null : identificador
    );
  }

  return (
    <section
      className="secao-perguntas-frequentes"
      aria-labelledby="titulo-perguntas-frequentes"
    >
      <div className="conteudo-perguntas-frequentes">
        <aside className="apresentacao-perguntas-frequentes">
          <span className="rotulo-perguntas-frequentes">
            PERGUNTAS FREQUENTES
          </span>

          <h2
            className="titulo-perguntas-frequentes"
            id="titulo-perguntas-frequentes"
          >
            Conheça mais
            <span>Edalva Sampaio</span>
          </h2>

          <p className="descricao-perguntas-frequentes">
            Entenda mais sobre as aulas, os grupos de conversação e as
            condições.
          </p>
        </aside>

        <div className="lista-perguntas-frequentes">
          <article className="introducao-perguntas-frequentes">
            <button
              type="button"
              className="botao-pergunta-frequente botao-introducao-frequente"
              aria-expanded={
                perguntaAberta === "O próximo passo começa com uma escolha."
              }
              onClick={() =>
                alternarPergunta("O próximo passo começa com uma escolha.")
              }
            >
              <span className="titulo-introducao-frequente">
                O próximo passo começa com uma escolha.
              </span>

              <span className="simbolo-pergunta-frequente" aria-hidden="true">
                {perguntaAberta ===
                "O próximo passo começa com uma escolha."
                  ? "−"
                  : "+"}
              </span>
            </button>

            {perguntaAberta ===
              "O próximo passo começa com uma escolha." && (
              <div className="resposta-pergunta-frequente resposta-introducao-frequente">
                <p>
                  Não espere ter a oportunidade perfeita para aprender um novo
                  idioma. Prepare-se para ela. Com a orientação de Edalva
                  Sampaio, comece a construir hoje as habilidades que deseja
                  levar para o futuro.
                </p>

                <p>Escolha seu idioma e dê o primeiro passo.</p>
              </div>
            )}
          </article>

          {categoriasPerguntas.map((categoria, indiceCategoria) => (
            <section
              className="categoria-perguntas-frequentes"
              key={categoria.titulo}
            >
              <h3 className="titulo-categoria-perguntas">
                {categoria.titulo}
              </h3>

              {categoria.perguntas.map((item, indicePergunta) => {
                const identificador = `${indiceCategoria}-${indicePergunta}`;
                const aberta = perguntaAberta === identificador;
                const idResposta = `resposta-pergunta-${identificador}`;

                return (
                  <article
                    className={`item-pergunta-frequente ${
                      aberta ? "pergunta-frequente-aberta" : ""
                    }`}
                    key={identificador}
                  >
                    <button
                      type="button"
                      className="botao-pergunta-frequente"
                      aria-expanded={aberta}
                      aria-controls={idResposta}
                      onClick={() => alternarPergunta(identificador)}
                    >
                      <span className="texto-pergunta-frequente">
                        {item.pergunta}
                      </span>

                      <span
                        className="simbolo-pergunta-frequente"
                        aria-hidden="true"
                      >
                        {aberta ? "−" : "+"}
                      </span>
                    </button>

                    {aberta && (
                      <div
                        className="resposta-pergunta-frequente"
                        id={idResposta}
                      >
                        <p>{item.resposta}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
