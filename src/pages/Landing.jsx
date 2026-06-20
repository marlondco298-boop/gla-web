import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionSeparator from '../components/SectionSeparator'
import Hero from '../sections/Hero'
import WhatWeDo from '../sections/WhatWeDo'
import Benefits from '../sections/Benefits'
import Showcase from '../sections/Showcase'
import CTA from '../sections/CTA'
import ApplicationForm from '../sections/ApplicationForm'

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionSeparator />
        <WhatWeDo />
        <SectionSeparator />
        <Benefits />
        <SectionSeparator />
        <Showcase />
        <SectionSeparator />
        <CTA />
        <SectionSeparator />
        <ApplicationForm />
      </main>
      <Footer />
    </>
  )
}
