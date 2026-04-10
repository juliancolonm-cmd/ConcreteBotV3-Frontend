import { useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Bot, Send, User } from "lucide-react"
import { PageTransition } from "@/components/motion/PageTransition"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { DualAssistantResponse, type AssistantDualResponse } from "@/features/chat/DualAssistantResponse"
import { getFirebaseAuth } from "@/lib/firebase"

type UiMessage =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; response: AssistantDualResponse; streaming: boolean; error?: string }
type ChatPayloadMessage = { role: "user" | "assistant"; content: string }

const initialMessages: UiMessage[] = [
  {
    id: "seed-user-1",
    role: "user",
    text: "We saw plastic shrinkage cracks on a warehouse slab in Dallas, 28 days out, with hot windy placement conditions. Where should we start?",
  },
  {
    id: "seed-assistant-1",
    role: "assistant",
    streaming: false,
    response: {
      status: "answer",
      codesResponse:
        "Start with ACI-focused placement and curing checks: confirm evaporation controls at placement, curing start timing, and joint/reinforcement compliance against project specs before selecting repair.",
      experientialResponse:
        "Field interviews on similar slabs indicate crews reduced recurring cracks by adding wind breaks at open bay doors and starting curing compound application immediately after final finish acceptance.",
      experientialCitations: [
        { name: "Miguel Santos", role: "Concrete Superintendent" },
        { name: "Erin Blake", role: "QC Manager" },
      ],
    },
  },
]

const emptyResponse: AssistantDualResponse = {
  status: "answer",
  codesResponse: "",
}

const clarificationPresets = [
  "What is the project location/jurisdiction?",
  "Which concrete element is affected?",
  "When did the condition appear after placement?",
]

function joinUrl(base: string, path: string): string {
  const b = base.replace(/\/$/, "")
  const p = path.replace(/^\//, "")
  return `${b}/${p}`
}

async function buildAuthHeaders(): Promise<Headers> {
  const headers = new Headers()
  headers.set("Content-Type", "application/json")
  const auth = getFirebaseAuth()
  if (!auth?.currentUser) {
    throw new Error("AUTH_REQUIRED")
  }
  const token = await auth.currentUser.getIdToken()
  if (!token) {
    throw new Error("AUTH_TOKEN_MISSING")
  }
  if (token) headers.set("Authorization", `Bearer ${token}`)
  return headers
}

const parseSsePayload = (frame: string): string[] =>
  frame
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.replace(/^data:\s*/, "").trim())
    .filter(Boolean)

export function ChatPage() {
  const [messages, setMessages] = useState<UiMessage[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [statusLabel, setStatusLabel] = useState("Ready")
  const [lastPrompt, setLastPrompt] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const apiBase = useMemo(() => import.meta.env.VITE_API_BASE_URL ?? "", [])
  const canSend = input.trim().length > 0 && !isStreaming

  const historyForRequest = (allMessages: UiMessage[]): ChatPayloadMessage[] =>
    allMessages.flatMap<ChatPayloadMessage>((message) => {
      if (message.role === "user") {
        return [{ role: "user", content: message.text }]
      }
      return message.response.codesResponse || message.response.experientialResponse
        ? [
            {
              role: "assistant",
              content: [message.response.codesResponse, message.response.experientialResponse]
                .filter(Boolean)
                .join("\n\n"),
            },
          ]
        : []
    })

  const updateAssistant = (id: string, mutator: (response: AssistantDualResponse) => AssistantDualResponse) => {
    setMessages((prev) =>
      prev.map((message) => {
        if (message.role !== "assistant" || message.id !== id) return message
        return { ...message, response: mutator(message.response) }
      }),
    )
  }

  const stopStream = () => {
    abortRef.current?.abort()
    abortRef.current = null
  }

  const sendMessage = async (prompt: string) => {
    const trimmed = prompt.trim()
    if (!trimmed || isStreaming) return

    setError(null)
    setStatusLabel("Thinking")
    setLastPrompt(trimmed)
    setInput("")
    const assistantId = `a-${Date.now()}`
    const nextMessages: UiMessage[] = [
      ...messages,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      { id: assistantId, role: "assistant", response: emptyResponse, streaming: true },
    ]
    setMessages(nextMessages)
    setIsStreaming(true)

    try {
      if (!apiBase) throw new Error("VITE_API_BASE_URL is not set")
      const controller = new AbortController()
      abortRef.current = controller
      const headers = await buildAuthHeaders()
      const response = await fetch(joinUrl(apiBase, "/chat/stream"), {
        method: "POST",
        headers,
        body: JSON.stringify({ messages: historyForRequest(nextMessages) }),
        signal: controller.signal,
      })
      if (response.status === 401) {
        throw new Error("AUTH_401")
      }
      if (!response.ok || !response.body) {
        throw new Error(`Streaming request failed (${response.status})`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""
      let done = false

      while (!done) {
        const chunk = await reader.read()
        done = chunk.done
        buffer += decoder.decode(chunk.value ?? new Uint8Array(), { stream: !chunk.done })

        const frames = buffer.split("\n\n")
        buffer = frames.pop() ?? ""
        for (const frame of frames) {
          for (const payload of parseSsePayload(frame)) {
            if (payload === "[DONE]") {
              setStatusLabel("Complete")
              continue
            }
            let parsed: unknown
            try {
              parsed = JSON.parse(payload)
            } catch {
              continue
            }
            if (!parsed || typeof parsed !== "object") continue
            const data = parsed as Record<string, unknown>
            if (typeof data.error === "string") throw new Error(data.error)

            if (data.event === "status" && typeof data.status === "string") {
              updateAssistant(assistantId, (r) => ({
                ...r,
                status: data.status as AssistantDualResponse["status"],
              }))
              setStatusLabel(data.status === "needs_clarification" ? "Need more information" : "Streaming")
            }
            if (data.event === "section" && data.section === "codes" && typeof data.delta === "string") {
              updateAssistant(assistantId, (r) => ({ ...r, codesResponse: `${r.codesResponse}${data.delta as string}` }))
            }
            if (
              data.event === "section" &&
              data.section === "experiential" &&
              typeof data.delta === "string"
            ) {
              updateAssistant(assistantId, (r) => ({
                ...r,
                experientialResponse: `${r.experientialResponse ?? ""}${data.delta as string}`,
              }))
            }
            if (data.event === "clarification" && Array.isArray(data.questions)) {
              const questions = data.questions.filter((q): q is string => typeof q === "string")
              updateAssistant(assistantId, (r) => ({
                ...r,
                status: "needs_clarification",
                clarifyingQuestions: questions,
              }))
            }
            if (data.event === "citations" && Array.isArray(data.citations)) {
              const citations = data.citations
                .filter((c): c is { name: string; role: string } => {
                  if (!c || typeof c !== "object") return false
                  const item = c as Record<string, unknown>
                  return typeof item.name === "string" && typeof item.role === "string"
                })
                .map((c) => ({ name: c.name, role: c.role }))
              updateAssistant(assistantId, (r) => ({ ...r, experientialCitations: citations }))
            }
          }
        }
      }
    } catch (streamError) {
      const rawMessage = streamError instanceof Error ? streamError.message : "Unable to stream chat response."
      const message =
        rawMessage === "AUTH_REQUIRED" || rawMessage === "AUTH_TOKEN_MISSING" || rawMessage === "AUTH_401"
          ? "Authentication required. Please sign in again to use chat."
          : rawMessage
      setError(message)
      setStatusLabel("Error")
      setMessages((prev) =>
        prev.map((item) =>
          item.role === "assistant" && item.id === assistantId
            ? { ...item, error: message, streaming: false }
            : item,
        ),
      )
    } finally {
      abortRef.current = null
      setIsStreaming(false)
      setMessages((prev) =>
        prev.map((item) =>
          item.role === "assistant" && item.id === assistantId ? { ...item, streaming: false } : item,
        ),
      )
    }
  }

  return (
    <PageTransition className="flex min-h-[calc(100vh-8rem)] flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">ConcreteBot</h1>
        <p className="mt-1 text-muted-foreground">
          Concrete-only assistant with clarification-first safety.{" "}
          <span className="text-primary">It asks for required details before recommendations.</span>
        </p>
      </div>

      <Card className="card-glow flex min-h-[480px] flex-1 flex-col overflow-hidden border-border bg-card/40">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Company-scoped session</p>
              <p className="text-xs text-muted-foreground">Status: {statusLabel}</p>
            </div>
          </div>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="hidden rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary sm:inline"
          >
            Live
          </motion.span>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4 pb-4">
            {messages.map((message) =>
              message.role === "user" ? (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-auto flex max-w-[85%] gap-2 sm:max-w-[70%]"
                >
                  <div className="rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm text-primary-foreground shadow-md">
                    {message.text}
                  </div>
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mr-auto flex max-w-[85%] gap-2 sm:max-w-[75%]"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md border border-primary/25 bg-primary/5 px-4 py-3 text-sm leading-relaxed">
                    <DualAssistantResponse response={message.response} />
                    {message.error ? <p className="mt-3 text-xs text-red-300">Stream error: {message.error}</p> : null}
                    {message.streaming ? (
                      <motion.div className="mt-2 h-1 overflow-hidden rounded-full bg-border" initial={false}>
                        <motion.div
                          className="h-full w-1/3 rounded-full bg-primary"
                          animate={{ x: ["-30%", "200%"] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </motion.div>
                    ) : null}
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </ScrollArea>

        <Separator />
        <div className="flex flex-col gap-2 p-4">
          {error ? (
            <div className="flex items-center justify-between rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              <span>{error}</span>
              {lastPrompt ? (
                <Button variant="outline" size="sm" onClick={() => void sendMessage(lastPrompt)} disabled={isStreaming}>
                  Retry
                </Button>
              ) : null}
            </div>
          ) : null}
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault()
                  void sendMessage(input)
                }
              }}
              disabled={isStreaming}
              placeholder="Ask concrete-specific questions only..."
              className="bg-background/80"
            />
            {isStreaming ? (
              <Button variant="outline" onClick={stopStream} className="shrink-0">
                Stop
              </Button>
            ) : null}
            <Button size="icon" variant="default" className="shrink-0" disabled={!canSend} onClick={() => void sendMessage(input)}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {clarificationPresets.map((question) => (
              <Button key={question} type="button" variant="ghost" size="sm" onClick={() => setInput(question)} disabled={isStreaming}>
                {question}
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </PageTransition>
  )
}
