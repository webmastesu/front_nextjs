"use client"

import { SWRConfig } from "swr"
import { CurrencyProvider } from "@/hooks/use-currency"
import { Toaster } from "@/components/ui/toaster"
import { FloatingContactButton } from "@/components/floating-contact-button"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyProvider>
      <SWRConfig
        value={{
          revalidateOnFocus: false,
          revalidateOnReconnect: true,
          dedupingInterval: 60000, // 60 seconds
          refreshInterval: 0,
          keepPreviousData: true,
        }}
      >
        {children}
        <Toaster />
        <FloatingContactButton />
      </SWRConfig>
    </CurrencyProvider>
  )
}

