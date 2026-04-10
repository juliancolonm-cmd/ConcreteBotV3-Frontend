import { motion } from "framer-motion"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { PageTransition } from "@/components/motion/PageTransition"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const winData = [
  { month: "Jan", winRate: 54, bids: 8 },
  { month: "Feb", winRate: 58, bids: 10 },
  { month: "Mar", winRate: 61, bids: 12 },
  { month: "Apr", winRate: 64, bids: 9 },
  { month: "May", winRate: 67, bids: 11 },
  { month: "Jun", winRate: 62, bids: 14 },
]

const serviceMix = [
  { name: "Flatwork", value: 42 },
  { name: "Structural", value: 28 },
  { name: "DOT / infra", value: 18 },
  { name: "Repair", value: 12 },
]

export function AnalyticsPage() {
  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Analytics
        </h1>
        <p className="mt-1 text-muted-foreground">
          Bid win/loss trends, service mix, and add-on performance — mock data
          until your Nest API feeds real numbers.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="card-glow border-border lg:col-span-2">
          <CardHeader>
            <CardTitle>Win rate trajectory</CardTitle>
            <CardDescription>
              Rolling win % vs bid volume (quarter view)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={winData}>
                  <defs>
                    <linearGradient id="fillWin" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(22, 100%, 50%)"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(22, 100%, 50%)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 18%)" />
                  <XAxis dataKey="month" stroke="hsl(0 0% 45%)" fontSize={12} />
                  <YAxis stroke="hsl(0 0% 45%)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0 0% 10%)",
                      border: "1px solid hsl(0 0% 18%)",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="winRate"
                    stroke="hsl(22, 100%, 50%)"
                    fill="url(#fillWin)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="card-glow h-full border-border border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-base">AI insight</CardTitle>
              <CardDescription>Suggested narrative</CardDescription>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              Win rate improved as flatwork bids included early cure plans
              referenced in your knowledge base. Consider templating that
              section for DOT bids under $2M.
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Card className="card-glow border-border">
        <CardHeader>
          <CardTitle>Successful services</CardTitle>
          <CardDescription>Share of awarded work by line</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceMix}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 18%)" />
                <XAxis dataKey="name" stroke="hsl(0 0% 45%)" fontSize={12} />
                <YAxis stroke="hsl(0 0% 45%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0 0% 10%)",
                    border: "1px solid hsl(0 0% 18%)",
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="hsl(22, 100%, 50%)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </PageTransition>
  )
}
