"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpenText, Download, FileText, LoaderCircle, Sparkles, Trash2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { LEARNING_LEVELS, type LearningLevel } from "@/lib/learnbridge-content"
import type { CurriculumDocumentSummary, StudyMaterialKind, StudyMaterialSummary } from "@/lib/learnbridge-types"

type StudyMaterialsViewProps = {
  isAuthenticated: boolean
  initialLevel: LearningLevel | null
  initialDocuments: CurriculumDocumentSummary[]
  initialMaterials: StudyMaterialSummary[]
}

type UploadResponse = { document?: CurriculumDocumentSummary; error?: string }
type MaterialResponse = { material?: StudyMaterialSummary; error?: string }

function formatBytes(bytes: number) {
  return bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1_000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`
}

export function StudyMaterialsView({ isAuthenticated, initialLevel, initialDocuments, initialMaterials }: StudyMaterialsViewProps) {
  const router = useRouter()
  const [documents, setDocuments] = useState(initialDocuments)
  const [materials, setMaterials] = useState(initialMaterials)
  const [level, setLevel] = useState<LearningLevel>(initialLevel ?? "JSS1")
  const [subject, setSubject] = useState("")
  const [title, setTitle] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [fileInputKey, setFileInputKey] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [pendingAction, setPendingAction] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [status, setStatus] = useState("")

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setStatus("")
    if (!file) {
      setError("Choose a syllabus file to continue.")
      return
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("level", level)
    formData.append("subject", subject)
    formData.append("title", title)
    setUploading(true)

    try {
      const response = await fetch("/api/learnbridge/curriculum", { method: "POST", body: formData })
      const data = (await response.json()) as UploadResponse
      if (!response.ok || !data.document) throw new Error(data.error ?? "The syllabus could not be saved.")

      setDocuments((current) => [data.document!, ...current].slice(0, 20))
      setFile(null)
      setFileInputKey((current) => current + 1)
      setTitle("")
      setStatus("Your syllabus is saved privately and ready for study support.")
      router.refresh()
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "The syllabus could not be saved.")
    } finally {
      setUploading(false)
    }
  }

  async function createMaterial(documentId: string, kind: StudyMaterialKind) {
    setError("")
    setStatus("")
    const actionKey = `${documentId}-${kind}`
    setPendingAction(actionKey)

    try {
      const response = await fetch("/api/learnbridge/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentId, kind }),
      })
      const data = (await response.json()) as MaterialResponse
      if (!response.ok || !data.material) throw new Error(data.error ?? "Study material could not be created.")
      setMaterials((current) => [data.material!, ...current].slice(0, 30))
      setStatus(`${kind === "notes" ? "Revision notes" : "Practice questions"} are ready and saved to your account.`)
      router.refresh()
    } catch (generationError) {
      setError(generationError instanceof Error ? generationError.message : "Study material could not be created.")
    } finally {
      setPendingAction(null)
    }
  }

  async function removeDocument(document: CurriculumDocumentSummary) {
    if (!window.confirm(`Remove “${document.title}” and its saved study material?`)) return
    setError("")
    setStatus("")
    setPendingAction(`${document.id}-delete`)

    try {
      const response = await fetch(`/api/learnbridge/curriculum/${encodeURIComponent(document.id)}`, { method: "DELETE" })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) throw new Error(data.error ?? "The syllabus could not be removed.")
      setDocuments((current) => current.filter((item) => item.id !== document.id))
      setMaterials((current) => current.filter((item) => item.documentId !== document.id))
      setStatus("The syllabus and its study material have been removed.")
      router.refresh()
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "The syllabus could not be removed.")
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <div className="lb-page lb-study-page">
      <header className="lb-page-heading">
        <div>
          <p className="lb-eyebrow">YOUR OWN STUDY LIBRARY</p>
          <h1>Bring your syllabus to the table<span className="lb-greeting-dot">.</span></h1>
          <p className="lb-page-intro">Add a curriculum or class syllabus, then make revision notes and practice questions grounded in its text.</p>
        </div>
        <span className="lb-demo-pill"><span /> PDF · DOCX · TXT · MD</span>
      </header>

      {!isAuthenticated ? (
        <section className="lb-account-gate" aria-labelledby="study-account-title">
          <span className="lb-path-icon"><BookOpenText aria-hidden="true" /></span>
          <div>
            <p className="lb-eyebrow">PRIVATE STUDENT LIBRARY</p>
            <h2 id="study-account-title">Create an account to save your syllabus.</h2>
            <p>Accounts keep your uploaded curriculum and generated study materials private to you.</p>
          </div>
          <div className="lb-account-gate-actions">
            <Link className="lb-inline-link" href="/sign-in">Sign in</Link>
            <Link className="lb-topbar-cta lb-gate-cta" href="/sign-up">Create a student account</Link>
          </div>
        </section>
      ) : (
        <>
          <section className="lb-upload-panel" aria-labelledby="upload-heading">
            <div className="lb-upload-heading">
              <span className="lb-path-icon"><Upload aria-hidden="true" /></span>
              <div>
                <p className="lb-eyebrow">ADD A COURSE SOURCE</p>
                <h2 id="upload-heading">Upload a syllabus or curriculum</h2>
                <p>Text-based PDF, Word, TXT or Markdown · maximum 4 MB · first 30 PDF pages are read.</p>
              </div>
            </div>
            <form className="lb-upload-form" onSubmit={handleUpload}>
              <FieldGroup className="lb-upload-fields">
                <Field>
                  <FieldLabel htmlFor="curriculum-level">Class level</FieldLabel>
                  <select id="curriculum-level" className="lb-form-input" value={level} onChange={(event) => setLevel(event.target.value as LearningLevel)} required>
                    {LEARNING_LEVELS.map((item) => <option key={item} value={item}>{item.startsWith("JSS") ? `JSS ${item.slice(3)}` : `SS ${item.slice(2)}`}</option>)}
                  </select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="curriculum-subject">Subject</FieldLabel>
                  <Input id="curriculum-subject" className="lb-form-input" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={80} placeholder="e.g. Basic Science" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="curriculum-title">Library title <span className="lb-field-optional">optional</span></FieldLabel>
                  <Input id="curriculum-title" className="lb-form-input" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} placeholder="e.g. Second term topics" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="curriculum-file">Syllabus file</FieldLabel>
                  <Input
                    key={fileInputKey}
                    id="curriculum-file"
                    className="lb-form-input lb-file-input"
                    type="file"
                    accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown"
                    onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                    required
                  />
                  <FieldDescription>Uploads are stored privately. Avoid files containing personal, health or financial details.</FieldDescription>
                </Field>
              </FieldGroup>
              {error && <FieldError>{error}</FieldError>}
              {status && <p className="lb-form-status" role="status">{status}</p>}
              <div className="lb-upload-actions">
                <span>{file ? file.name : "A text-based document works best."}</span>
                <Button type="submit" disabled={uploading || !file}>
                  {uploading ? <LoaderCircle className="lb-spin" data-icon="inline-start" aria-hidden="true" /> : <Upload data-icon="inline-start" aria-hidden="true" />}
                  {uploading ? "Adding syllabus" : "Add to my library"}
                </Button>
              </div>
            </form>
          </section>

          <section className="lb-section lb-library-section" aria-labelledby="library-heading">
            <div className="lb-section-heading">
              <div>
                <p className="lb-eyebrow">SAVED TO THIS ACCOUNT</p>
                <h2 id="library-heading">My syllabus library</h2>
              </div>
              <span className="lb-library-count">{documents.length} {documents.length === 1 ? "source" : "sources"}</span>
            </div>

            {documents.length === 0 ? (
              <Empty className="lb-empty-state">
                <EmptyHeader>
                  <EmptyMedia variant="icon"><FileText aria-hidden="true" /></EmptyMedia>
                  <EmptyTitle>No syllabus added yet</EmptyTitle>
                  <EmptyDescription>Upload a class syllabus or curriculum to create study notes and practice questions from its contents.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <div className="lb-document-list">
                {documents.map((document) => {
                  const documentMaterials = materials.filter((material) => material.documentId === document.id)
                  const isDeleting = pendingAction === `${document.id}-delete`
                  return (
                    <article className="lb-document-card" key={document.id}>
                      <header className="lb-document-heading">
                        <span className="lb-document-icon"><FileText aria-hidden="true" /></span>
                        <div className="lb-document-title">
                          <p className="lb-eyebrow">{document.level} · {document.subject}</p>
                          <h3>{document.title}</h3>
                          <p>{document.originalName} · {formatBytes(document.byteSize)}</p>
                        </div>
                        <div className="lb-document-actions">
                          <a className="lb-download-link" href={`/api/learnbridge/curriculum/${encodeURIComponent(document.id)}/file`}>
                            <Download aria-hidden="true" /> <span>Download source</span>
                          </a>
                          <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${document.title}`} disabled={pendingAction !== null} onClick={() => removeDocument(document)}>
                            {isDeleting ? <LoaderCircle className="lb-spin" aria-hidden="true" /> : <Trash2 aria-hidden="true" />}
                          </Button>
                        </div>
                      </header>
                      <div className="lb-material-actions">
                        <Button type="button" variant="outline" disabled={pendingAction !== null} onClick={() => createMaterial(document.id, "notes")}>
                          {pendingAction === `${document.id}-notes` ? <LoaderCircle className="lb-spin" data-icon="inline-start" aria-hidden="true" /> : <Sparkles data-icon="inline-start" aria-hidden="true" />}
                          Create revision notes
                        </Button>
                        <Button type="button" variant="outline" disabled={pendingAction !== null} onClick={() => createMaterial(document.id, "questions")}>
                          {pendingAction === `${document.id}-questions` ? <LoaderCircle className="lb-spin" data-icon="inline-start" aria-hidden="true" /> : <BookOpenText data-icon="inline-start" aria-hidden="true" />}
                          Make practice questions
                        </Button>
                      </div>
                      {documentMaterials.length > 0 && (
                        <div className="lb-material-list">
                          {documentMaterials.map((material) => (
                            <article className="lb-material-card" key={material.id}>
                              <div className="lb-material-card-heading">
                                <strong>{material.title}</strong>
                                <span>{material.kind === "notes" ? "REVISION NOTES" : "AI PRACTICE SET"}</span>
                              </div>
                              <div className="lb-material-content">{material.content}</div>
                            </article>
                          ))}
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            )}
          </section>
          <p className="lb-content-note"><BookOpenText aria-hidden="true" /><span>AI-made study content is a revision aid, not an official exam paper or teacher-approved material. Check unclear points with a teacher.</span></p>
        </>
      )}
    </div>
  )
}
