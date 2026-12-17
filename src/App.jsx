import React from 'react'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { About, Contact, Education, Experience, Extracurricular, Navbar, Tech, Works, StarsCanvas } from './components' // if you want to use skills balls make sure to import tech and do the same for src\components\index.js
import OrbitHero from './components/ui/orbit-cards-hero'
import AboutEasterEgg from './components/AboutEasterEgg'
import { Analytics } from '@vercel/analytics/react'

function App() {
  return (
      <BrowserRouter>
        <div className='relative z-0 bg-primary'>
          <Navbar />
          <OrbitHero
            titleLine1="Olá, sou o"
            titleLine2="Mário Fernandes."
            subtitle={"Software Engineer com mais de 3 anos de experiência,\nem desenvolvimento, cloud e automação."}
            primaryCta="Ver projetos"
            secondaryCta="Sobre mim"
            primaryHref="#projects"
            secondaryHref="#about"
          />
          <About />
          <Education />
          <Experience />
          <Extracurricular />
          <Tech />
          <Works />
          {/* <Feedbacks /> */}
          <div className="div relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
          <AboutEasterEgg />
          <Analytics />
        </div>
      </BrowserRouter>
  )
}

export default App
