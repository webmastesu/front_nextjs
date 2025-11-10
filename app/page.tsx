"use client"

import { BottomNav } from "@/components/bottom-nav"
import { GameCard } from "@/components/game-card"
import { GameLoading } from "@/components/game-loading"
import { FloatingContactButton } from "@/components/floating-contact-button"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useGames } from "@/lib/hooks/useGames"
import { ShoppingBag, Gamepad2 } from "lucide-react"

export default function HomePage() {
  const { games, loading } = useGames()

  return (
    <>
      <main className="min-h-screen pb-20">
        {/* Hero Section with UC and Account Buttons */}
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-background py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col items-center justify-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="text-center space-y-4 mb-8">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
                  Welcome to GameStore
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                  Choose what you want to explore
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
                <Button
                  asChild
                  size="lg"
                  className="h-20 text-lg glass-card hover:bg-primary/20 transition-all duration-300 hover:scale-105 flex-1"
                >
                  <Link href="/shop/pubg-mobile" className="flex items-center justify-center gap-3">
                    <Gamepad2 className="h-8 w-8" />
                    <span>UC</span>
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-20 text-lg glass-card hover:bg-primary/20 transition-all duration-300 hover:scale-105 flex-1"
                >
                  <Link href="/accounts" className="flex items-center justify-center gap-3">
                    <ShoppingBag className="h-8 w-8" />
                    <span>Account</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Top Up All Games</h2>
            <p className="text-muted-foreground">Choose the game you want to top up</p>
          </div>

          {loading ? (
            <GameLoading size={150} message="Loading games..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in duration-500">
              {games.map((game) => (
                <GameCard key={game.id} {...game} itemCount={game.items?.length || 0} />
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  )
}
