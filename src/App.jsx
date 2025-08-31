import './App.css'
import About from './components/About'
import Footer from './components/Footer'
import Hero from './components/Hero'
import { Products } from './components/Products'
import {GTAVideoSection} from './components/GTAVideoSection'

function App() {

  return (
      <main className='relative min-h-screen w-screen overflow-x-hidden'>
         <Hero />
         <About />
         <Products />
         <GTAVideoSection />
         <Footer />
      </main>
  )
}

export default App
