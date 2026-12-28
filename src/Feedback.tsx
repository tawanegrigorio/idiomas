import { useEffect, useState } from "react";
import "./Feedback.css";

const avaliacoes = [
  {
    id: 1,
    nome: "Tuyanne Alves",
    comentario:
      "As aulas são bastante didáticas, Edalva envolve o aluno de uma forma que tudo fica mais fácil de assimilar e aprender, com muita praticidade facilitando não só a aprendizagem mas também a fixação e aplicação prática no dia a dia.",
  },
  {
    id: 2,
    nome: "Giselly Camilo",
    comentario:
      "As aulas da Edalva, são completamente personalizadas de acordo com o nível e as necessidades minha e do meu filho. Já evoluímos bastante 💖",
  },
  {
    id: 3,
    nome: "Maria Luiza Eller",
    comentario:
      "As aulas de alemão da Edalva são excelentes, muito bem organizadas e dinâmicas. A professora explica os conteúdos com clareza, tornando a aprendizagem mais fácil. Recomendo as suas aulas a quem deseja aprender alemão num ambiente motivador e acolhedor!",
  },
  {
    id: 4,
    nome: "Livia Holanda",
    comentario:
      "As aulas com a Edalva são diferentes de todas que já fiz, posso fazer perguntas e errar sem medo. Além disso a metodologia das aulas  funciona muito bem e permite que os alunos possam participar diretamente das atividades propostas.",
  },
];

function Feedback() {
  const [comentarioAtual, setComentarioAtual] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setComentarioAtual((atual) => (atual + 1) % avaliacoes.length);
    }, 4000);

    return () => clearInterval(intervalo);
  }, []);
  return (
    <section className="secao-feedback" aria-label="Avaliações dos alunos">
    <h1 className="titulo-feedback">Avaliações dos alunos</h1>

    <div className="grade-avaliacoes">
      {avaliacoes.map((avaliacao, indice) => (
        <article
          className={`cartao-avaliacao ${
            indice === comentarioAtual ? "comentario-ativo" : ""
          }`}
          key={avaliacao.id}
        >
          <p className="comentario-avaliacao">
            “{avaliacao.comentario}”
          </p>

          <div className="identificacao-aluno">
            <span className="nome-aluno">{avaliacao.nome}</span>
          </div>
        </article>
      ))}
    </div>
  </section>
);
}
export default Feedback;