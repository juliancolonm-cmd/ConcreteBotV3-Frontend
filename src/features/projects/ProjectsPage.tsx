import { motion } from "framer-motion"
import { Calendar, Kanban, List } from "lucide-react"
import { PageTransition } from "@/components/motion/PageTransition"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const kanbanColumns = [
  {
    title: "Estimating",
    items: ["Airport taxiway extension", "Parking structure Level 3"],
  },
  { title: "Scheduled", items: ["Warehouse slab — Bay 4"] },
  { title: "Pour week", items: ["Bridge deck overlay"] },
  { title: "Closeout", items: ["School addition punch"] },
]

const timeline = [
  { phase: "Mobilization", status: "done" },
  { phase: "Rebar / embeds", status: "done" },
  { phase: "Pour window", status: "current" },
  { phase: "Cure & QC", status: "upcoming" },
]

export function ProjectsPage() {
  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Projects
        </h1>
        <p className="mt-1 text-muted-foreground">
          Track jobs from bid to lessons learned — built for supers and PMs.
        </p>
      </div>

      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3 bg-muted/80">
          <TabsTrigger value="list" className="gap-1.5 text-xs sm:text-sm">
            <List className="h-3.5 w-3.5" />
            List
          </TabsTrigger>
          <TabsTrigger value="kanban" className="gap-1.5 text-xs sm:text-sm">
            <Kanban className="h-3.5 w-3.5" />
            Kanban
          </TabsTrigger>
          <TabsTrigger value="timeline" className="gap-1.5 text-xs sm:text-sm">
            <Calendar className="h-3.5 w-3.5" />
            Timeline
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {[
              "Riverfront podium pour",
              "Cold-weather slab — Phase 2",
              "DOT barrier retrofit",
              "Industrial tilt-up — Building C",
            ].map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <Card className="card-glow border-border transition-colors">
                  <CardHeader className="flex flex-row items-center justify-between py-4">
                    <CardTitle className="text-base font-semibold">
                      {name}
                    </CardTitle>
                    <Badge variant="secondary">In progress</Badge>
                  </CardHeader>
                  <CardContent className="pb-4 pt-0 text-sm text-muted-foreground">
                    Documents · Crew assignments · Outcome questionnaire (soon)
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        <TabsContent value="kanban" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {kanbanColumns.map((col, ci) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * ci }}
              >
                <Card className="card-glow h-full border-border bg-card/60">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold">
                      {col.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {col.items.map((job) => (
                      <motion.div
                        key={job}
                        whileHover={{ scale: 1.01 }}
                        className="cursor-default rounded-lg border border-border bg-background/60 px-3 py-2 text-sm"
                      >
                        {job}
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="mt-6">
          <Card className="card-glow border-border">
            <CardHeader>
              <CardTitle className="text-base">Example job timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="relative ms-2 border-s border-border ps-6">
                {timeline.map((step, i) => (
                  <motion.li
                    key={step.phase}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i }}
                    className="mb-8 last:mb-0"
                  >
                    <span
                      className={
                        step.status === "current"
                          ? "absolute -start-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-primary bg-primary shadow-[0_0_12px_hsl(22_100%_50%/0.5)]"
                          : step.status === "done"
                            ? "absolute -start-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-primary/60 bg-primary/30"
                            : "absolute -start-[9px] mt-1.5 h-4 w-4 rounded-full border-2 border-border bg-muted"
                      }
                    />
                    <p className="font-medium">{step.phase}</p>
                    <p className="text-sm text-muted-foreground">
                      {step.status === "current"
                        ? "Active window — field crews notified"
                        : step.status === "done"
                          ? "Completed"
                          : "Scheduled"}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageTransition>
  )
}
