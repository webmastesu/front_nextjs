"use client"

import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ItemCard } from "@/components/item-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Package } from "lucide-react"
import { CurrencyToggle } from "@/components/currency-toggle"
import { Game } from "@/lib/api"

interface GameDetailClientProps {
  game: Game
}

export function GameDetailClient({ game }: GameDetailClientProps) {
  const router = useRouter()

  return (
    <>
      <main className="min-h-screen pb-20">
        {/* Banner */}
        <div className="relative h-48 sm:h-64 overflow-hidden">
          <Image src={game.banner_url || game.image_url || "/placeholder.svg"} alt={game.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <Button variant="ghost" size="icon" className="absolute top-4 left-4 glass" asChild>
            <Link href="/">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Game Info */}
        <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-10">
          <div className="flex items-end gap-4 mb-6">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden glass-card flex-shrink-0">
              <Image src={game.image_url || "/placeholder.svg"} alt={game.name} fill className="object-cover" />
            </div>
            <div className="flex-1 pb-2">
              <h1 className="text-2xl sm:text-3xl font-bold">{game.name}</h1>
              <p className="text-muted-foreground">{game.category}</p>
            </div>
          </div>

          {game.description && (
            <p className="text-muted-foreground mb-6 glass-card p-4 rounded-lg">{game.description}</p>
          )}

          {/* Items */}
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold">Available Items</h2>
                <span className="text-sm text-muted-foreground">({game.items?.length || 0})</span>
              </div>
              <CurrencyToggle compact />
            </div>

            {game.items && game.items.length > 0 ? (
              <div className="space-y-3 animate-in fade-in duration-500">
                {game.items.map((item) => (
                  <ItemCard key={item.id} {...item} game_id={game.id} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 glass-card rounded-lg">
                <p className="text-muted-foreground">No items available yet</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}

