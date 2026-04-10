import { getFirebaseAuth } from "@/lib/firebase"

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

function joinUrl(base: string, path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path
  }
  const b = base.replace(/\/$/, "")
  const p = path.replace(/^\//, "")
  return `${b}/${p}`
}

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const base = import.meta.env.VITE_API_BASE_URL ?? ""
  if (!base && !path.startsWith("http")) {
    throw new ApiError("VITE_API_BASE_URL is not set", 0, null)
  }

  const firebaseAuth = getFirebaseAuth()
  const token = firebaseAuth?.currentUser
    ? await firebaseAuth.currentUser.getIdToken()
    : null

  const headers = new Headers(init.headers)
  const isFormData = init.body instanceof FormData
  if (!isFormData && init.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const url = joinUrl(base, path)
  const response = await fetch(url, { ...init, headers })

  const contentType = response.headers.get("content-type")
  const isJson = contentType?.includes("application/json")
  const body: unknown = isJson
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null)

  if (!response.ok) {
    const message =
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof (body as { message: unknown }).message === "string"
        ? (body as { message: string }).message
        : response.statusText || "Request failed"
    throw new ApiError(message, response.status, body)
  }

  return body as T
}

export async function getJson<T>(path: string): Promise<T> {
  return apiRequest<T>(path, { method: "GET" })
}

export async function postJson<T>(path: string, data: unknown): Promise<T> {
  return apiRequest<T>(path, {
    method: "POST",
    body: JSON.stringify(data),
  })
}
