"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

interface GameCardProps {
  id: number
  name: string
  slug: string
  category: string
  image_url: string
  itemCount?: number
}

export function GameCard({ name, slug, category, image_url, itemCount }: GameCardProps) {
  return (
    <Link href={`/shop/${slug}`}>
      <Card className="group overflow-hidden glass-card hover:scale-[1.02] transition-all duration-300 hover:sci-fi-glow sci-fi-border h-full rounded-2xl border border-primary/10">
        <CardContent className="p-5 flex flex-col items-center text-center gap-4">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40 bg-muted/60 shadow-inner">
            <Image
              src={image_url || "/placeholder.svg"}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="80px"
              unoptimized={image_url?.startsWith("http")}
            />
          </div>

          <div className="space-y-2 w-full">
            <h3 className="font-bold text-base text-balance leading-tight group-hover:text-primary transition-colors min-h-[2.5rem]">
              {name}
            </h3>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>{category}</span>
              {(itemCount ?? 0) > 0 && (
                <Badge className="glass bg-primary/90 text-primary-foreground border-primary/40 text-[11px] px-2 py-0.5 inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {itemCount}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
