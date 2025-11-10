"use client"

import Image from "next/image"
import Link from "next/link"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GameLoading } from "@/components/game-loading"
import { Star, Eye } from "lucide-react"
import { useAccounts } from "@/lib/hooks/useAccounts"
import { useCurrency } from "@/hooks/use-currency"
import { CurrencyToggle } from "@/components/currency-toggle"

export default function AccountsPage() {
  const { accounts, loading } = useAccounts()
  const { formatPrice } = useCurrency()

  return (
    <>
      <main className="min-h-screen pb-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 sm:mb-1">Premium Accounts</h1>
              <p className="text-muted-foreground">High-quality verified game accounts</p>
            </div>
            <CurrencyToggle compact className="self-start sm:self-auto" />
          </div>

          {loading ? (
            <GameLoading size={150} message="Loading accounts..." />
          ) : accounts.length > 0 ? (
            <div className="space-y-4 animate-in fade-in duration-500">
              {accounts.map((account) => (
                <Link key={account.id} href={`/accounts/${account.id}`}>
                  <Card className="overflow-hidden glass-card hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.01]">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row gap-4 p-4">
                        {/* Gallery */}
                        {account.gallery && account.gallery.length > 0 && (
                          <div className="relative w-full sm:w-48 h-48 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={account.gallery[0] || "/placeholder.svg"}
                              alt={account.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, 192px"
                            />
                            {(account.gallery.length > 1 || account.video_url) && (
                              <Badge className="absolute bottom-2 right-2 glass">
                                +{account.gallery.length + (account.video_url ? 1 : 0) - 1} more
                              </Badge>
                            )}
                            {account.video_url && (
                              <div className="absolute top-2 left-2">
                                <Badge variant="secondary" className="glass">
                                  Video
                                </Badge>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Info */}
                        <div className="flex-1 space-y-3">
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="font-bold text-lg">{account.title}</h3>
                              <Badge variant="secondary" className="flex-shrink-0">
                                <Star className="h-3 w-3 mr-1 fill-current" />
                                Premium
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{account.game.name}</p>
                            <p className="text-sm text-muted-foreground line-clamp-2">{account.description}</p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-border">
                            <div>
                              <div className="text-2xl font-bold text-primary">
                                {
                                  formatPrice(
                                    {
                                      MMK: account.price_mmk ?? account.prices?.["MMK"] ?? account.price,
                                      THB: account.price_thb ?? account.prices?.["THB"],
                                    },
                                    account.price,
                                  ).text
                                }
                              </div>
                            </div>
                            <Button className="bg-primary hover:bg-primary/90">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 glass-card rounded-lg">
              <p className="text-muted-foreground">No accounts available yet</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  )
}
