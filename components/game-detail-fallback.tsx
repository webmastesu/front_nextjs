"use client"

import { useParams, useRouter } from "next/navigation"
import { BottomNav } from "@/components/bottom-nav"
import { GameLoading } from "@/components/game-loading"
import { GameDetailClient } from "@/components/game-detail-client"
import { useGame } from "@/lib/hooks/useGames"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export function GameDetailFallback() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const { game, loading, error } = useGame(slug)

  if (loading) {
    return (
      <>
        <main className="min-h-screen pb-20">
          <GameLoading size={150} message="Loading game..." />
        </main>
        <BottomNav />
      </>
    )
  }

  if (error || !game) {
    return (
      <>
        <main className="min-h-screen pb-20 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold">Game not found</h1>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </main>
        <BottomNav />
      </>
    )
  }

  return (
    <>
      <GameDetailClient game={game} />
      <BottomNav />
    </>
  )
}

