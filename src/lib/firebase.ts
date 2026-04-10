import { initializeApp, type FirebaseApp } from "firebase/app"
import { getAuth, type Auth } from "firebase/auth"

let app: FirebaseApp | undefined
let auth: Auth | undefined

function readFirebaseConfig() {
  const {
    VITE_FIREBASE_API_KEY,
    VITE_FIREBASE_AUTH_DOMAIN,
    VITE_FIREBASE_PROJECT_ID,
    VITE_FIREBASE_STORAGE_BUCKET,
    VITE_FIREBASE_MESSAGING_SENDER_ID,
    VITE_FIREBASE_APP_ID,
  } = import.meta.env

  if (
    !VITE_FIREBASE_API_KEY ||
    !VITE_FIREBASE_AUTH_DOMAIN ||
    !VITE_FIREBASE_PROJECT_ID
  ) {
    return null
  }

  return {
    apiKey: VITE_FIREBASE_API_KEY,
    authDomain: VITE_FIREBASE_AUTH_DOMAIN,
    projectId: VITE_FIREBASE_PROJECT_ID,
    storageBucket: VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: VITE_FIREBASE_APP_ID,
  }
}

const config = readFirebaseConfig()

if (config) {
  try {
    app = initializeApp(config)
    auth = getAuth(app)
  } catch (err) {
    console.error("[ConcreteBot] Firebase initialization failed:", err)
  }
} else if (import.meta.env.DEV) {
  console.warn(
    "[ConcreteBot] Firebase env vars are missing. Add them to .env — auth stays disabled until then.",
  )
}

export function getFirebaseAuth(): Auth | null {
  return auth ?? null
}

export function isFirebaseConfigured(): boolean {
  return Boolean(auth)
}
