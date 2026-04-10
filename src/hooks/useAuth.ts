import { useEffect, useState } from "react"
import { onAuthStateChanged, type User } from "firebase/auth"
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase"

function initialAuthError(): Error | null {
  if (getFirebaseAuth()) return null
  if (!isFirebaseConfigured()) {
    return new Error(
      "Firebase is not configured. Add VITE_FIREBASE_* variables to .env",
    )
  }
  return null
}

export interface UseAuthResult {
  user: User | null
  loading: boolean
  error: Error | null
  firebaseReady: boolean
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(() => getFirebaseAuth() !== null)
  const [error, setError] = useState<Error | null>(initialAuthError)

  useEffect(() => {
    const auth = getFirebaseAuth()
    if (!auth) {
      return
    }

    const unsub = onAuthStateChanged(
      auth,
      (next) => {
        setUser(next)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err)
        setLoading(false)
      },
    )

    return () => unsub()
  }, [])

  return {
    user,
    loading,
    error,
    firebaseReady: isFirebaseConfigured(),
  }
}
