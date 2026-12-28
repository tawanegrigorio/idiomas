import { useState, type FormEvent } from "react";
import "./Formulario.css";



function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [conhecimentoIngles, setConhecimentoIngles] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [cidade, setCidade] = useState("");
  const [idioma, setIdioma] = useState("");

  const enviarWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const mensagem = encodeURIComponent(
      `Olá, Edalva! Tudo bem?

Tenho interesse em suas aulas de idiomas.

Meus dados:
- Nome: ${nome}
- E-mail: ${email}
- WhatsApp: ${whatsapp}
- Conhecimento: ${
        conhecimentoIngles === "sim"
          ? "Já tenho conhecimento da linguagem."
          : "Não tenho conhecimento ainda."
      }
- Modalidade: ${modalidade}
- Cidade: ${cidade}
- Idioma de interesse: ${idioma}

Aguardo seu retorno para combinarmos os próximos passos.`
    );

    window.open(
      `https://wa.me/5588981830203?text=${mensagem}`,
      "_blank"
    );
  };

  return (
<section id="formulario" className="secao-formulario">
        <div className="conteudo-formulario">
        <div className="texto-apresentacao-formulario">
          <span className="rotulo-aulas-ao-vivo">AULAS AO VIVO</span>

          <h1 className="titulo-aprenda-agora">Aprenda agora!</h1>

          <p className="subtitulo-apresentacao">
            Conectando você a novas possibilidades
          </p>

          <div className="informacoes-aprendizado">
            <h2 className="titulo-niveis-aprendizado">
              Do iniciante ao avançado
            </h2>

            <ul className="lista-niveis-aprendizado">
              <li>
                <strong>Primeiros passos:</strong> Pronúncia, vocabulário e
                frases essenciais.
              </li>

              <li>
                <strong>Desenvolvimento:</strong> Gramática e conversação.
              </li>

              <li>
                <strong>Domínio do idioma:</strong> Fluência e comunicação
                avançada.
              </li>
            </ul>
          </div>
        </div>

        <div className="cartao-formulario">
          <div className="etiqueta-comecar-agora">
            Comece agora!
          </div>

          <p className="descricao-formulario">
            Dê o primeiro passo para novos conhecimentos.
          </p>

          <form
            className="formulario-inscricao"
            onSubmit={enviarWhatsApp}
          >
            <input
  className="campo-formulario"
  type="text"
  name="nome"
  placeholder="Digite seu nome completo*"
  aria-label="Nome completo"
  autoComplete="name"
  value={nome}
  onChange={(e) => setNome(e.target.value)}
  required
/>

            <input
              className="campo-formulario"
              type="email"
              name="email"
              placeholder="Digite seu e-mail*"
              aria-label="E-mail"
              autoComplete="email"
                value={email}
  onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="grupo-campo-formulario">
              <label className="rotulo-campo-formulario" htmlFor="whatsapp">
                WhatsApp (DDD + número)<span>*</span>
              </label>

              <div className="campo-whatsapp">
                <span className="bandeira-brasil" aria-label="Brasil">
                  🇧🇷
                </span>

                <span className="codigo-pais-whatsapp">+55</span>

                <input
                  id="whatsapp"
                  className="entrada-whatsapp"
                  type="tel"
                  name="whatsapp"
                  placeholder="(00) 00000-0000"
                  aria-label="Número de WhatsApp"
                  autoComplete="tel-national"
                    value={whatsapp}
  onChange={(e) => setWhatsapp(e.target.value)}
                  required
                />
              </div>
            </div>

            <fieldset className="grupo-opcoes-formulario">
              <legend className="rotulo-campo-formulario">
                Você já tem conhecimento na linguagem escolhida?<span>*</span>
              </legend>

              <div className="opcoes-lado-a-lado">
                <label className="opcao-formulario">
                  <input
  type="radio"
  name="conhecimento"
  value="sim"
  checked={conhecimentoIngles === "sim"}
  onChange={(e) => setConhecimentoIngles(e.target.value)}
  required
/> 
<span>Sim, já tenho.</span>
 </label>
                <label className="opcao-formulario">
                 <input
  type="radio"
  name="conhecimento"
  value="nao"
  checked={conhecimentoIngles === "nao"}
  onChange={(e) => setConhecimentoIngles(e.target.value)}
/>
                  <span>Não tenho.</span>
                </label>
              </div>
            </fieldset>

            <fieldset className="grupo-opcoes-formulario">
              <legend className="rotulo-campo-formulario">
                Modalidade de interesse<span>*</span>
              </legend>

              <div className="opcoes-lado-a-lado">
                <label className="opcao-formulario">
                  <input
  type="radio"
  name="modalidade"
  value="online"
  checked={modalidade === "online"}
  onChange={(e) => setModalidade(e.target.value)}
  required
/>
                  <span>Online</span>
                </label>

                <label className="opcao-formulario">
                  <input
  type="radio"
  name="modalidade"
  value="presencial"
  checked={modalidade === "presencial"}
  onChange={(e) => setModalidade(e.target.value)}
/>
                  <span>Presencial</span>
                </label>
                <label className="opcao-formulario">
                 <input
  type="radio"
  name="modalidade"
  value="compartilhada"
  checked={modalidade === "compartilhada"}
  onChange={(e) => setModalidade(e.target.value)}
/>
                  <span>Compartilhada</span>
                </label>
              </div>
            </fieldset>

            <input
              className="campo-formulario"
              type="text"
              name="cidade"
              placeholder="Cidade*"
              aria-label="Cidade de residência"
              autoComplete="address-level1"
                value={cidade}
  onChange={(e) => setCidade  (e.target.value)}
              required
            />

            <input
              className="campo-formulario"
              type="text"
              name="idioma"
              placeholder="Você tem interesse em inglês ou alemão?"
              aria-label="Idioma de interesse"
              value={idioma}
              onChange={(e) => setIdioma(e.target.value)}
              required
            />

            <button
              className="botao-enviar-formulario"
              type="submit"
            >
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
export default Formulario;