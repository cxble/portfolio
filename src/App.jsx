import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AwardSpotlight from './components/AwardSpotlight'
import PortfolioGrid from './components/PortfolioGrid'
import Timeline from './components/Timeline'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-surface-950">
      <Navbar />
      <Hero />
      <AwardSpotlight />
      <PortfolioGrid />
      <Timeline />
      <Contact />
    </div>
  )
}

export default App