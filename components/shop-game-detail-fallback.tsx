"use client"

import { useParams, useRouter } from "next/navigation"
import { BottomNav } from "@/components/bottom-nav"
import { GameLoading } from "@/components/game-loading"
import { ShopGameDetailClient } from "@/components/shop-game-detail-client"
import { useGame } from "@/lib/hooks/useGames"
import { Button } from "@/components/ui/button"
import { Package } from "lucide-react"

export function ShopGameDetailFallback() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const { game, loading, error } = useGame(slug)

  if (loading) {
    return (
      <>
        <main className="min-h-screen pb-20">
          <GameLoading size={150} message="Loading game details..." />
        </main>
        <BottomNav />
      </>
    )
  }

  if (error || !game) {
    return (
      <>
        <main className="min-h-screen pb-20 flex items-center justify-center">
          <div className="text-center">
            <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Game Not Found</h2>
            <p className="text-muted-foreground mb-4">The game you're looking for doesn't exist.</p>
            <Button onClick={() => router.push("/shop")}>Back to Shop</Button>
          </div>
        </main>
        <BottomNav />
      </>
    )
  }

  return (
    <>
      <ShopGameDetailClient game={game} />
      <BottomNav />
    </>
  )
}

