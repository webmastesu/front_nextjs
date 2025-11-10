"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, Wallet, Building2, Smartphone } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"

interface Payment {
  id: number
  type: string
  name: string
  account_info: string
  account_name: string
  order: number
}

export function PaymentMethods() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPayments()
  }, [])

  const fetchPayments = async () => {
    try {
      const API_BASE_URL = "https://admin.pubgshop.games/api"
      // Add cache-busting timestamp to prevent caching
      const url = `${API_BASE_URL}/payments?t=${Date.now()}`
      const response = await fetch(url, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0',
        },
      })
      const data = await response.json()
      setPayments(data.data || [])
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const getPaymentIcon = (type: string) => {
    if (type.includes("bank")) return <Building2 className="h-5 w-5" />
    if (type.includes("pay")) return <Wallet className="h-5 w-5" />
    if (type.includes("mobile")) return <Smartphone className="h-5 w-5" />
    return <CreditCard className="h-5 w-5" />
  }

  if (loading) {
    return (
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <CreditCard className="h-5 w-5" />
            </div>
            Payment Methods
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-4">
            <Spinner className="h-6 w-6" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-card hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/10 text-accent">
            <CreditCard className="h-5 w-5" />
          </div>
          Payment Methods
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">Available payment options</p>
        <div className="space-y-2">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center gap-3 p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary">{getPaymentIcon(payment.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{payment.name}</div>
                <div className="text-xs text-muted-foreground truncate">{payment.account_info}</div>
                {payment.account_name && <div className="text-xs text-muted-foreground">{payment.account_name}</div>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
