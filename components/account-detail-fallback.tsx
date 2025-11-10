"use client"

import { useParams, useRouter } from "next/navigation"
import { BottomNav } from "@/components/bottom-nav"
import { GameLoading } from "@/components/game-loading"
import { AccountDetailClient } from "@/components/account-detail-client"
import { useAccount } from "@/lib/hooks/useAccounts"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export function AccountDetailFallback() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { account, loading, error } = useAccount(id)

  if (loading) {
    return (
      <>
        <main className="min-h-screen pb-20">
          <GameLoading size={150} message="Loading account..." />
        </main>
        <BottomNav />
      </>
    )
  }

  if (error || !account) {
    return (
      <>
        <main className="min-h-screen pb-20">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="text-center py-12 glass-card rounded-lg">
              <p className="text-muted-foreground">Account not found</p>
              <Button onClick={() => router.back()} className="mt-4">
                <ChevronLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
          </div>
        </main>
        <BottomNav />
      </>
    )
  }

  return (
    <>
      <AccountDetailClient account={account} />
      <BottomNav />
    </>
  )
}

