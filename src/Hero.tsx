import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./Hero.css";
import Background from "./Background";

/** Define o atraso (em segundos) da animação de cada elemento. */
const atraso = (segundos: number) =>
  ({ "--atraso": `${segundos}s` } as CSSProperties);

/**
 * Retorna [ref, visivel].
 * `visivel` fica true quando a seção entra na tela e volta a false quando sai,
 * então a animação acontece toda vez que o usuário chega nela.
 */
function useVisivelNaTela(limite = 0.35) {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    const observador = new IntersectionObserver(
      ([entrada]) => setVisivel(entrada.isIntersecting),
      { threshold: limite }
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, [limite]);

  return [ref, visivel] as const;
}

function Hero() {
  const [ref, visivel] = useVisivelNaTela();

  
  return (

    <section ref={ref} className={`hero ${visivel ? "visivel" : ""}`}>
      {/* Esfumado único atrás de todo o texto */}
       <Background />

            
      <div className="hero-esfumado" />

      <div className="hero-conteudo">
        <p className="hero-identificacao animar" style={atraso(0)}>
          Teacher Edalva Sampaio
        </p>

        <div className="hero-titulo-area">
          <h1 className="hero-titulo animar" style={atraso(0.15)}>
            Inglês e alemão
          </h1>
        </div>

        <p className="hero-descricao animar" style={atraso(0.75)}>
          Aulas personalizadas e preparadas com antecedência. Exercícios, jogos
          e conversação.
        </p>

        <div className="hero-duracao animar" style={atraso(0.95)}>
          <svg className="hero-duracao-icone" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>1 hora por encontro</span>
        </div>

        <a className="hero-botao animar" onClick={() => {
    document.getElementById("formulario")?.scrollIntoView({
      behavior: "smooth",
    });
  }} style={atraso(1.15)} href="#">
          Quero começar!
        </a>
      </div>
     
    </section>
  );
}
export default Hero;