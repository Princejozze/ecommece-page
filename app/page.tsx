import { Hero } from '@/components/landing/Hero'
import { Services } from '@/components/landing/Services'
import { Portfolio } from '@/components/landing/Portfolio'
import { About } from '@/components/landing/About'
import { Contact } from '@/components/landing/Contact'
import { FAQ } from '@/components/landing/FAQ'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Contact />
      <FAQ />
    </>
  )
}
