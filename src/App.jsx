import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import LayersSection from './components/LayersSection.jsx'
import Numbers from './components/Numbers.jsx'
import Story from './components/Story.jsx'
import Work from './components/Work.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <LayersSection />
        <Numbers />
        <Story />
        <Work />
      </main>
      <Contact />
    </>
  )
}
