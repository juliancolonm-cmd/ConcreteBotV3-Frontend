import { Navigate, Outlet } from "react-router-dom"
import { HardHat, Loader2 } from "lucide-react"
import { motion } from "framer-motion"
import { useAuth } from "@/hooks/useAuth"
import { Skeleton } from "@/components/ui/skeleton"

function AuthLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-md flex-col items-center rounded-2xl border border-border bg-card p-10 shadow-xl"
      >
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <HardHat className="h-8 w-8" strokeWidth={1.5} />
        </div>
        <Loader2 className="mb-6 h-8 w-8 animate-spin text-primary" />
        <div className="w-full space-y-3">
          <Skeleton className="h-4 w-[75%]" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[83%]" />
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Securing your workspace…
        </p>
      </motion.div>
    </div>
  )
}

export function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <AuthLoading />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
