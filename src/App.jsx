import React from 'react'
import Navbar from './component/Navbar'
import ButtonBar from './component/ButtonBar'
import Hero from './component/Hero'
import Section from './component/Section'
import Footer from './component/footer'
import Job from './component/Job'
import Animation from './Animation/Example'
import Example from './Animation/Example'

function App() {
  return (
    <div>
      <header>
        <Navbar />
        <Hero />
        <Section />
      </header>
      <main>
        <Job/>
        <Footer/>
        <ButtonBar />
        <Example/>
      </main>
    </div>
  )
}

export default App
