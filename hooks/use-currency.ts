"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"

export type Currency = "MMK" | "THB"

export type PriceMap = Partial<Record<Currency, number | null | undefined>>

interface PriceValue {
  value: number
  currency: Currency
}

interface FormatPriceResult extends PriceValue {
  text: string
}

interface CurrencyContextValue {
  currency: Currency
  setCurrency: (currency: Currency) => void
  formatPrice: (prices?: PriceMap, fallback?: number) => FormatPriceResult
  getPriceValue: (prices?: PriceMap, fallback?: number) => PriceValue
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined)

const STORAGE_KEY = "preferredCurrency"

const isValidNumber = (value: unknown): value is number => typeof value === "number" && !Number.isNaN(value)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("MMK")

  useEffect(() => {
    if (typeof window === "undefined") return

    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "MMK" || stored === "THB") {
      setCurrencyState(stored)
    }
  }, [])

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }, [])

  const getPriceValue = useCallback(
    (prices?: PriceMap, fallback?: number): PriceValue => {
      const primaryValue = prices?.[currency]
      if (isValidNumber(primaryValue)) {
        return { value: primaryValue, currency }
      }

      const alternateCurrency: Currency = currency === "MMK" ? "THB" : "MMK"
      const alternateValue = prices?.[alternateCurrency]
      if (isValidNumber(alternateValue)) {
        return { value: alternateValue, currency: alternateCurrency }
      }

      if (isValidNumber(fallback)) {
        return { value: fallback, currency }
      }

      return { value: 0, currency }
    },
    [currency],
  )

  const formatPrice = useCallback(
    (prices?: PriceMap, fallback?: number): FormatPriceResult => {
      const { value, currency: resolvedCurrency } = getPriceValue(prices, fallback)
      const formatted = value.toLocaleString(undefined, { maximumFractionDigits: 2 })
      return {
        value,
        currency: resolvedCurrency,
        text: `${formatted} ${resolvedCurrency}`,
      }
    },
    [getPriceValue],
  )

  const contextValue = useMemo<CurrencyContextValue>(
    () => ({ currency, setCurrency, formatPrice, getPriceValue }),
    [currency, setCurrency, formatPrice, getPriceValue],
  )

  return <CurrencyContext.Provider value={contextValue}>{children}</CurrencyContext.Provider>
}

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider")
  }

  return context
}


