import { motion } from "framer-motion"
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  TrendingUp,
} from "lucide-react"
import { Link } from "react-router-dom"
import { PageTransition } from "@/components/motion/PageTransition"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useDashboardStats } from "./useDashboardStats"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

const recentPlaceholders = [
  "Riverfront podium pour",
  "Cold-weather slab — Phase 2",
  "DOT barrier retrofit",
]

export function DashboardPage() {
  const { data, isLoading, isFetching } = useDashboardStats()

  return (
    <PageTransition className="space-y-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-muted-foreground">
            Crew-ready overview of jobs, knowledge, and win rate.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/projects">View projects</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/chat">Open ConcreteBot</Link>
          </Button>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <motion.div variants={item}>
          <Card className="card-glow border-border">
            <CardHeader className="pb-2">
              <CardDescription>Active projects</CardDescription>
              <CardTitle className="text-3xl tabular-nums">
                {isLoading ? (
                  <Skeleton className="h-9 w-16" />
                ) : (
                  data?.activeProjects ?? "—"
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Jobs in flight across your tenant
              </p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={item}>
          <Card className="card-glow border-border">
            <CardHeader className="pb-2">
              <CardDescription>Knowledge entries</CardDescription>
              <CardTitle className="text-3xl tabular-nums">
                {isLoading ? (
                  <Skeleton className="h-9 w-20" />
                ) : (
                  data?.knowledgeEntries ?? "—"
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-xs text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              Indexed for RAG + search
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={item}>
          <Card className="card-glow border-border">
            <CardHeader className="pb-2">
              <CardDescription>Win rate</CardDescription>
              <CardTitle className="text-3xl tabular-nums">
                {isLoading ? (
                  <Skeleton className="h-9 w-14" />
                ) : (
                  <>
                    {data?.winRatePercent ?? "—"}
                    <span className="text-lg font-normal text-muted-foreground">
                      %
                    </span>
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2 text-xs text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-primary" />
              Bid outcomes (mock until API lands)
            </CardContent>
          </Card>
        </motion.div>
        <motion.div variants={item}>
          <Card className="card-glow border-border">
            <CardHeader className="pb-2">
              <CardDescription>Bids (quarter)</CardDescription>
              <CardTitle className="text-3xl tabular-nums">
                {isLoading ? (
                  <Skeleton className="h-9 w-12" />
                ) : (
                  data?.bidsThisQuarter ?? "—"
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {isFetching && !isLoading ? "Refreshing…" : "Last sync: live"}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="card-glow border-border lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent projects</CardTitle>
              <CardDescription>
                Latest activity from the field
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/projects" className="gap-1">
                All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {isLoading
              ? [1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-12 flex-1 rounded-lg" />
                  </div>
                ))
              : recentPlaceholders.map((name, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center justify-between rounded-lg border border-border bg-card/50 px-4 py-3 transition-colors hover:border-primary/25"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <ClipboardList className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{name}</p>
                        <p className="text-xs text-muted-foreground">
                          Stage · Pour scheduled
                        </p>
                      </div>
                    </div>
                    <BadgePill />
                  </motion.div>
                ))}
          </CardContent>
        </Card>

        <Card className="card-glow border-border">
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Common crew workflows</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="secondary" className="justify-start" asChild>
              <Link to="/chat">Diagnose a pour issue</Link>
            </Button>
            <Button variant="secondary" className="justify-start" asChild>
              <Link to="/knowledge">Search lessons learned</Link>
            </Button>
            <Button variant="outline" className="justify-start" asChild>
              <Link to="/analytics">Review bid performance</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  )
}

function BadgePill() {
  return (
    <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
      Active
    </span>
  )
}
