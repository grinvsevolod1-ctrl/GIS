import { Header } from '@/components/header'
import { AboutSection } from '@/components/about-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'О проекте - GIS Protocol',
  description: 'Узнайте о GIS Protocol - первом протоколе грибной сети, вдохновленном природой',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <div className="pt-24">
        <AboutSection />
      </div>
      <Footer />
    </main>
  )
}
