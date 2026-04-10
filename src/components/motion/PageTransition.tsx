import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

const transition = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1] as const,
}

export function PageTransition({
  className,
  children,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={transition}
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
