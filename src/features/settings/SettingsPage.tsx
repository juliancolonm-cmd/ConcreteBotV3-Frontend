import { motion } from "framer-motion"
import { Bell, KeyRound, UserCircle } from "lucide-react"
import { PageTransition } from "@/components/motion/PageTransition"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export function SettingsPage() {
  return (
    <PageTransition className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-muted-foreground">
          Profile, notifications, and integrations — wired to Firebase + your
          API when backend endpoints are ready.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="card-glow border-border">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <UserCircle className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base">Profile</CardTitle>
              <CardDescription>Display name and contact</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="displayName">Display name</Label>
                <Input id="displayName" placeholder="Field super name" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile</Label>
                <Input id="phone" placeholder="+1 …" disabled />
              </div>
            </div>
            <Button disabled size="sm">
              Save profile (soon)
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <Card className="card-glow border-border">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base">Notifications</CardTitle>
              <CardDescription>Pour windows, RAG ingest, bid deadlines</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              "Pour schedule changes",
              "New knowledge entries indexed",
              "Bid outcome reminders",
            ].map((label, i) => (
              <div key={label}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium">{label}</p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    disabled
                    className="relative h-7 w-12 rounded-full bg-muted"
                    aria-label={`${label} toggle`}
                  >
                    <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-background shadow" />
                  </motion.button>
                </div>
                {i < 2 ? <Separator className="mt-4" /> : null}
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Toggle wiring connects after notification service lands.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="card-glow border-border">
          <CardHeader className="flex flex-row items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base">API keys</CardTitle>
              <CardDescription>
                Server-side secrets stay in Azure Key Vault — never in the
                browser.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-dashed border-border bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground">
              No client API keys required for ConcreteBot. Backend tokens use
              Firebase ID verification.
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </PageTransition>
  )
}
