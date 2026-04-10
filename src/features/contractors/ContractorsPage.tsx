import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { PageTransition } from "@/components/motion/PageTransition"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const contractors = [
  {
    name: "Northline Rebar LLC",
    role: "Rebar / PT",
    rating: 4.8,
    note: "Excellent on fast-track decks; strong safety culture.",
  },
  {
    name: "Summit Pumping",
    role: "Concrete pumping",
    rating: 4.6,
    note: "Reliable for long-line pours; early on site.",
  },
  {
    name: "Harbor Supply Co.",
    role: "Ready-mix partner",
    rating: 4.7,
    note: "Consistent slump; good QC docs on admix batches.",
  },
]

export function ContractorsPage() {
  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Preferred contractors
          </h1>
          <p className="mt-1 text-muted-foreground">
            Trusted subs and suppliers your team rates — performance notes stay
            with the company tenant.
          </p>
        </div>
        <Button variant="outline" disabled>
          Add contractor (soon)
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {contractors.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i }}
            whileHover={{ y: -2 }}
          >
            <Card className="card-glow h-full border-border">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">{c.name}</CardTitle>
                    <CardDescription>{c.role}</CardDescription>
                  </div>
                  <Badge variant="secondary" className="gap-1 tabular-nums">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {c.rating}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.note}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  )
}
