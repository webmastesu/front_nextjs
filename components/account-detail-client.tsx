"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { ContactModal } from "@/components/contact-modal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Star, ChevronLeft, X } from "lucide-react"
import { useCurrency } from "@/hooks/use-currency"
import { CurrencyToggle } from "@/components/currency-toggle"
import { Account } from "@/lib/api"

interface AccountDetailClientProps {
  account: Account
}

export function AccountDetailClient({ account }: AccountDetailClientProps) {
  const router = useRouter()
  const { formatPrice } = useCurrency()
  const [showContact, setShowContact] = useState(false)
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0)
  const [showGalleryModal, setShowGalleryModal] = useState(false)

  const handleBuyClick = () => {
    setShowContact(true)
  }

  const isVideo = (url: string) => {
    return url.match(/\.(mp4|webm|ogg|mov)$/i) || url.includes("youtube.com") || url.includes("youtu.be")
  }

  const getVideoEmbedUrl = (url: string) => {
    if (url.includes("youtube.com/watch?v=")) {
      const videoId = url.split("v=")[1]?.split("&")[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
    return url
  }

  const allMedia = [...(account.gallery || [])]
  if (account.video_url) {
    allMedia.push(account.video_url)
  }

  const priceInfo = formatPrice(
    {
      MMK: account.price_mmk ?? account.prices?.["MMK"] ?? account.price,
      THB: account.price_thb ?? account.prices?.["THB"],
    },
    account.price,
  )

  return (
    <>
      <main className="min-h-screen pb-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Back & Currency */}
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="ghost" onClick={() => router.back()} className="w-fit">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <CurrencyToggle compact className="self-start sm:self-auto" />
          </div>

          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Gallery Section */}
            {allMedia.length > 0 && (
              <Card className="overflow-hidden glass-card">
                <CardContent className="p-0">
                  {/* Main Media Display */}
                  <div
                    className="relative w-full aspect-video bg-muted cursor-pointer"
                    onClick={() => setShowGalleryModal(true)}
                  >
                    {isVideo(allMedia[selectedMediaIndex]) ? (
                      <div className="w-full h-full">
                        {allMedia[selectedMediaIndex].includes("youtube.com") ||
                        allMedia[selectedMediaIndex].includes("youtu.be") ? (
                          <iframe
                            src={getVideoEmbedUrl(allMedia[selectedMediaIndex])}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video src={allMedia[selectedMediaIndex]} controls className="w-full h-full object-contain" />
                        )}
                      </div>
                    ) : (
                      <Image
                        src={allMedia[selectedMediaIndex] || "/placeholder.svg"}
                        alt={`${account.title} - Image ${selectedMediaIndex + 1}`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                      />
                    )}
                  </div>

                  {/* Thumbnail Gallery */}
                  {allMedia.length > 1 && (
                    <div className="p-4 flex gap-2 overflow-x-auto">
                      {allMedia.map((media, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedMediaIndex(index)}
                          className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                            selectedMediaIndex === index ? "border-primary scale-105" : "border-transparent opacity-60"
                          }`}
                        >
                          {isVideo(media) ? (
                            <div className="w-full h-full bg-muted flex items-center justify-center">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                <div className="w-0 h-0 border-l-8 border-l-primary border-y-4 border-y-transparent ml-1" />
                              </div>
                            </div>
                          ) : (
                            <Image
                              src={media || "/placeholder.svg"}
                              alt={`Thumbnail ${index + 1}`}
                              fill
                              className="object-cover"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Account Info */}
            <Card className="glass-card">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{account.title}</h1>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{account.game?.name || "Unknown"}</Badge>
                      <Badge className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Premium
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">{priceInfo.text}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground whitespace-pre-line">{account.description}</p>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 h-12 text-lg" onClick={handleBuyClick}>
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Buy Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Fullscreen Gallery Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={() => setShowGalleryModal(false)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full glass hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="w-full h-full flex items-center justify-center p-4">
            {isVideo(allMedia[selectedMediaIndex]) ? (
              <div className="w-full max-w-4xl aspect-video">
                {allMedia[selectedMediaIndex].includes("youtube.com") ||
                allMedia[selectedMediaIndex].includes("youtu.be") ? (
                  <iframe
                    src={getVideoEmbedUrl(allMedia[selectedMediaIndex])}
                    className="w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video src={allMedia[selectedMediaIndex]} controls className="w-full h-full rounded-lg" />
                )}
              </div>
            ) : (
              <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
                <Image
                  src={allMedia[selectedMediaIndex] || "/placeholder.svg"}
                  alt={`${account.title} - Image ${selectedMediaIndex + 1}`}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            )}
          </div>

          {/* Navigation */}
          {allMedia.length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {allMedia.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedMediaIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedMediaIndex === index ? "bg-primary w-8" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <ContactModal open={showContact} onOpenChange={setShowContact} itemName={account.title} itemPrice={priceInfo.text} />
    </>
  )
}

