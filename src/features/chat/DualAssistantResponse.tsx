export type ExperientialCitation = {
  name: string
  role: string
}

export type AssistantDualResponse = {
  status?: "answer" | "needs_clarification" | "out_of_scope"
  codesResponse: string
  clarifyingQuestions?: string[]
  experientialResponse?: string
  experientialCitations?: ExperientialCitation[]
}

type Props = {
  response: AssistantDualResponse
}

export function DualAssistantResponse({ response }: Props) {
  const status = response.status ?? "answer"
  const parsed = splitCodeReferences(response.codesResponse)

  return (
    <>
      {status === "out_of_scope" ? (
        <p className="rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
          Out of scope: this assistant only supports concrete construction topics.
        </p>
      ) : null}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Codes &amp; Standards
        </p>
        <p className="mt-1 text-muted-foreground">{parsed.body}</p>
        {parsed.references.length ? (
          <div className="mt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              References
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
              {parsed.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      {response.clarifyingQuestions?.length ? (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            For more accurate guidance
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            If you can share the following, I can tailor this more precisely to your job:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-muted-foreground">
            {response.clarifyingQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {response.experientialResponse ? (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Experiential Response
          </p>
          <p className="mt-1 text-muted-foreground">{response.experientialResponse}</p>
          {response.experientialCitations?.length ? (
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {response.experientialCitations.map((citation) => (
                <li key={`${citation.name}-${citation.role}`}>
                  {citation.name} — {citation.role}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </>
  )
}

function splitCodeReferences(codesResponse: string): { body: string; references: string[] } {
  const match = codesResponse.match(/(?:^|\n)Code references:\s*(.+)$/i)
  if (!match) return { body: codesResponse, references: [] }
  const body = codesResponse.replace(match[0], "").trim()
  const references = match[1]
    .split(";")
    .map((item) => item.trim().replace(/\.$/, ""))
    .filter(Boolean)
  return { body, references }
}
