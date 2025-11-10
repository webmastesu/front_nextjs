"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { OrderForm } from "./order-form"
import { useCurrency } from "@/hooks/use-currency"
import { PriceRecord } from "@/lib/api"

interface ItemCardProps {
  id: number
  name: string
  price: number
  currency: string
  price_mmk?: number
  price_thb?: number
  prices?: PriceRecord
  image_url?: string
  note?: string
  type: string
  game_id: number
}

export function ItemCard({
  id,
  name,
  price,
  currency,
  price_mmk,
  price_thb,
  prices,
  image_url,
  note,
  game_id,
}: ItemCardProps) {
  const [showOrderForm, setShowOrderForm] = useState(false)
  const { formatPrice } = useCurrency()

  const priceMap = {
    MMK: price_mmk ?? prices?.["MMK"] ?? (currency === "MMK" ? price : undefined),
    THB: price_thb ?? prices?.["THB"] ?? (currency === "THB" ? price : undefined),
  }

  const displayPrice = formatPrice(priceMap, price)
  // Get the actual price value based on current currency selection
  const { getPriceValue } = useCurrency()
  const priceValue = getPriceValue(priceMap, price)
  const finalPrice = priceValue.value

  return (
    <>
      <div className="glass-card rounded-lg p-3 hover:sci-fi-glow transition-all duration-300 group">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Icon and Name */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden sci-fi-border">
              <Image src={image_url || "/placeholder.svg"} alt={name} fill className="object-cover" sizes="48px" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-foreground line-clamp-1">{name}</h3>
              {note && <p className="text-xs text-muted-foreground line-clamp-1">{note}</p>}
            </div>
          </div>

          {/* Right: Price and Buy Button */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-base font-bold text-destructive whitespace-nowrap">
              {displayPrice.text}
            </span>
            <Button
              size="icon"
              className="h-9 w-9 bg-primary hover:bg-primary/90 sci-fi-glow transition-all duration-200"
              onClick={() => setShowOrderForm(true)}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <OrderForm
        open={showOrderForm}
        onOpenChange={setShowOrderForm}
        itemId={id}
        itemName={name}
        itemPrice={finalPrice}
        itemPriceMMK={price_mmk ?? prices?.["MMK"] ?? (currency === "MMK" ? price : undefined)}
        itemPriceTHB={price_thb ?? prices?.["THB"] ?? (currency === "THB" ? price : undefined)}
        gameId={game_id}
      />
    </>
  )
}
