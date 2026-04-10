import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { DualAssistantResponse } from "./DualAssistantResponse"

describe("DualAssistantResponse", () => {
  it("always renders the codes section", () => {
    render(
      <DualAssistantResponse
        response={{
          codesResponse: "ACI 318 controls minimum cover and detailing requirements.",
        }}
      />,
    )

    expect(screen.getByText("Codes & Standards")).toBeInTheDocument()
    expect(
      screen.getByText("ACI 318 controls minimum cover and detailing requirements."),
    ).toBeInTheDocument()
    expect(screen.queryByText("Experiential Response")).not.toBeInTheDocument()
  })

  it("renders references as a dedicated bullet list", () => {
    render(
      <DualAssistantResponse
        response={{
          codesResponse:
            "Use placement controls and verify hold points. [1][2]\n\nCode references: [1] ACI 304R; [2] ACI 301; [3] ACI 318; [4] ASTM C94.",
        }}
      />,
    )

    expect(screen.getByText("References")).toBeInTheDocument()
    expect(screen.getByText(/\[1\] ACI 304R/)).toBeInTheDocument()
    expect(screen.getByText(/\[4\] ASTM C94/)).toBeInTheDocument()
    expect(screen.queryByText(/Code references:/i)).not.toBeInTheDocument()
  })

  it("renders experiential section and citations when provided", () => {
    render(
      <DualAssistantResponse
        response={{
          codesResponse: "Start with standards.",
          experientialResponse: "Field interview notes support immediate curing.",
          experientialCitations: [
            { name: "Miguel Santos", role: "Concrete Superintendent" },
          ],
        }}
      />,
    )

    expect(screen.getByText("Experiential Response")).toBeInTheDocument()
    expect(
      screen.getByText("Field interview notes support immediate curing."),
    ).toBeInTheDocument()
    expect(
      screen.getByText("Miguel Santos — Concrete Superintendent"),
    ).toBeInTheDocument()
  })

  it("renders follow-up questions when status needs clarification", () => {
    render(
      <DualAssistantResponse
        response={{
          status: "needs_clarification",
          codesResponse: "I need more context before providing guidance.",
          clarifyingQuestions: [
            "Which concrete element is affected?",
            "When did the issue appear after placement?",
          ],
        }}
      />,
    )

    expect(screen.getByText("For more accurate guidance")).toBeInTheDocument()
    expect(screen.getByText("Which concrete element is affected?")).toBeInTheDocument()
  })

  it("renders follow-up questions when status is answer but clarifiers are present", () => {
    const { container } = render(
      <DualAssistantResponse
        response={{
          status: "answer",
          codesResponse: "Immediate steps apply on site.",
          clarifyingQuestions: ["What is the element and exposure?"],
        }}
      />,
    )

    expect(within(container).getByText("For more accurate guidance")).toBeInTheDocument()
    expect(within(container).getByText("What is the element and exposure?")).toBeInTheDocument()
  })

  it("renders out-of-scope notice", () => {
    render(
      <DualAssistantResponse
        response={{
          status: "out_of_scope",
          codesResponse: "I can only assist with concrete construction topics.",
        }}
      />,
    )

    expect(
      screen.getByText("Out of scope: this assistant only supports concrete construction topics."),
    ).toBeInTheDocument()
  })
})
