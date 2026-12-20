
import Hero from '../components/Photos/Hero'
import Slider from '../components/Photos/Slider'
import PhotosGallery from '../components/Photos/Photos'

export default function Photos() {
  return (
    <main className="min-h-dvh bg-cafe-dark text-cafe-cream">
      <Hero />
      <Slider />
      <PhotosGallery />
    </main>
  )
}
