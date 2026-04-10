import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Building2, LogOut, Menu, User } from "lucide-react"
import { signOut } from "firebase/auth"
import { getFirebaseAuth } from "@/lib/firebase"
import { MOCK_COMPANIES } from "@/lib/companies"
import { useAppUiStore } from "@/store/useAppUiStore"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

function initialsFromEmail(email: string | null | undefined): string {
  if (!email) return "?"
  const part = email.split("@")[0] ?? ""
  if (part.length >= 2) return part.slice(0, 2).toUpperCase()
  return part.toUpperCase() || "?"
}

export function AppTopBar() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const activeCompanyId = useAppUiStore((s) => s.activeCompanyId)
  const setActiveCompanyId = useAppUiStore((s) => s.setActiveCompanyId)
  const setMobileNavOpen = useAppUiStore((s) => s.setMobileNavOpen)

  const activeCompanyName = useMemo(() => {
    return (
      MOCK_COMPANIES.find((c) => c.id === activeCompanyId)?.name ??
      "Select company"
    )
  }, [activeCompanyId])

  async function handleSignOut() {
    const auth = getFirebaseAuth()
    if (auth) await signOut(auth)
    navigate("/login", { replace: true })
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <Building2 className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" />
          <span className="hidden text-xs font-medium uppercase tracking-wider text-muted-foreground sm:inline">
            Company
          </span>
          <motion.div
            className="min-w-0 flex-1 md:max-w-xs"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Select
              value={activeCompanyId ?? undefined}
              onValueChange={(v) => setActiveCompanyId(v)}
            >
              <SelectTrigger className="h-9 border-border bg-card/60 text-left text-sm">
                <SelectValue placeholder={activeCompanyName} />
              </SelectTrigger>
              <SelectContent>
                {MOCK_COMPANIES.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </motion.div>
        </div>
      </div>

      <Separator orientation="vertical" className="hidden h-8 md:block" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="relative h-10 gap-2 rounded-full pl-1 pr-2 hover:bg-muted/60"
          >
            <Avatar className="h-8 w-8 border border-border">
              <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                {initialsFromEmail(user?.email ?? undefined)}
              </AvatarFallback>
            </Avatar>
            <span className="hidden max-w-[140px] truncate text-sm text-muted-foreground lg:inline">
              {user?.email}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium text-foreground">Signed in</p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled className="gap-2">
            <User className="h-4 w-4" />
            Profile (soon)
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="gap-2 text-destructive focus:text-destructive"
            onClick={() => void handleSignOut()}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
