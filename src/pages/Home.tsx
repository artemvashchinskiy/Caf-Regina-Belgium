
import CafeArtwork from '../components/Home/CafeArtwork'
import CafeStorySection from '../components/Home/CafeStorySection'
import CafeReviews from '../components/Home/CafeReviews'
import Experience from '../components/Home/Experience'
import PracticalInfoSection from '../components/PracticalInfoSection'

function Home() {
  return (
    <main className="min-h-dvh bg-black text-cafe-cream">

      {/* ACCESSIBLE PAGE TITLE */}

      <h1 className="sr-only">
        Café Regina — Geniet Van Een Gezellige Tijd Bij Café Regina
      </h1>

      {/* FIGMA ARTWORK WITH INTERACTIVE NAVIGATION */}

      <CafeArtwork />

      {/* ABOUT / EXPERIENCE SECTION */}

      <Experience />

      <CafeStorySection />

      <CafeReviews />

      <PracticalInfoSection />

    </main>
  )
}

export default Home
