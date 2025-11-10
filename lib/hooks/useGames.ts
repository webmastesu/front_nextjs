"use client"

import useSWR from "swr"
import { fetchGames, fetchGameBySlug, Game, ApiResponse, API_BASE_URL } from "@/lib/api"

// SWR Fetcher with cache-busting
const fetcher = async (url: string) => {
  // Add timestamp to prevent browser caching
  const cacheBuster = `?t=${Date.now()}`
  const urlWithCacheBuster = url.includes('?') ? `${url}&t=${Date.now()}` : `${url}${cacheBuster}`
  
  const response = await fetch(urlWithCacheBuster, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  })
  if (!response.ok) {
    throw new Error("Failed to fetch")
  }
  return response.json()
}

// Hook for fetching all games
export function useGames() {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Game[]>>(
    `${API_BASE_URL}/games`,
    fetcher,
    {
      revalidateOnFocus: true, // Revalidate when window gets focus
      revalidateOnReconnect: true, // Revalidate on reconnect
      revalidateOnMount: true, // Always revalidate on mount
      dedupingInterval: 0, // Disable deduping to always fetch fresh data
      refreshInterval: 0, // Don't auto-refresh
      keepPreviousData: true, // Keep previous data while loading new data
    }
  )

  return {
    games: data?.data || [],
    loading: isLoading,
    error,
    mutate,
  }
}

// Hook for fetching a single game by slug
export function useGame(slug: string | null) {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Game>>(
    slug ? `${API_BASE_URL}/games/${slug}` : null,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      revalidateOnMount: true,
      dedupingInterval: 0,
      keepPreviousData: true,
    }
  )

  return {
    game: data?.data || null,
    loading: isLoading,
    error,
    mutate,
  }
}

