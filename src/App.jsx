import CabeceraPagina from './components/layout/CabeceraPagina/CabeceraPagina'
import Inicio from './components/layout/Inicio/Inicio'
import Nosotros from './components/layout/Nosotros/Nosotros'
import Testimonios from './components/layout/Testimonios/Testimonios'
import Vacantes from './components/layout/Vacantes/Vacantes'
import MisionVision from './components/layout/MisionVision/MisionVision'
import PieDePagina from "./components/layout/PieDePagina/PieDePagina";
import Landing from './components/layout/Landing/Landing'
import Widgets from './components/layout/WidgetsFlotantes/Widgets'
import RevealWrapper from './components/ui/RevealWrapper'
import { UsarEscalaPagina } from './hooks/UsarEscalaPagina'

function App() {
  UsarEscalaPagina()

  return (
    <>
      <CabeceraPagina/>
      <RevealWrapper><Inicio/></RevealWrapper>
      <RevealWrapper><Nosotros/></RevealWrapper>
      <RevealWrapper><Vacantes/></RevealWrapper>
      <RevealWrapper><Testimonios/></RevealWrapper>
      <RevealWrapper><MisionVision/></RevealWrapper>
      <RevealWrapper><Landing/></RevealWrapper>
      <RevealWrapper><PieDePagina/></RevealWrapper>
      <Widgets/>
    </>
  )
}

export default App
