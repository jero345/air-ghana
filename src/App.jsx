import { useState } from 'react'
import './App.css'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Services from './components/Services'
import Fleet from './components/Fleet'
import About from './components/About'
import Network from './components/Network'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Noise from './components/Noise'
import LoadingScreen from './components/LoadingScreen'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      {loaded && (
        <>
          <Cursor />
          <Noise />
          <Navbar />
          <main>
            <Hero />
            <MarqueeStrip />
            <Services />
            <MarqueeStrip reverse bg="#006E43" color="#FDE021" />
            <Fleet />
            <About />
            <Network />
            <Gallery />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </>
  )
}
