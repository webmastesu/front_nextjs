"use client"

import useSWR from "swr"
import { Account, ApiResponse, API_BASE_URL } from "@/lib/api"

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

// Hook for fetching all accounts
export function useAccounts() {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Account[]>>(
    `${API_BASE_URL}/accounts`,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      revalidateOnMount: true,
      dedupingInterval: 0,
      refreshInterval: 0,
      keepPreviousData: true,
    }
  )

  return {
    accounts: data?.data || [],
    loading: isLoading,
    error,
    mutate,
  }
}

// Hook for fetching a single account by ID
export function useAccount(id: string | null) {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Account>>(
    id ? `${API_BASE_URL}/accounts/${id}` : null,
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
    account: data?.data || null,
    loading: isLoading,
    error,
    mutate,
  }
}

