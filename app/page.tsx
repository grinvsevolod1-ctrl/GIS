import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <Hero />
      <Stats />
      <Footer />
    </main>
  )
}
