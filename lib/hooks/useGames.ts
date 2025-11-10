"use client"

import useSWR from "swr"
import { fetchGames, fetchGameBySlug, Game, ApiResponse, API_BASE_URL } from "@/lib/api"

// SWR Fetcher
const fetcher = async (url: string) => {
  const response = await fetch(url, {
    cache: 'no-store', // For static export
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
      revalidateOnFocus: false, // Don't revalidate on window focus
      revalidateOnReconnect: true, // Revalidate on reconnect
      dedupingInterval: 60000, // Dedupe requests within 60 seconds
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
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 60000,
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

