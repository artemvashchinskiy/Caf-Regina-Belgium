
import Reservation from '../components/ContactUs/Reservation'
import exteriorImage from '../../assets/environment/exterior.jpg'
import PracticalInfoSection from '../components/PracticalInfoSection'

function ContactUs() {
  return (
    <main className="w-full bg-[#21170f]">
      {/* Contact header with fading exterior background */}
      <section className="relative isolate overflow-hidden bg-[#21170f]">
        {/* Background photo */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${exteriorImage})` }}
          aria-hidden="true"
        />

        {/* Dark overlay */}
        <div
          className="absolute inset-0 -z-10 bg-[#21170f]/45"
          aria-hidden="true"
        />

        {/* Fade photo into the page background */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-b from-transparent via-[#21170f]/80 to-[#21170f]"
          aria-hidden="true"
        />

        {/* Contact information */}
        <div className="mx-auto flex min-h-[620px] max-w-4xl flex-col items-center justify-center px-6 pb-36 pt-28 text-center sm:min-h-[680px]">
          <span className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-cafe-gold">
            Café Regina · Zelzate
          </span>

          <h1 className="font-cafe text-5xl text-cafe-cream drop-shadow-lg sm:text-6xl md:text-7xl">
            Contact Us
          </h1>

          <div className="my-7 h-px w-20 bg-cafe-gold" />

          <address className="text-lg not-italic leading-loose text-cafe-cream drop-shadow-md">
            Café Regina
            <br />
            Grote Markt 15
            <br />
            9060 Zelzate
            <br />
            Belgium
          </address>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-block border border-cafe-gold px-9 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold backdrop-blur-sm transition duration-300 hover:bg-cafe-gold hover:text-[#21170f]"
          >
            Get directions
          </a>
        </div>
      </section>

      {/* Reservation section */}
      <Reservation />
      <PracticalInfoSection />
    </main>
  )
}

export default ContactUs
