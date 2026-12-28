import { useState } from 'react'
import './App.css'
import './Hero'
import Hero from './Hero'
import Sobre from './Sobre'
import Feedback from './Feedback'
import Diferencial from './Diferencial'
import Planos from './Planos'
import Formulario from './Formulario'
import PerguntasFrequentes from './PerguntasFrequentes'
import Rodape from './Rodape'
import Catalogo from './Catalogo'
import Jogo from './Jogo'



function App() {
  const [count, setCount] = useState(0)

  return (
  <>
    <Hero />
    <Sobre />
    <Jogo />
    <Feedback />
    <Planos />
    <Catalogo />
    <Diferencial /> 
    <Formulario />
    <PerguntasFrequentes />
    <Rodape />

  </>
  )
}

export default App
  