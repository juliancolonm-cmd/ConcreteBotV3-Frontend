import { getJson } from "@/lib/api-client"

export interface DashboardStats {
  activeProjects: number
  knowledgeEntries: number
  winRatePercent: number
  bidsThisQuarter: number
}

const MOCK_STATS: DashboardStats = {
  activeProjects: 12,
  knowledgeEntries: 184,
  winRatePercent: 62,
  bidsThisQuarter: 28,
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  const base = import.meta.env.VITE_API_BASE_URL?.trim()
  if (base) {
    try {
      const [projects, knowledge, bids] = await Promise.all([
        getJson<Array<unknown>>("/projects"),
        getJson<Array<unknown>>("/knowledge"),
        getJson<{ totalBids: number; wonBids: number }>("/analytics/bids/summary"),
      ])

      const totalBids = bids?.totalBids ?? 0
      const wonBids = bids?.wonBids ?? 0
      const winRatePercent =
        totalBids > 0 ? Math.round((wonBids / totalBids) * 100) : 0

      return {
        activeProjects: projects.length,
        knowledgeEntries: knowledge.length,
        winRatePercent,
        bidsThisQuarter: totalBids,
      }
    } catch {
      // Backend may not exist yet — fall back to mock for premium UI dev.
    }
  }
  await new Promise((r) => setTimeout(r, 550))
  return MOCK_STATS
}
