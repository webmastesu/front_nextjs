"use client"

import { useEffect, useState } from "react"
import { Gamepad2, Sparkles } from "lucide-react"

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary via-accent to-primary animate-in fade-in">
      <div className="flex flex-col items-center gap-4 animate-in zoom-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 animate-ping">
            <Gamepad2 className="h-20 w-20 text-primary-foreground/50" />
          </div>
          <Gamepad2 className="h-20 w-20 text-primary-foreground relative z-10" />
        </div>
        <h1 className="text-4xl font-bold text-primary-foreground flex items-center gap-2">
          GameStore
          <Sparkles className="h-6 w-6 animate-pulse" />
        </h1>
        <div className="flex gap-2 mt-4">
          <div className="h-2 w-2 rounded-full bg-primary-foreground animate-bounce [animation-delay:0ms]" />
          <div className="h-2 w-2 rounded-full bg-primary-foreground animate-bounce [animation-delay:150ms]" />
          <div className="h-2 w-2 rounded-full bg-primary-foreground animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  )
}
