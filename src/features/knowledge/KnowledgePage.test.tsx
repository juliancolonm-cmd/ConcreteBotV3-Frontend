import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { describe, expect, it, vi, beforeEach } from "vitest"
import { KnowledgePage } from "./KnowledgePage"

const apiRequestMock = vi.fn()

vi.mock("@/lib/api-client", () => ({
  apiRequest: (...args: unknown[]) => apiRequestMock(...args),
  ApiError: class ApiError extends Error {
    constructor(message: string) {
      super(message)
    }
  },
}))

describe("KnowledgePage mastersheet upload", () => {
  beforeEach(() => {
    apiRequestMock.mockReset()
  })

  it("shows validation when non-xlsx file is selected", async () => {
    const view = render(
      <MemoryRouter>
        <KnowledgePage />
      </MemoryRouter>,
    )

    const input = view.container.querySelector("input[type='file']")
    if (!input) throw new Error("File input not found")
    const form = view.container.querySelector("form")
    if (!form) throw new Error("Upload form not found")
    const badFile = new File(["x"], "bad.csv", { type: "text/csv" })
    fireEvent.change(input, { target: { files: [badFile] } })
    fireEvent.submit(form)

    expect(
      await screen.findByText("Only .xlsx files are supported."),
    ).toBeInTheDocument()
    expect(apiRequestMock).not.toHaveBeenCalled()
  })

  it("shows success message after upload", async () => {
    apiRequestMock.mockResolvedValue({
      replacedCount: 3,
      invalidRows: [],
    })
    const view = render(
      <MemoryRouter>
        <KnowledgePage />
      </MemoryRouter>,
    )

    const input = view.container.querySelector("input[type='file']")
    if (!input) throw new Error("File input not found")
    const form = view.container.querySelector("form")
    if (!form) throw new Error("Upload form not found")
    const goodFile = new File(["x"], "mastersheet.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })
    fireEvent.change(input, { target: { files: [goodFile] } })
    fireEvent.submit(form)

    await waitFor(() =>
      expect(
        screen.getByText("Upload complete. Replaced 3 experiential entries."),
      ).toBeInTheDocument(),
    )
  })
})
