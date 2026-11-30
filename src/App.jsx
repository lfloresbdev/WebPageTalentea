import CabeceraPagina from './components/layout/CabeceraPagina/CabeceraPagina'
import Inicio from './components/layout/Inicio/Inicio'
import StatsStrip from './components/layout/StatsStrip/StatsStrip'
import Nosotros from './components/layout/Nosotros/Nosotros'
import Marquee from './components/ui/Marquee'
import Vacantes from './components/layout/Vacantes/Vacantes'
import Testimonios from './components/layout/Testimonios/Testimonios'
import MisionVision from './components/layout/MisionVision/MisionVision'
import PieDePagina from "./components/layout/PieDePagina/PieDePagina";
import Landing from './components/layout/Landing/Landing'
import Widgets from './components/layout/WidgetsFlotantes/Widgets'
import RevealWrapper from './components/ui/RevealWrapper'

function App() {
  return (
    <>
      <CabeceraPagina/>
      <RevealWrapper><Inicio/></RevealWrapper>
      <StatsStrip/>
      <RevealWrapper><Nosotros/></RevealWrapper>
      <Marquee/>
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
