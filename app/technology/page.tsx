import { Header } from '@/components/header'
import { ComparisonSection } from '@/components/comparison-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Технология - GIS Protocol',
  description: 'Сравнение грибной сети и традиционного блокчейна',
}

export default function TechnologyPage() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh pointer-events-none opacity-50" />
      <div className="fixed inset-0 network-grid pointer-events-none opacity-20" />
      
      <Header />
      <div className="pt-24">
        <ComparisonSection />
      </div>
      <Footer />
    </main>
  )
}
