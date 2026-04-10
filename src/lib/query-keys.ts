export const queryKeys = {
  dashboard: {
    stats: ["dashboard", "stats"] as const,
  },
  projects: {
    all: ["projects"] as const,
    detail: (id: string) => ["projects", id] as const,
  },
  knowledge: {
    all: ["knowledge"] as const,
  },
  analytics: {
    bids: ["analytics", "bids"] as const,
  },
} as const
