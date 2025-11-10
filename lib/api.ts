// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://admin.pubgshop.games/api"

// API Response Types
export interface ApiResponse<T> {
  data: T
  links?: any
  meta?: any
}

export interface Game {
  id: number
  name: string
  slug: string
  category: string
  image_url: string
  banner_url?: string
  description?: string
  items?: Item[]
  accounts?: Account[]
  created_at?: string
  updated_at?: string
}

export type PriceRecord = {
  MMK?: number
  THB?: number
  [key: string]: number | undefined
}

export interface Item {
  id: number
  game_id: number
  name: string
  price: number
  currency: string
  price_mmk?: number
  price_thb?: number
  prices?: PriceRecord
  image_url?: string
  type: string
  note?: string
  game?: {
    id: number
    name: string
    slug: string
  }
  created_at?: string
  updated_at?: string
}

export interface Account {
  id: number
  game_id: number
  title: string
  price: number
  currency: string
  price_mmk?: number
  price_thb?: number
  prices?: PriceRecord
  description: string
  type: string
  gallery?: string[]
  video_url?: string
  game?: {
    id: number
    name: string
    slug: string
  }
  created_at?: string
  updated_at?: string
}

// API Functions
export async function fetchGames(): Promise<ApiResponse<Game[]>> {
  const url = `${API_BASE_URL}/games?t=${Date.now()}`
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch games")
  }
  return response.json()
}

export async function fetchGameBySlug(slug: string): Promise<ApiResponse<Game>> {
  const url = `${API_BASE_URL}/games/${slug}?t=${Date.now()}`
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch game")
  }
  return response.json()
}

export async function fetchGameItems(slug: string): Promise<ApiResponse<Item[]>> {
  const url = `${API_BASE_URL}/games/${slug}/items?t=${Date.now()}`
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch game items")
  }
  return response.json()
}

export async function fetchAccounts(): Promise<ApiResponse<Account[]>> {
  const url = `${API_BASE_URL}/accounts?t=${Date.now()}`
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch accounts")
  }
  return response.json()
}

export async function fetchAccountById(id: string): Promise<ApiResponse<Account>> {
  const url = `${API_BASE_URL}/accounts/${id}?t=${Date.now()}`
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch account")
  }
  return response.json()
}

export interface OrderRequest {
  item_id: number
  game_id: string
  price: number
  payment_proof: File
}

export interface OrderResponse {
  message: string
  data?: {
    id: number
    item_id: number
    game_id: string
    price: number
    status: string
    created_at: string
  }
}

export async function submitOrder(orderData: OrderRequest): Promise<OrderResponse> {
  const formData = new FormData()
  formData.append("item_id", orderData.item_id.toString())
  formData.append("game_id", orderData.game_id)
  formData.append("price", orderData.price.toString())
  formData.append("payment_proof", orderData.payment_proof)

  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || "Failed to submit order")
  }

  return response.json()
}

