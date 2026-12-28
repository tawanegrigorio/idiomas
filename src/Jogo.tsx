
import { useState } from "react";
import "./Jogo.css";

type Idioma = "ingles" | "alemao";

type Pergunta = {
  pergunta: string;
  alternativas: string[];
  respostaCorreta: string;
  nivel: "Básico" | "Intermediário";
};

const perguntas: Record<Idioma, Pergunta[]> = {
  ingles: [
    {
      pergunta: "O que significa 'tea'?",
      alternativas: ["Café", "Chá", "Leite"],
      respostaCorreta: "Chá",
      nivel: "Básico",
    },
    {
      pergunta: "Como se diz 'obrigado(a)' em inglês?",
      alternativas: ["Please", "Sorry", "Thank you"],
      respostaCorreta: "Thank you",
      nivel: "Básico",
    },
    {
      pergunta: "Complete: She ___ a student.",
      alternativas: ["are", "is", "am"],
      respostaCorreta: "is",
      nivel: "Básico",
    },
    {
      pergunta: "O que significa 'I have been studying'?",
      alternativas: [
        "Eu estudarei",
        "Eu tenho estudado",
        "Eu estava dormindo",
      ],
      respostaCorreta: "Eu tenho estudado",
      nivel: "Intermediário",
    },
    {
      pergunta: "Escolha a frase gramaticalmente correta:",
      alternativas: [
        "He don't like coffee.",
        "He doesn't likes coffee.",
        "He doesn't like coffee.",
      ],
      respostaCorreta: "He doesn't like coffee.",
      nivel: "Intermediário",
    },
  ],

  alemao: [
    {
      pergunta: "O que significa 'Hallo'?",
      alternativas: ["Adeus", "Olá", "Obrigado"],
      respostaCorreta: "Olá",
      nivel: "Básico",
    },
    {
      pergunta: "Como se diz 'obrigado(a)' em alemão?",
      alternativas: ["Danke", "Bitte schön", "Tschüss"],
      respostaCorreta: "Danke",
      nivel: "Básico",
    },
    {
      pergunta: "Complete: Ich ___ müde.",
      alternativas: ["bist", "bin", "sind"],
      respostaCorreta: "bin",
      nivel: "Básico",
    },
    {
      pergunta: "O que significa 'Ich lerne seit zwei Jahren Deutsch'?",
      alternativas: [
        "Aprendi alemão em duas semanas.",
        "Vou aprender alemão amanhã.",
        "Estudo alemão há dois anos.",
      ],
      respostaCorreta: "Estudo alemão há dois anos.",
      nivel: "Intermediário",
    },
    {
      pergunta: "Escolha a frase correta em alemão:",
      alternativas: [
        "Ich habe einen Hund.",
        "Ich bin einen Hund.",
        "Ich haben ein Hund.",
      ],
      respostaCorreta: "Ich habe einen Hund.",
      nivel: "Intermediário",
    },
  ],
};

function Jogo() {
  const [iniciou, setIniciou] = useState(false);
  const [idioma, setIdioma] = useState<Idioma>("ingles");
  const [indicePergunta, setIndicePergunta] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [erros, setErros] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [respostaSelecionada, setRespostaSelecionada] =
    useState<string | null>(null);

  const listaPerguntas = perguntas[idioma];
  const perguntaAtual = listaPerguntas[indicePergunta];

  function trocarIdioma(novoIdioma: Idioma) {
    setIdioma(novoIdioma);
    setIndicePergunta(0);
    setAcertos(0);
    setErros(0);
    setFinalizado(false);
    setFeedback("");
    setRespostaSelecionada(null);
  }

  function responder(alternativa: string) {
    if (respostaSelecionada !== null || finalizado) {
      return;
    }

    setRespostaSelecionada(alternativa);

    const acertou = alternativa === perguntaAtual.respostaCorreta;

    if (acertou) {
      setAcertos((total) => total + 1);
      setFeedback("Muito bem! Resposta correta!");
    } else {
      setErros((total) => total + 1);
      setFeedback(
        `Não foi dessa vez! A resposta correta é: ${perguntaAtual.respostaCorreta}. Continue estudando!`
      );
    }

    window.setTimeout(() => {
      if (indicePergunta === listaPerguntas.length - 1) {
        setFinalizado(true);
      } else {
        setIndicePergunta((indice) => indice + 1);
      }

      setRespostaSelecionada(null);
    }, 1200);
  }

  function reiniciarJogo() {
    setIndicePergunta(0);
    setAcertos(0);
    setErros(0);
    setFinalizado(false);
    setFeedback("");
    setRespostaSelecionada(null);
    setIniciou(false);
  }
  

  return (
    <main className="jogo">
      {!iniciou ? (
        <section className="capa-jogo">
          <span className="capa-etiqueta">SEU PRÓXIMO DESAFIO</span>

          <h2>
            Aprender um novo idioma pode ser mais fácil do que você imagina!
          </h2>

          <p>
            Teste seus conhecimentos, descubra novas palavras e dê o próximo
            passo na sua jornada com o inglês ou o alemão.
          </p>

          <div className="capa-detalhes">
            <span>5 perguntas</span>
            <span>•</span>
            <span>Do básico ao intermediário</span>
          </div>

          <button
            type="button"
            className="botao-comecar"
            onClick={() => setIniciou(true)}
          >
            Começar desafio →
          </button>

          <p className="capa-rodape">
            Aprenda no seu ritmo. Cada resposta é uma oportunidade de evoluir!
          </p>
        </section>
      ) : (
        <div className="jogo-conteudo">
          <header className="jogo-cabecalho">
            <div className="seletor-idioma">
              <button
                type="button"
                className={`idioma-btn ${
                  idioma === "ingles" ? "ativo" : ""
                }`}
                onClick={() => trocarIdioma("ingles")}
                aria-pressed={idioma === "ingles"}
              >
                <img src="/imagens/bandeira.jpg" alt="" />
                Inglês
              </button>

              <button
                type="button"
                className={`idioma-btn ${
                  idioma === "alemao" ? "ativo" : ""
                }`}
                onClick={() => trocarIdioma("alemao")}
                aria-pressed={idioma === "alemao"}
              >
                <img src="/imagens/bandeiraalemanha.jpg" alt="" />
                Alemão
              </button>
            </div>
              <h1>Selecione a resposta correta:</h1>
          </header>

          {finalizado ? (
            <section className="resultado" aria-live="polite">
              <h2>Parabéns por concluir o jogo!</h2>

              <p>
                Você terminou o desafio de{" "}
                {idioma === "ingles" ? "inglês" : "alemão"}.
              </p>

              <div className="pontuacao">
                <p>
                  <strong>Acertos:</strong> {acertos}
                </p>
                <p>
                  <strong>Erros:</strong> {erros}
                </p>
                <p>
                  <strong>Total:</strong> {listaPerguntas.length} perguntas
                </p>
              </div>

              {erros === 0 ? (
                <p>
                  Excelente! Você acertou todas. Continue praticando para
                  avançar ainda mais!
                </p>
              ) : (
                <div className="incentivo">
                  <h3>Precisamos estudar mais! Vamos juntos!</h3>
                  <p>
                    Errar faz parte do aprendizado. Com aulas orientadas,
                    você pode fortalecer seu vocabulário, entender a
                    gramática e ganhar confiança para conversar.
                  </p>
                </div>
              )}

              <p className="convite">
                Que tal dar o próximo passo no seu aprendizado com aulas
                personalizadas?
              </p>

              <button
                type="button"
                className="botao-professora"
                onClick={() => {
                  document.getElementById("formulario")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                Quero conhecer as aulas
              </button>

              <button
                type="button"
                className="reiniciar-btn"
                onClick={reiniciarJogo}
              >
                Jogar novamente
              </button>
            </section>
          ) : (
            <section className="pergunta-area" aria-live="polite">
              <div className="pergunta">
                {perguntaAtual.pergunta}
              </div>

              <div className="alternativas">
                {perguntaAtual.alternativas.map((alternativa, indice) => {
                  const selecionada = respostaSelecionada === alternativa;
                  const correta =
                    selecionada &&
                    alternativa === perguntaAtual.respostaCorreta;

                  return (
                    <button
                      key={alternativa}
                      type="button"
                      className={`alternativa ${
                        selecionada
                          ? correta
                            ? "correta"
                            : "incorreta"
                          : ""
                      }`}
                      onClick={() => responder(alternativa)}
                      disabled={respostaSelecionada !== null}
                    >
                      <span className="numero-alternativa">
                        {indice + 1}
                      </span>

                      <span>{alternativa}</span>
                    </button>
                  );
                })}
              </div>

              <p className="feedback" aria-live="polite">
                {feedback}
              </p>

    
            </section>
          )}
        </div>
      )}
    </main>
  );
}

export default Jogo;
