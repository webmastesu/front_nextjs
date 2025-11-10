import { notFound } from "next/navigation"
import { API_BASE_URL } from "@/lib/api"
import { AccountDetailClient } from "@/components/account-detail-client"
import { BottomNav } from "@/components/bottom-nav"

// Generate static params for all account IDs
export async function generateStaticParams() {
  try {
    const response = await fetch(`${API_BASE_URL}/accounts?per_page=1000`, {
      cache: 'force-cache', // Use cache during build
    })
    if (!response.ok) {
      // Return empty array - accounts are optional
      console.warn('API not available during build for accounts')
      return []
    }
    const data = await response.json()
    const accounts = data.data || []
    return accounts.map((account: { id: number }) => ({
      id: account.id.toString(),
    }))
  } catch (error) {
    // Return empty array if fetch fails - accounts are optional
    console.error('Error generating static params for accounts:', error)
    return []
  }
}

// Static export requires dynamicParams = false
export const dynamicParams = false

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function AccountDetailPage({ params }: PageProps) {
  const { id } = await params
  
  try {
    // Fetch at build time for pre-generated routes
    const response = await fetch(`${API_BASE_URL}/accounts/${id}`, {
      cache: 'force-cache',
    })
    
    if (response.ok) {
      const data = await response.json()
      const account = data.data

      if (account) {
        // Pre-rendered route - return static content
        return (
          <>
            <AccountDetailClient account={account} />
            <BottomNav />
          </>
        )
      }
    }
  } catch (error) {
    console.error('Error fetching account:', error)
  }

  // Not found - return 404
  notFound()
}
