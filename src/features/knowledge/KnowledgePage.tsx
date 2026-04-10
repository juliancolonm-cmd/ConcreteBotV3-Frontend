import { motion } from "framer-motion"
import { useEffect, useMemo, useState } from "react"
import type { FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { Filter, Search } from "lucide-react"
import { PageTransition } from "@/components/motion/PageTransition"
import { EmptyState } from "@/components/feedback/EmptyState"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { apiRequest, ApiError } from "@/lib/api-client"
import { getFirebaseAuth } from "@/lib/firebase"

const chips = ["Cold weather", "Mix design", "Formwork", "QC / testing"]

interface InterviewEntryRow {
  id: string
  topic: string
  interviewee: string
  question: string
  response: string
  createdAt: string
  updatedAt: string
}

export function KnowledgePage() {
  const navigate = useNavigate()
  const [sheetFile, setSheetFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isDownloadingTemplate, setIsDownloadingTemplate] = useState(false)
  const [uploadMessage, setUploadMessage] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [interviewRows, setInterviewRows] = useState<InterviewEntryRow[]>([])
  const [isLoadingInterviewRows, setIsLoadingInterviewRows] = useState(false)
  const [interviewRowsError, setInterviewRowsError] = useState<string | null>(null)
  const selectedFilename = useMemo(() => sheetFile?.name ?? "No file selected", [sheetFile])

  const loadInterviewRows = async () => {
    setIsLoadingInterviewRows(true)
    setInterviewRowsError(null)
    try {
      const rows = await apiRequest<InterviewEntryRow[]>("/knowledge/interviews", {
        method: "GET",
      })
      setInterviewRows(rows)
    } catch (error) {
      const fallback = "Unable to load interview experiential knowledge rows."
      const message = error instanceof ApiError ? error.message : fallback
      setInterviewRowsError(message)
    } finally {
      setIsLoadingInterviewRows(false)
    }
  }

  useEffect(() => {
    void loadInterviewRows()
  }, [])

  const onUpload = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!sheetFile) {
      setUploadError("Select an .xlsx mastersheet before uploading.")
      setUploadMessage(null)
      return
    }
    if (!sheetFile.name.toLowerCase().endsWith(".xlsx")) {
      setUploadError("Only .xlsx files are supported.")
      setUploadMessage(null)
      return
    }

    setIsUploading(true)
    setUploadError(null)
    setUploadMessage(null)
    try {
      const formData = new FormData()
      formData.append("file", sheetFile)
      const result = await apiRequest<{
        replacedCount: number
        invalidRows: Array<{ rowNumber: number; reason: string }>
      }>("/knowledge/interviews/upload", {
        method: "POST",
        body: formData,
      })
      const invalidCount = result.invalidRows.length
      setUploadMessage(
        `Upload complete. Replaced ${result.replacedCount} experiential entries.` +
          (invalidCount ? ` ${invalidCount} row(s) were skipped.` : ""),
      )
      await loadInterviewRows()
    } catch (error) {
      const fallback = "Upload failed. Please verify your mastersheet columns and try again."
      setUploadError(error instanceof ApiError ? error.message : fallback)
    } finally {
      setIsUploading(false)
    }
  }

  const onDownloadTemplate = async () => {
    setUploadError(null)
    setUploadMessage(null)
    setIsDownloadingTemplate(true)
    try {
      const base = import.meta.env.VITE_API_BASE_URL ?? ""
      if (!base) {
        throw new Error("VITE_API_BASE_URL is not set")
      }

      const headers = new Headers()
      const token = await getFirebaseAuth()?.currentUser?.getIdToken()
      if (token) {
        headers.set("Authorization", `Bearer ${token}`)
      }
      const response = await fetch(`${base.replace(/\/$/, "")}/knowledge/interviews/template`, {
        method: "GET",
        headers,
      })
      if (!response.ok) {
        throw new Error(response.status === 401 ? "Sign in is required to download the template." : "Template download failed.")
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const anchor = document.createElement("a")
      anchor.href = url
      anchor.download = "interview-mastersheet-template.xlsx"
      anchor.style.display = "none"
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.URL.revokeObjectURL(url)
      setUploadMessage("Template downloaded. Fill it in and upload the edited file.")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to download template."
      setUploadError(message)
    } finally {
      setIsDownloadingTemplate(false)
    }
  }

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Knowledge Library
        </h1>
        <p className="mt-1 text-muted-foreground">
          Searchable lessons from questionnaires, uploads, and project
          outcomes — dual-indexed in Prisma + your Grok collection.
        </p>
      </div>

      <Card className="card-glow border-border bg-card/50 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search problems, solutions, tags…"
              className="bg-background/80 pl-9"
            />
          </div>
          <Button variant="outline" className="gap-2 shrink-0">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((c, i) => (
            <motion.div
              key={c}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.04 * i }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Badge variant="outline" className="cursor-default px-3 py-1">
                {c}
              </Badge>
            </motion.div>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card/50 p-4">
        <form onSubmit={onUpload} className="space-y-3">
          <div>
            <p className="text-sm font-semibold">Upload Interview Mastersheet</p>
            <p className="text-xs text-muted-foreground">
              Excel only (`.xlsx`). Required columns: Topic, Interviewee, Interview Question, Interview Response.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={(e) => setSheetFile(e.target.files?.[0] ?? null)}
              className="bg-background/80"
            />
            <Button
              type="button"
              variant="outline"
              onClick={onDownloadTemplate}
              disabled={isDownloadingTemplate || isUploading}
              className="shrink-0"
            >
              {isDownloadingTemplate ? "Downloading..." : "Download template"}
            </Button>
            <Button type="submit" disabled={isUploading} className="shrink-0">
              {isUploading ? "Uploading..." : "Upload mastersheet"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{selectedFilename}</p>
          {uploadMessage ? (
            <p className="text-sm text-emerald-400">{uploadMessage}</p>
          ) : null}
          {uploadError ? <p className="text-sm text-destructive">{uploadError}</p> : null}
        </form>
      </Card>

      <Card className="border-border bg-card/50 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">Experiential Knowledge (Interview Data)</p>
            <p className="text-xs text-muted-foreground">
              Live rows from the dedicated interview datastore used by chat option 2.
            </p>
          </div>
          <Button type="button" variant="outline" onClick={() => void loadInterviewRows()} disabled={isLoadingInterviewRows}>
            {isLoadingInterviewRows ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        {interviewRowsError ? <p className="mb-3 text-sm text-destructive">{interviewRowsError}</p> : null}
        <div className="max-h-[360px] overflow-auto rounded-md border border-border">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-3 py-2">Topic</th>
                <th className="px-3 py-2">Interviewee</th>
                <th className="px-3 py-2">Question</th>
                <th className="px-3 py-2">Response</th>
                <th className="px-3 py-2">Updated</th>
              </tr>
            </thead>
            <tbody>
              {interviewRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">
                    {isLoadingInterviewRows ? "Loading interview rows..." : "No interview rows uploaded yet."}
                  </td>
                </tr>
              ) : (
                interviewRows.map((row) => (
                  <tr key={row.id} className="border-t border-border/70 align-top">
                    <td className="px-3 py-2">{row.topic}</td>
                    <td className="px-3 py-2">{row.interviewee}</td>
                    <td className="px-3 py-2">{row.question}</td>
                    <td className="px-3 py-2">{row.response}</td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {new Date(row.updatedAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <EmptyState
        icon={Search}
        title="No entries match yet"
        description="Upload historical jobs or complete project outcome questionnaires — ConcreteBot will auto-tag and index everything for chat + search."
        actionLabel="Go to Projects"
        onAction={() => navigate("/projects")}
      />
    </PageTransition>
  )
}
