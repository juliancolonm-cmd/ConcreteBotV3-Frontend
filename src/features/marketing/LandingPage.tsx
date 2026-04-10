import { Link, Navigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  HardHat,
  MessageSquare,
  Shield,
  Sparkles,
} from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 * i, duration: 0.45, ease: easeOut },
  }),
}

const pillars = [
  {
    icon: Brain,
    title: "Company-scoped AI",
    body: "ConcreteBot searches your firm’s pours, specs, and lessons learned first — then layers in deep concrete expertise so answers match how you actually build.",
  },
  {
    icon: BookOpen,
    title: "Knowledge that compounds",
    body: "Problem + solution questionnaires and project outcomes flow into structured metadata and a private retrieval index — every job makes the next one smarter.",
  },
  {
    icon: MessageSquare,
    title: "Field-ready chat",
    body: "Streaming answers for curing issues, mix tweaks, cold weather, formwork, and QC — designed for supers and PMs on-site, not just the office.",
  },
  {
    icon: BarChart3,
    title: "Bid & service intelligence",
    body: "Analytics for win rates, successful lines, and add-ons — so estimating and ops stay aligned with what wins in the real world.",
  },
]

const trust = [
  { icon: Shield, text: "Multi-tenant isolation — your data stays yours." },
  { icon: HardHat, text: "Built for concrete construction, not generic chat." },
  { icon: Sparkles, text: "Premium workflow from project to lesson learned." },
]

export function LandingPage() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-pulse rounded-full bg-primary/30" />
      </div>
    )
  }

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25">
              <HardHat className="h-5 w-5" strokeWidth={2} />
            </span>
            <span>ConcreteBot</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#product" className="transition-colors hover:text-foreground">
              Product
            </a>
            <a href="#pillars" className="transition-colors hover:text-foreground">
              Capabilities
            </a>
            <a href="#trust" className="transition-colors hover:text-foreground">
              Trust
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button size="sm" className="hidden sm:inline-flex" asChild>
              <Link to="/login">
                Open app
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section
          id="product"
          className="relative overflow-hidden border-b border-border px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(22_100%_50%/0.18),transparent)]" />
          <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              Concrete construction intelligence
            </motion.p>
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            >
              The knowledge platform for crews who pour, place, and{" "}
              <span className="text-primary">win the next job</span>.
            </motion.h1>
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl"
            >
              ConcreteBot combines your company’s historical jobs, structured
              lessons learned, and AI chat — so field teams get answers grounded
              in your standards, not generic web noise.
            </motion.p>
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Button size="lg" className="min-w-[180px]" asChild>
                <Link to="/login">
                  Sign in to workspace
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="min-w-[180px]" asChild>
                <a href="#pillars">Explore capabilities</a>
              </Button>
            </motion.div>
          </div>
        </section>

        <section
          id="pillars"
          className="border-b border-border px-4 py-20 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="mb-12 max-w-2xl"
            >
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Everything in one flow
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">
                From active projects and questionnaires to chat and analytics —
                one premium surface for your concrete operation.
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: 0.06 * i, duration: 0.45 }}
                >
                  <Card className="card-glow h-full border-border bg-card/60">
                    <CardContent className="p-6 sm:p-8">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <p.icon className="h-6 w-6" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-8 sm:p-12"
            >
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Production-grade, safety-minded
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                ConcreteBot is designed for multi-company SaaS: tenant isolation,
                secure auth, and clear guidance — always flag when site data is
                thin, and never substitute chat for engineering judgment on
                structural decisions.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {trust.map((t, i) => (
                  <motion.li
                    key={t.text}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i }}
                    className="flex gap-3 rounded-xl border border-border/80 bg-background/50 p-4"
                  >
                    <t.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm leading-snug text-muted-foreground">
                      {t.text}
                    </span>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/login">Get started</Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#product">Back to top</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <HardHat className="h-4 w-4 text-primary" />
            <span>ConcreteBot — concrete construction AI</span>
          </div>
          <Link
            to="/login"
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  )
}
