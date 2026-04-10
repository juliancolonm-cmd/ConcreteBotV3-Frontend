export interface MockCompany {
  id: string
  name: string
}

/** Placeholder until backend supplies real tenants */
export const MOCK_COMPANIES: MockCompany[] = [
  { id: "co-acme", name: "Acme Concrete Co." },
  { id: "co-north", name: "North River Paving & Pour" },
  { id: "co-summit", name: "Summit Structural" },
]
