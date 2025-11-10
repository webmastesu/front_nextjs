"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MessageCircle, Send, Phone, Mail, ExternalLink } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { API_BASE_URL } from "@/lib/api"

interface Contact {
  id: number
  type: string
  name: string
  value: string
  icon: string | null
  order: number
}

interface ContactModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  itemName?: string
  itemPrice?: string
}

export function ContactModal({ open, onOpenChange, itemName, itemPrice }: ContactModalProps) {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (open) {
      fetchContacts()
    }
  }, [open])

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/contacts`)
      const data = await response.json()
      setContacts(data.data || [])
    } catch (error) {
      console.error("Error fetching contacts:", error)
    } finally {
      setLoading(false)
    }
  }

  const getContactIcon = (type: string) => {
    switch (type) {
      case "telegram":
        return <Send className="h-5 w-5" />
      case "messenger":
        return <MessageCircle className="h-5 w-5" />
      case "viber":
      case "whatsapp":
      case "phone":
        return <Phone className="h-5 w-5" />
      case "email":
        return <Mail className="h-5 w-5" />
      default:
        return <MessageCircle className="h-5 w-5" />
    }
  }

  const getContactLink = (contact: Contact) => {
    switch (contact.type) {
      case "telegram":
        return contact.value.startsWith("@") ? `https://t.me/${contact.value.slice(1)}` : contact.value
      case "whatsapp":
        return `https://wa.me/${contact.value.replace(/\D/g, "")}`
      case "email":
        return `mailto:${contact.value}`
      case "phone":
        return `tel:${contact.value}`
      default:
        return contact.value
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Contact Us</DialogTitle>
          <DialogDescription>
            {itemName && itemPrice ? (
              <span className="text-foreground font-medium">
                Interested in: {itemName} - {itemPrice}
              </span>
            ) : (
              "Choose your preferred contact method"
            )}
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Spinner className="h-8 w-8" />
          </div>
        ) : (
          <div className="space-y-3 mt-4">
            {contacts.map((contact) => (
              <Button
                key={contact.id}
                variant="outline"
                className="w-full justify-between h-auto py-4 glass hover:bg-primary/10 transition-all duration-200 hover:scale-[1.02] bg-transparent"
                asChild
              >
                <a
                  href={getContactLink(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">{getContactIcon(contact.type)}</div>
                    <div className="text-left">
                      <div className="font-semibold">{contact.name}</div>
                      <div className="text-sm text-muted-foreground">{contact.value}</div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </Button>
            ))}
          </div>
        )}

        <div className="mt-6 p-4 rounded-lg bg-muted/50 glass">
          <p className="text-sm text-center text-muted-foreground">
            💎 Instant delivery • 🔒 Secure payment • ⭐ 24/7 support
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
