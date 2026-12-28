
import "./Sobre.css";

function Sobre() {
  return (

<section className="secao-sobre">
  <img
    src="/imagens/edalva.png"
    alt="Edalva Sampaio"
    className="imagem-sobre"
  />
  <div className="textos-sobre">

    <h2 className="titulo-sobre">Who am I?</h2>

    <p className="paragrafo-sobre">
      Meu nome é Edalva Sampaio, sou professora de inglês e alemão e ajudo crianças, adolescentes e adultos a transformarem o desejo de aprender um novo idioma em novas oportunidades.
    </p>

    <p className="paragrafo-sobre">
      Morei durante um ano na Alemanha, uma experiência que ampliou meu contato com diferentes culturas e me proporcionou vivências importantes para minha trajetória com os idiomas. Essa experiência também contribuiu para enriquecer minha forma de ensinar, aproximando o aprendizado da realidade e das situações do dia a dia.
    </p>

    <p className="paragrafo-sobre">
      Ofereço aulas presenciais em Iguatu (CE) e online para alunos do Brasil e do exterior. Cada aula é planejada de acordo com seu nível e seus objetivos, com materiais exclusivos, slides e atividades práticas para tornar o aprendizado mais dinâmico, personalizado e eficiente.
    </p>

  </div>

</section>

  );
}
export default Sobre;