"use client"

import { useState, useMemo } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { GameCard } from "@/components/game-card"
import { GameLoading } from "@/components/game-loading"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { useGames } from "@/lib/hooks/useGames"
import { CurrencyToggle } from "@/components/currency-toggle"

export default function ShopPage() {
  const { games, loading } = useGames()
  const [searchQuery, setSearchQuery] = useState("")

  const filteredGames = useMemo(
    () =>
      games.filter(
        (game) =>
          game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          game.category.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [games, searchQuery],
  )

  return (
    <>
      <main className="min-h-screen pb-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold">Game Shop</h1>
            <CurrencyToggle compact className="self-start sm:self-auto" />
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search games..."
              className="pl-10 glass-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {loading ? (
            <GameLoading size={150} message="Loading games..." />
          ) : filteredGames.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 animate-in fade-in duration-500">
              {filteredGames.map((game) => (
                <GameCard key={game.id} {...game} itemCount={game.items?.length || 0} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 glass-card rounded-lg">
              <p className="text-muted-foreground">No games found</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  )
}
