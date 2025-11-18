import { Header } from '@/components/header'
import { WhitepaperSection } from '@/components/whitepaper-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'White Paper - GIS Protocol',
  description: 'Техническая документация и white paper GIS Protocol',
}

export default function WhitepaperPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <div className="pt-24">
        <WhitepaperSection />
      </div>
      <Footer />
    </main>
  )
}
