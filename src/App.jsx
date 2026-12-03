import { Footer } from './components/Footer.jsx'
import { Gallery } from './components/Gallery.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Press } from './components/Press.jsx'
import { Publication } from './components/Publication.jsx'
import { Ticker } from './components/Ticker.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="topo" className="flex-1 w-full">
        <Hero />
        <Ticker />
        <Publication />
        <Gallery />
        <Press />
      </main>
      <Footer />
    </div>
  )
}
