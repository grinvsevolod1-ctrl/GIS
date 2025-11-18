import { Header } from '@/components/header'
import { RoadmapSection } from '@/components/roadmap-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Дорожная карта - GIS Protocol',
  description: 'График развития и планы GIS Protocol',
}

export default function RoadmapPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <div className="pt-24">
        <RoadmapSection />
      </div>
      <Footer />
    </main>
  )
}
