import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { signInWithEmailAndPassword } from "firebase/auth"
import { HardHat, Loader2 } from "lucide-react"
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  useEffect(() => {
    if (!authLoading && user) {
      navigate("/dashboard", { replace: true })
    }
  }, [authLoading, user, navigate])

  async function onSubmit(data: LoginForm) {
    setSubmitError(null)
    const auth = getFirebaseAuth()
    if (!auth) {
      setSubmitError(
        "Firebase is not configured. Copy .env.example to .env and add your Firebase keys.",
      )
      return
    }
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password)
      navigate("/dashboard", { replace: true })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Sign-in failed. Try again."
      setSubmitError(message)
    }
  }

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    )
  }

  const firebaseOk = isFirebaseConfigured()

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(22_100%_50%/0.12),transparent_50%)]" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="card-glow border-border bg-card/80 shadow-2xl backdrop-blur-sm">
          <CardHeader className="space-y-1 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30"
            >
              <HardHat className="h-8 w-8" strokeWidth={1.75} />
            </motion.div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              Welcome back
            </CardTitle>
            <CardDescription className="text-base">
              Sign in to your ConcreteBot workspace
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!firebaseOk ? (
              <p className="mb-4 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm text-muted-foreground">
                Add Firebase keys to <code className="text-primary">.env</code>{" "}
                (see <code className="text-primary">.env.example</code>) to
                enable email sign-in.
              </p>
            ) : null}
            <form
              className="space-y-4"
              onSubmit={form.handleSubmit((d) => void onSubmit(d))}
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  {...form.register("email")}
                />
                {form.formState.errors.email ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.email.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  {...form.register("password")}
                />
                {form.formState.errors.password ? (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.password.message}
                  </p>
                ) : null}
              </div>
              {submitError ? (
                <p className="text-sm text-destructive">{submitError}</p>
              ) : null}
              <Button
                type="submit"
                className="w-full"
                disabled={form.formState.isSubmitting || !firebaseOk}
              >
                {form.formState.isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Signing in…
                  </>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              <Link
                to="/"
                className="font-medium text-primary hover:underline"
              >
                ← Product overview
              </Link>
              <span className="mx-2 text-border">·</span>
              Enterprise SSO will connect here in a later release.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
