
import { useState, useEffect, useRef } from "react";
import "./Diferencial.css";

const diferenciais = [
  {
    id: 1,
    titulo: "Para diferentes fases da vida",
    descricao:
      "Crianças, adolescentes e adultos têm necessidades diferentes ao aprender. Atendo a todas essas faixas etárias, suas aulas serão de acordo com os seus objetivos.",
  },
  {
    id: 2,
    titulo: "Já vivi essa experiência",
    descricao:
      "Morei um ano na Alemanha. Essa vivência me ofereceu uma perspectiva cultural que enriquece meu ensino e ajuda a conectar o idioma ao contexto em que ele é utilizado.",
  },
  {
    id: 3,
    titulo: "Você não será apenas mais um aluno",
    descricao:
      "Preparo suas aulas com antecedência, considerando seus objetivos e necessidades. Isso significa estudar com propósito, em vez de seguir um conteúdo genérico que talvez não faça sentido para você.",
  },
  {
    id: 4,
    titulo: "Aprendizado personalizado",
    descricao:
      "Cada aluno tem seu próprio ritmo. Por isso, adapto as aulas às suas dificuldades, valorizando seu progresso e desenvolvendo sua confiança no idioma.",
  },
];

function Diferencial() {
  const [paginaAtual, setPaginaAtual] = useState(0);
  const gradeRef = useRef<HTMLDivElement>(null);
  const temporizadorRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const irParaPagina = (pagina: number) => {
    setPaginaAtual(pagina);

    const grade = gradeRef.current;
    const card = grade?.children[pagina] as HTMLElement | undefined;

    if (grade && card) {
      grade.scrollTo({
        left: card.offsetLeft - grade.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    temporizadorRef.current = setInterval(() => {
      setPaginaAtual((paginaAnterior) => {
        const proximaPagina =
          (paginaAnterior + 1) % diferenciais.length;

        const grade = gradeRef.current;
        const card = grade?.children[proximaPagina] as
          | HTMLElement
          | undefined;

        if (grade && card) {
          grade.scrollTo({
            left: card.offsetLeft - grade.offsetLeft,
            behavior: "smooth",
          });
        }

        return proximaPagina;
      });
    }, 5000);

    return () => {
      if (temporizadorRef.current) {
        clearInterval(temporizadorRef.current);
      }
    };
  }, []);

  return (
    <section className="secao-diferenciais">
      <header className="cabecalho-diferenciais">
        <h2 className="titulo-diferenciais">
          Por que escolher Edalva Sampaio?
        </h2>

        <p className="subtitulo-diferenciais">
          Descubra meu diferencial.
        </p>
      </header>

      <div className="grade-diferenciais" ref={gradeRef}>
        {diferenciais.map((diferencial) => (
          <article
            className="cartao-diferencial"
            key={diferencial.id}
          >
            <h3 className="titulo-cartao-diferencial">
              {diferencial.titulo}
            </h3>

            <p className="descricao-cartao-diferencial">
              {diferencial.descricao}
            </p>
          </article>
        ))}
      </div>

      <nav
        className="navegacao-diferenciais"
        aria-label="Navegação dos diferenciais"
      >
        {diferenciais.slice( 0,
  window.innerWidth <= 520 ? 4 : 2).map((diferencial, pagina) => (
          <button
            key={diferencial.id}
            type="button"
            className={`indicador-diferenciais ${
              paginaAtual === pagina ? "ativo" : ""
            }`}
            aria-label={`Mostrar diferencial ${pagina + 1}: ${diferencial.titulo}`}
            aria-current={paginaAtual === pagina ? "true" : undefined}
            onClick={() => irParaPagina(pagina)}
          />
        ))}
      </nav>
    </section>
  );
}

export default Diferencial;
