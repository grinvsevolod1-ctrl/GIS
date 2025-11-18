'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Wallet, ArrowRight, Info } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function BuyTokenSection() {
  const [amount, setAmount] = useState('')

  const calculateTokens = (usdAmount: string) => {
    const tokenPrice = 0.1
    return usdAmount ? (parseFloat(usdAmount) / tokenPrice).toLocaleString() : '0'
  }

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <Badge variant="outline" className="border-primary text-primary mb-2">
            Публичная продажа активна
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-balance">
            Купить <span className="text-primary glow-primary">GIS Token</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Присоединяйтесь к революции децентрализованных сетей
          </p>
        </div>

        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="space-y-6">
              {/* Price Info */}
              <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg border border-primary/20">
                <div>
                  <div className="text-sm text-muted-foreground">Текущая цена</div>
                  <div className="text-2xl font-bold text-primary">$0.10</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Следующий этап</div>
                  <div className="text-2xl font-bold text-foreground">$0.15</div>
                </div>
              </div>

              {/* Input Amount */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Сумма в USD
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="100"
                    className="w-full px-4 py-4 bg-input border border-border rounded-lg text-foreground text-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    USD
                  </div>
                </div>
              </div>

              {/* You Will Receive */}
              <div className="p-4 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Вы получите</span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-foreground">
                      {calculateTokens(amount)}
                    </div>
                    <div className="text-sm text-muted-foreground">GIS токенов</div>
                  </div>
                </div>
              </div>

              {/* Connect Wallet Button */}
              <Button size="lg" className="w-full gap-2 text-lg py-6">
                <Wallet className="w-5 h-5" />
                Подключить кошелек
                <ArrowRight className="w-5 h-5 ml-auto" />
              </Button>

              {/* Info */}
              <div className="flex items-start gap-3 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <Info className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Минимальная покупка: $10. Поддерживаются кошельки: Phantom, Solflare, MetaMask. Токены будут доступны сразу после завершения транзакции.
                </p>
              </div>

              {/* Payment Methods */}
              <div className="pt-6 border-t border-border">
                <div className="text-sm text-muted-foreground mb-3">Принимаем</div>
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium">
                    SOL
                  </div>
                  <div className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium">
                    USDC
                  </div>
                  <div className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium">
                    USDT
                  </div>
                  <div className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium">
                    ETH
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
