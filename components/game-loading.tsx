"use client"

import { Gamepad2 } from "lucide-react"

interface GameLoadingProps {
  size?: number
  message?: string
  fullScreen?: boolean
}

export function GameLoading({ size = 200, message, fullScreen = false }: GameLoadingProps) {
  const containerClass = fullScreen
    ? "fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
    : "flex flex-col items-center justify-center min-h-[400px] gap-4"

  return (
    <>
      <div className={containerClass}>
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative" style={{ width: size, height: size }}>
            {/* CSS-based game controller animation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Gamepad2
                className="text-primary"
                style={{
                  width: size * 0.6,
                  height: size * 0.6,
                }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="rounded-full border-4 border-primary/20 border-t-primary"
                style={{
                  width: size,
                  height: size,
                  animation: "spin 1s linear infinite",
                }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Gamepad2
                className="text-primary/60"
                style={{
                  width: size * 0.6,
                  height: size * 0.6,
                  animation: "gameControllerPulse 1.5s ease-in-out infinite",
                }}
              />
            </div>
          </div>
          {message && (
            <p className="text-muted-foreground text-sm font-medium animate-pulse">{message}</p>
          )}
        </div>
      </div>
      <style jsx global>{`
        @keyframes gameControllerPulse {
          0%,
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.2) rotate(10deg);
            opacity: 1;
          }
        }
      `}</style>
    </>
  )
}

// Full page loading overlay
export function GameLoadingOverlay({ message = "Loading..." }: { message?: string }) {
  return <GameLoading size={150} message={message} fullScreen={true} />
}

