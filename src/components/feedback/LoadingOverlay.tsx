import { motion, AnimatePresence } from "framer-motion"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoadingOverlayProps {
  visible: boolean
  label?: string
  className?: string
}

export function LoadingOverlay({
  visible,
  label = "Loading…",
  className,
}: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm",
            className,
          )}
        >
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-8 py-6 shadow-lg">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
