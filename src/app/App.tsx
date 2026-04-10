import { Navigate, Route, Routes } from "react-router-dom"
import { AppLayout } from "@/components/layout/AppLayout"
import { ProtectedRoute } from "@/app/ProtectedRoute"
import { LandingPage } from "@/features/marketing/LandingPage"
import { LoginPage } from "@/features/auth/LoginPage"
import { DashboardPage } from "@/features/dashboard/DashboardPage"
import { ProjectsPage } from "@/features/projects/ProjectsPage"
import { ChatPage } from "@/features/chat/ChatPage"
import { KnowledgePage } from "@/features/knowledge/KnowledgePage"
import { AnalyticsPage } from "@/features/analytics/AnalyticsPage"
import { ContractorsPage } from "@/features/contractors/ContractorsPage"
import { SettingsPage } from "@/features/settings/SettingsPage"

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="knowledge" element={<KnowledgePage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="contractors" element={<ContractorsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
