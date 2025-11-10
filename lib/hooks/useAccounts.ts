"use client"

import useSWR from "swr"
import { Account, ApiResponse, API_BASE_URL } from "@/lib/api"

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

// Hook for fetching all accounts
export function useAccounts() {
  const { data, error, isLoading, mutate } = useSWR<ApiResponse<Account[]>>(
    `${API_BASE_URL}/accounts`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 60000,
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
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 60000,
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

