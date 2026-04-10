import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import { HardHat } from "lucide-react"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { MAIN_NAV } from "@/components/layout/nav-config"

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0 },
}

export function AppSidebar({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "hidden h-full w-64 shrink-0 flex-col border-r border-border bg-card/30 md:flex",
        className,
      )}
    >
      <div className="flex h-16 items-center gap-2 px-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20"
        >
          <HardHat className="h-5 w-5" strokeWidth={2} />
        </motion.div>
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">
            ConcreteBot
          </p>
          <p className="text-xs text-muted-foreground">Field intelligence</p>
        </div>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3 py-4">
        <motion.nav
          variants={listVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-1"
        >
          {MAIN_NAV.map((item) => (
            <motion.div key={item.to} variants={itemVariants}>
              <NavLink
                to={item.to}
                end={item.to === "/dashboard"}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/15 text-primary shadow-[inset_0_0_0_1px_hsl(22_100%_50%/0.25)]"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110",
                        isActive && "text-primary",
                      )}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </motion.nav>
      </ScrollArea>
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
          Construction-grade AI
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground/80">
          RAG scoped to your pours, specs, and lessons learned.
        </p>
      </div>
    </aside>
  )
}
