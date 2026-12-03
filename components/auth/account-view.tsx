"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, BookOpenText, Check, LogOut, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { authClient } from "@/lib/auth-client"
import { LEARNING_LEVELS, type LearningLevel } from "@/lib/learnbridge-content"
import type { StudentIdentity, StudentWorkspaceData } from "@/lib/learnbridge-types"

type AccountViewProps = { user: StudentIdentity; workspace: StudentWorkspaceData }

export function AccountView({ user, workspace }: AccountViewProps) {
  const router = useRouter()
  const [level, setLevel] = useState<LearningLevel | "">(workspace.profile.level ?? "")
  const [pending, setPending] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [error, setError] = useState("")
  const [status, setStatus] = useState("")

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setStatus("")
    setPending(true)
    try {
      const response = await fetch("/api/learnbridge/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) throw new Error(data.error ?? "Your profile could not be saved.")
      setStatus("Your class level has been saved.")
      router.refresh()
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Your profile could not be saved.")
    } finally {
      setPending(false)
    }
  }

  async function handleSignOut() {
    setSigningOut(true)
    try {
      await authClient.signOut()
      router.push("/")
      router.refresh()
    } catch {
      setError("We could not sign you out right now. Please try again.")
      setSigningOut(false)
    }
  }

  return (
    <main className="lb-account-page">
      <header className="lb-account-header">
        <Link className="lb-auth-brand" href="/" aria-label="LearnBridge AI home">
          <span className="lb-brand-mark"><BookOpenText aria-hidden="true" /></span>
          <span className="lb-brand-wordmark">learnbridge<span>AI</span></span>
        </Link>
        <Link className="lb-inline-link" href="/">Back to learning space</Link>
      </header>

      <div className="lb-account-content">
        <header className="lb-page-heading">
          <div>
            <p className="lb-eyebrow">STUDENT ACCOUNT</p>
            <h1>Your learning, kept together<span className="lb-greeting-dot">.</span></h1>
            <p className="lb-page-intro">Update your class profile and find the plans and materials you have saved.</p>
          </div>
          <Button type="button" variant="outline" onClick={handleSignOut} disabled={signingOut}>
            <LogOut data-icon="inline-start" aria-hidden="true" />{signingOut ? "Signing out" : "Sign out"}
          </Button>
        </header>

        <div className="lb-account-grid">
          <section className="lb-account-card" aria-labelledby="profile-heading">
            <div className="lb-account-card-heading">
              <span className="lb-path-icon"><UserRound aria-hidden="true" /></span>
              <div><p className="lb-eyebrow">YOUR DETAILS</p><h2 id="profile-heading">Student profile</h2></div>
            </div>
            <dl className="lb-account-details">
              <div><dt>Name</dt><dd>{user.name}</dd></div>
              <div><dt>Email</dt><dd>{user.email}</dd></div>
            </dl>
            <form className="lb-profile-form" onSubmit={saveProfile}>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="profile-level">Current class</FieldLabel>
                  <select id="profile-level" className="lb-form-input" value={level} onChange={(event) => setLevel(event.target.value as LearningLevel | "")} required>
                    <option value="" disabled>Choose your class</option>
                    {LEARNING_LEVELS.map((item) => <option key={item} value={item}>{item.startsWith("JSS") ? `JSS ${item.slice(3)}` : `SS ${item.slice(2)}`}</option>)}
                  </select>
                  <FieldDescription>This helps tailor practice and career guidance to your school stage.</FieldDescription>
                </Field>
              </FieldGroup>
              {error && <FieldError>{error}</FieldError>}
              {status && <p className="lb-form-status" role="status">{status}</p>}
              <Button type="submit" disabled={pending || !level}>
                {pending ? "Saving profile" : status ? <><Check data-icon="inline-start" aria-hidden="true" /> Saved</> : "Save profile"}
              </Button>
            </form>
          </section>

          <section className="lb-account-card lb-saved-overview" aria-labelledby="saved-heading">
            <div className="lb-account-card-heading">
              <span className="lb-path-icon"><BookOpenText aria-hidden="true" /></span>
              <div><p className="lb-eyebrow">YOUR SAVED WORK</p><h2 id="saved-heading">Learning library</h2></div>
            </div>
            <div className="lb-saved-counts">
              <div><strong>{workspace.documents.length}</strong><span>Syllabus files</span></div>
              <div><strong>{workspace.materials.length}</strong><span>Study materials</span></div>
            </div>
            <Link className="lb-account-action-link" href="/?section=study">Open syllabus library <ArrowRight aria-hidden="true" /></Link>
          </section>
        </div>

        <section className="lb-account-card lb-account-career" aria-labelledby="saved-career-heading">
          <div className="lb-section-heading">
            <div><p className="lb-eyebrow">CAREER DISCOVERY</p><h2 id="saved-career-heading">Saved career plan</h2></div>
            <Link className="lb-inline-link" href="/?section=career">Explore careers</Link>
          </div>
          {workspace.careerPlan ? (
            <div className="lb-saved-plan-summary">
              <div className="lb-saved-plan-level">{workspace.careerPlan.level}</div>
              <div>
                <strong>{workspace.careerPlan.subjects.join(" · ")}</strong>
                <p>{workspace.careerPlan.completedActions.length} next steps marked done. You can revisit this plan in career discovery.</p>
              </div>
            </div>
          ) : (
            <Empty className="lb-empty-state lb-empty-compact">
              <EmptyHeader>
                <EmptyMedia variant="icon"><UserRound aria-hidden="true" /></EmptyMedia>
                <EmptyTitle>No career plan saved</EmptyTitle>
                <EmptyDescription>Explore a few possible paths and save your reflections and next steps here.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent><Link className="lb-account-action-link" href="/?section=career">Start exploring <ArrowRight aria-hidden="true" /></Link></EmptyContent>
            </Empty>
          )}
        </section>

        <p className="lb-account-privacy">Only your account can access your saved profile, career plan, syllabus files and generated materials. Avoid storing sensitive personal documents.</p>
      </div>
    </main>
  )
}
