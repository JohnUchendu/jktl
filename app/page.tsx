import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Vision from '@/components/Vision'
import Approach from '@/components/Approach'
import Partnership from '@/components/Partnership'
import CTA from '@/components/CTA'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Vision />
      <Approach />
      <Partnership />
      <CTA />
    </main>
  )
}