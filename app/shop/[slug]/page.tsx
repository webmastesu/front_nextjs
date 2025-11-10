import { notFound } from "next/navigation"
import { API_BASE_URL } from "@/lib/api"
import { ShopGameDetailClient } from "@/components/shop-game-detail-client"
import { BottomNav } from "@/components/bottom-nav"

// Generate static params for all game slugs
export async function generateStaticParams() {
  try {
    const response = await fetch(`${API_BASE_URL}/games?per_page=1000`, {
      cache: 'force-cache', // Use cache during build
    })
    if (!response.ok) {
      // Return fallback slug if API is not available
      console.warn('API not available during build, using fallback slug')
      return [{ slug: 'pubg-mobile' }]
    }
    const data = await response.json()
    const games = data.data || []
    
    // If no games found, return fallback
    if (games.length === 0) {
      return [{ slug: 'pubg-mobile' }]
    }
    
    return games.map((game: { slug: string }) => ({
      slug: game.slug,
    }))
  } catch (error) {
    // Return fallback slug if fetch fails (e.g., API not running during build)
    console.error('Error generating static params for shop games:', error)
    console.warn('Using fallback slug: pubg-mobile')
    return [{ slug: 'pubg-mobile' }]
  }
}

// Static export requires dynamicParams = false
export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ShopGameDetailPage({ params }: PageProps) {
  const { slug } = await params
  
  try {
    // Fetch at build time for pre-generated routes
    const response = await fetch(`${API_BASE_URL}/games/${slug}`, {
      cache: 'force-cache',
    })
    
    if (response.ok) {
      const data = await response.json()
      const game = data.data

      if (game) {
        // Pre-rendered route - return static content
    return (
      <>
            <ShopGameDetailClient game={game} />
        <BottomNav />
      </>
    )
  }
    }
  } catch (error) {
    console.error('Error fetching shop game:', error)
  }

  // Not found - return 404
  notFound()
}
