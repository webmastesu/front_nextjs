"use client"

import { useRouter } from "next/navigation"
import { ItemCard } from "@/components/item-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Package } from "lucide-react"
import Image from "next/image"
import { CurrencyToggle } from "@/components/currency-toggle"
import { Game } from "@/lib/api"

interface ShopGameDetailClientProps {
  game: Game
}

export function ShopGameDetailClient({ game }: ShopGameDetailClientProps) {
  const router = useRouter()

  return (
    <>
      <main className="min-h-screen pb-20">
        {/* Header with Game Info */}
        <div className="relative h-48 overflow-hidden">
          <Image src={game.image_url || "/placeholder.svg"} alt={game.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-4">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4 glass-card"
              onClick={() => router.back()}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-3xl font-bold text-foreground">{game.name}</h1>
            <p className="text-sm text-muted-foreground">{game.category}</p>
          </div>
        </div>

        {/* Items List */}
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-foreground">Choose Item</h2>
              <span className="text-sm text-muted-foreground">{game.items?.length || 0} items</span>
            </div>
            <CurrencyToggle compact />
          </div>

          {game.items && game.items.length > 0 ? (
            <div className="space-y-2 animate-in fade-in duration-500">
              {game.items.map((item) => (
                <ItemCard key={item.id} {...item} game_id={game.id} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 glass-card rounded-lg">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No items available</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

