
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Drinks from './pages/Drinks'
import SmallHunger from './pages/SmallHunger'
import Suggestions from './pages/Suggestions'
import Photos from './pages/Photos'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'

function App() {
  return (
    <div className="min-h-screen bg-cafe-dark text-cafe-cream">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/small-hunger" element={<SmallHunger />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
