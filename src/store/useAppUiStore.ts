import { create } from "zustand"
import { MOCK_COMPANIES } from "@/lib/companies"

interface AppUiState {
  mobileNavOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  activeCompanyId: string | null
  setActiveCompanyId: (id: string | null) => void
}

export const useAppUiStore = create<AppUiState>((set) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  activeCompanyId: MOCK_COMPANIES[0]?.id ?? null,
  setActiveCompanyId: (activeCompanyId) => set({ activeCompanyId }),
}))
