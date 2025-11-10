"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Currency, useCurrency } from "@/hooks/use-currency"
import { cn } from "@/lib/utils"

interface CurrencyToggleProps {
  className?: string
  compact?: boolean
}

const OPTIONS: { value: Currency; label: string; symbol: string }[] = [
  { value: "MMK", label: "MMK", symbol: "Ks" },
  { value: "THB", label: "THB", symbol: "฿" },
]

export function CurrencyToggle({ className, compact = false }: CurrencyToggleProps) {
  const { currency, setCurrency } = useCurrency()

  return (
    <ToggleGroup
      type="single"
      value={currency}
      onValueChange={(value) => {
        if (value === "MMK" || value === "THB") {
          setCurrency(value)
        }
      }}
      variant="outline"
      size={compact ? "sm" : "default"}
      className={cn(
        "overflow-hidden rounded-full border border-border/60 bg-background/80 backdrop-blur",
        className,
      )}
    >
      {OPTIONS.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className={cn(
            "px-4 py-2 text-xs font-semibold uppercase",
            "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
          )}
        >
          <span className="flex items-center gap-1">
            <span>{option.label}</span>
            <span className="text-[10px] font-normal text-muted-foreground data-[state=on]:text-primary-foreground/80">
              {option.symbol}
            </span>
          </span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}


