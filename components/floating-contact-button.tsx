"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { ContactModal } from "@/components/contact-modal"
import { cn } from "@/lib/utils"

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-24 right-4 z-50 h-14 w-14 rounded-full shadow-lg",
          "bg-primary hover:bg-primary/90 text-primary-foreground",
          "animate-in fade-in zoom-in duration-300",
          "hover:scale-110 transition-transform"
        )}
        size="icon"
        aria-label="Contact us"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      <ContactModal open={isOpen} onOpenChange={setIsOpen} />
    </>
  )
}

