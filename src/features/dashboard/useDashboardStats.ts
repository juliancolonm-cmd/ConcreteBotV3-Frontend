import { useQuery } from "@tanstack/react-query"
import { useAuth } from "@/hooks/useAuth"
import { queryKeys } from "@/lib/query-keys"
import { fetchDashboardStats } from "./api"

export function useDashboardStats() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.stats,
    queryFn: fetchDashboardStats,
    enabled: Boolean(user),
  })
}
