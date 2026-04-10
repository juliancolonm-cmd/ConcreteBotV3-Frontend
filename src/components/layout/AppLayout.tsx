import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"
import { AppSidebar } from "@/components/layout/AppSidebar"
import { AppTopBar } from "@/components/layout/AppTopBar"
import { MobileNav } from "@/components/layout/MobileNav"

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <MobileNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopBar />
        <motion.main
          layout
          className="flex-1 overflow-auto p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  )
}
