import { Header } from '@/components/header'
import { Tokenomics } from '@/components/tokenomics'
import { PresaleSection } from '@/components/presale-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Токеномика - GIS Protocol',
  description: 'Узнайте о распределении токенов и presale GIS',
}

export default function TokenomicsPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <div className="pt-24">
        <Tokenomics />
        <PresaleSection />
      </div>
      <Footer />
    </main>
  )
}
