"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Compass,
  GraduationCap,
  HeartHandshake,
  School,
  Lightbulb,
  LoaderCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  CAREER_ASPIRATIONS,
  CAREER_INTERESTS,
  CAREER_SUBJECTS_BY_LEVEL,
  LEARNING_LEVELS,
  getCareerGuidancePlan,
  getCareerSuggestions,
  type CareerAspirationId,
  type CareerInterestId,
  type LearningLevel,
} from "@/lib/learnbridge-content"

type CareerCoachResponse = { text?: string; error?: string }
type Step = 0 | 1 | 2 | 3 | 4

type CareerViewProps = {
  isAuthenticated: boolean
  savedCareerPlan: import("@/lib/learnbridge-types").SavedCareerPlan | null
}

export function CareerView({ isAuthenticated, savedCareerPlan }: CareerViewProps) {
  const router = useRouter()
  const [step, setStep] = useState<Step>(savedCareerPlan ? 4 : 0)
  const [level, setLevel] = useState<LearningLevel | null>(savedCareerPlan?.level ?? null)
  const [subjects, setSubjects] = useState<string[]>(savedCareerPlan?.subjects ?? [])
  const [interests, setInterests] = useState<CareerInterestId[]>(savedCareerPlan?.interests ?? [])
  const [aspirations, setAspirations] = useState<CareerAspirationId[]>(savedCareerPlan?.aspirations ?? [])
  const [validationMessage, setValidationMessage] = useState("")
  const [reflection, setReflection] = useState(savedCareerPlan?.reflection ?? "")
  const [loading, setLoading] = useState(false)
  const [aiUnavailable, setAiUnavailable] = useState(false)
  const [completedActions, setCompletedActions] = useState<string[]>(savedCareerPlan?.completedActions ?? [])
  const [hasSavedPlan, setHasSavedPlan] = useState(Boolean(savedCareerPlan))
  const [savingPlan, setSavingPlan] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")
  const [saveError, setSaveError] = useState("")

  const guidancePlan = level ? getCareerGuidancePlan(level) : null
  const suggestions = useMemo(
    () => getCareerSuggestions(subjects, interests, aspirations),
    [subjects, interests, aspirations],
  )

  function toggleSubject(subject: string) {
    setSubjects((current) => current.includes(subject) ? current.filter((item) => item !== subject) : [...current, subject])
  }

  function toggleInterest(interest: CareerInterestId) {
    setInterests((current) => current.includes(interest) ? current.filter((item) => item !== interest) : [...current, interest])
  }

  function toggleAspiration(aspiration: CareerAspirationId) {
    setAspirations((current) => current.includes(aspiration) ? current.filter((item) => item !== aspiration) : [...current, aspiration])
  }

  function continueToNextStep() {
    const hasSelection = step === 0
      ? Boolean(level)
      : step === 1
        ? subjects.length > 0
        : step === 2
          ? interests.length > 0
          : aspirations.length > 0
    if (!hasSelection) {
      setValidationMessage(step === 0 ? "Choose your current class to continue." : "Choose at least one option to continue.")
      return
    }
    setValidationMessage("")
    setStep((current) => (current + 1) as Step)
  }

  function returnToPreviousStep() {
    setValidationMessage("")
    setStep((current) => Math.max(0, current - 1) as Step)
  }

  function startAgain() {
    setStep(0)
    setLevel(null)
    setSubjects([])
    setInterests([])
    setAspirations([])
    setValidationMessage("")
    setReflection("")
    setAiUnavailable(false)
    setCompletedActions([])
    setHasSavedPlan(false)
    setSaveMessage("")
    setSaveError("")
  }

  async function createCareerReflection() {
    setStep(4)
    setLoading(true)
    setAiUnavailable(false)
    try {
      const response = await fetch("/api/learnbridge/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "career", level, subjects, interests, aspirations }),
      })
      const data = (await response.json()) as CareerCoachResponse
      if (!response.ok || !data.text) throw new Error(data.error || "The career guide is unavailable.")
      setReflection(data.text)
    } catch {
      setAiUnavailable(true)
      setReflection("")
    } finally {
      setLoading(false)
    }
  }

  async function saveCareerPlan() {
    if (!level || !isAuthenticated) return
    setSavingPlan(true)
    setSaveError("")
    setSaveMessage("")
    try {
      const response = await fetch("/api/learnbridge/career-plan", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, subjects, interests, aspirations, completedActions, reflection }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) throw new Error(data.error ?? "Your career plan could not be saved.")
      setHasSavedPlan(true)
      setSaveMessage("Your career plan and next steps are saved to your account.")
      router.refresh()
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Your career plan could not be saved.")
    } finally {
      setSavingPlan(false)
    }
  }

  const progress = step === 4 ? 100 : ((step + 1) / 4) * 100

  return (
    <div className="lb-page lb-career-page">
      <header className="lb-page-heading">
        <div>
          <p className="lb-eyebrow">CAREER DISCOVERY</p>
          <h1>Follow your curiosity<span className="lb-greeting-dot">.</span></h1>
          <p className="lb-page-intro">A few thoughtful questions can help you find new paths to explore.</p>
        </div>
        <span className="lb-demo-pill"><span /> For JSS1 through SS3</span>
      </header>

      {step < 4 ? (
        <section className="lb-career-flow" aria-labelledby="career-step-title">
          <div className="lb-career-flow-heading">
            <div className="lb-career-flow-mark"><Compass aria-hidden="true" /></div>
            <div className="lb-career-flow-copy">
              <p className="lb-eyebrow">STEP {step + 1} OF 4</p>
              <h2 id="career-step-title">
                {step === 0 && "What class are you in?"}
                {step === 1 && "Which subjects interest you?"}
                {step === 2 && "What do you like doing?"}
                {step === 3 && "What would you like to help make possible?"}
              </h2>
              <p>
                {step === 0 && "Choose your current class so the guidance and subject ideas fit your stage."}
                {step === 1 && "Choose subjects you enjoy or want to explore. Your school may offer different options."}
                {step === 2 && "Pick activities that sound like you, even if you are still learning about them."}
                {step === 3 && "Select the kind of difference that feels meaningful to explore."}
              </p>
            </div>
          </div>
          <div className="lb-progress-track lb-career-progress" role="progressbar" aria-label="Career discovery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
            <span style={{ width: `${progress}%` }} />
          </div>

          {step === 0 && (
            <div className="lb-selection-grid lb-grade-grid" role="group" aria-label="Current class">
              {LEARNING_LEVELS.map((classLevel) => {
                const selected = level === classLevel
                return (
                  <button
                    key={classLevel}
                    type="button"
                    className={`lb-choice-card lb-grade-choice${selected ? " is-selected" : ""}`}
                    aria-pressed={selected}
                    onClick={() => {
                      if (level !== classLevel) setSubjects([])
                      setLevel(classLevel)
                    }}
                  >
                    <span className="lb-choice-check">{selected && <Check aria-hidden="true" />}</span>
                    <span className="lb-choice-copy"><strong>{classLevel}</strong><small>{classLevel.startsWith("JSS") ? "Junior Secondary" : "Senior Secondary"}</small></span>
                  </button>
                )
              })}
            </div>
          )}

          {step === 1 && level && (
            <>
              <div className="lb-selection-grid lb-subject-grid" role="group" aria-label={`${level} subjects to explore`}>
                {CAREER_SUBJECTS_BY_LEVEL[level].map((subject) => {
                  const selected = subjects.includes(subject)
                  return (
                    <button key={subject} type="button" className={`lb-choice-card${selected ? " is-selected" : ""}`} aria-pressed={selected} onClick={() => toggleSubject(subject)}>
                      <span className="lb-choice-check">{selected && <Check aria-hidden="true" />}</span>
                      <span>{subject}</span>
                    </button>
                  )
                })}
              </div>
              <p className="lb-subject-availability">Subject names and availability can vary by school. Ask a teacher before making a subject choice.</p>
            </>
          )}

          {step === 2 && (
            <div className="lb-selection-grid lb-interest-grid" role="group" aria-label="Activities and interests">
              {CAREER_INTERESTS.map((interest) => {
                const selected = interests.includes(interest.id)
                return (
                  <button key={interest.id} type="button" className={`lb-choice-card lb-interest-choice${selected ? " is-selected" : ""}`} aria-pressed={selected} onClick={() => toggleInterest(interest.id)}>
                    <span className="lb-choice-check">{selected && <Check aria-hidden="true" />}</span>
                    <span className="lb-choice-copy"><strong>{interest.label}</strong><small>{interest.detail}</small></span>
                  </button>
                )
              })}
            </div>
          )}

          {step === 3 && (
            <div className="lb-selection-grid lb-aspiration-grid" role="group" aria-label="Aspirations">
              {CAREER_ASPIRATIONS.map((aspiration) => {
                const selected = aspirations.includes(aspiration.id)
                return (
                  <button key={aspiration.id} type="button" className={`lb-choice-card${selected ? " is-selected" : ""}`} aria-pressed={selected} onClick={() => toggleAspiration(aspiration.id)}>
                    <span className="lb-choice-check">{selected && <Check aria-hidden="true" />}</span>
                    <span>{aspiration.label}</span>
                  </button>
                )
              })}
            </div>
          )}

          {validationMessage && <p className="lb-validation-message" role="alert">{validationMessage}</p>}
          <div className="lb-career-step-actions">
            {step > 0 ? (
              <Button type="button" variant="ghost" onClick={returnToPreviousStep}>
                <ArrowLeft data-icon="inline-start" aria-hidden="true" /> Back
              </Button>
            ) : <span className="lb-selection-hint">Choose your class, then select all that apply.</span>}
            {step < 3 ? (
              <Button type="button" onClick={continueToNextStep}>
                Continue <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            ) : (
              <Button type="button" onClick={createCareerReflection}>
                Explore possibilities <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            )}
          </div>
        </section>
      ) : (
        <>
          <div className="lb-results-topline">
            <div className="lb-results-title-wrap">
              <span className="lb-career-results-icon"><HeartHandshake aria-hidden="true" /></span>
              <div>
                <p className="lb-eyebrow">YOUR {level} CAREER EXPLORATION</p>
                <h2>Here are a few possibilities to try.</h2>
              </div>
            </div>
            <Button type="button" variant="outline" onClick={startAgain}>
              <RotateCcw data-icon="inline-start" aria-hidden="true" /> Change answers
            </Button>
          </div>

          <div className="lb-career-results-grid">
            {suggestions.map((career, index) => (
              <article key={career.id} className="lb-career-result-card">
                <div className="lb-career-card-topline">
                  <span className="lb-career-number">0{index + 1}</span>
                  <span className="lb-career-field">{career.field}</span>
                </div>
                <h3>{career.title}</h3>
                <p className="lb-career-description">{career.description}</p>
                <div className="lb-career-detail">
                  <span className="lb-career-detail-label">Subjects to explore</span>
                  <div className="lb-subject-tags">{career.subjects.map((subject) => <span key={subject}>{subject}</span>)}</div>
                </div>
                <div className="lb-career-detail">
                  <span className="lb-career-detail-label">Helpful skills</span>
                  <p>{career.skills.join(" · ")}</p>
                </div>
                <div className="lb-career-first-step"><Lightbulb aria-hidden="true" /><p>{career.nextStep}</p></div>
              </article>
            ))}
          </div>

          <section className="lb-career-process" aria-labelledby="career-process-title">
            <div className="lb-career-process-heading">
              <p className="lb-eyebrow">A SIMPLE PROCESS</p>
              <h2 id="career-process-title">Explore first. Decide with evidence.</h2>
              <p>Use these steps more than once as your interests and school experience grow.</p>
            </div>
            <ol className="lb-career-process-list">
              <li><strong>Notice</strong><span>What subjects, activities and problems make you curious?</span></li>
              <li><strong>Investigate</strong><span>What does the work involve day to day, and what skills does it use?</span></li>
              <li><strong>Try</strong><span>Test the interest with a small project, class activity or conversation.</span></li>
              <li><strong>Review</strong><span>What did you learn, and what would you like to explore next?</span></li>
            </ol>
          </section>

          {guidancePlan && (
            <section className="lb-career-plan" aria-labelledby="career-plan-title">
              <div className="lb-career-plan-heading">
                <span className="lb-career-plan-icon"><School aria-hidden="true" /></span>
                <div>
                  <p className="lb-eyebrow">YOUR {level} ACTION PLAN</p>
                  <h2 id="career-plan-title">{guidancePlan.heading}</h2>
                  <p>{guidancePlan.introduction}</p>
                </div>
              </div>
              <ol className="lb-career-plan-list">
                {guidancePlan.actions.map((action) => {
                  const completed = completedActions.includes(action.id)
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        className={`lb-career-action${completed ? " is-complete" : ""}`}
                        aria-pressed={completed}
                        onClick={() => {
                          setCompletedActions((current) => completed
                            ? current.filter((item) => item !== action.id)
                            : [...current, action.id])
                          setSaveMessage("")
                        }}
                      >
                        <span className="lb-career-action-check">{completed && <Check aria-hidden="true" />}</span>
                        <span className="lb-career-action-copy"><strong>{action.title}</strong><small>{action.description}</small></span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <p className="lb-career-plan-note">{guidancePlan.subjectNote}</p>
              <p className="lb-career-plan-progress" aria-live="polite">{completedActions.length} of {guidancePlan.actions.length} next steps marked done. Save your plan after making changes.</p>
            </section>
          )}

          <section className="lb-career-save-panel" aria-labelledby="career-save-title">
            <div>
              <p className="lb-eyebrow">KEEP YOUR PROGRESS</p>
              <h2 id="career-save-title">Save your career plan</h2>
              <p>{isAuthenticated ? "Your choices, reflection and completed next steps can be here when you return." : "Create an account before starting your plan so you can save your choices and next steps."}</p>
            </div>
            {isAuthenticated ? (
              <Button type="button" onClick={saveCareerPlan} disabled={savingPlan || loading}>
                {savingPlan ? "Saving plan" : hasSavedPlan ? "Update saved plan" : "Save my plan"}
              </Button>
            ) : (
              <div className="lb-career-save-links">
                <Link className="lb-account-action-link" href="/sign-up">Create an account to save</Link>
                <Link className="lb-inline-link" href="/sign-in">Already have an account?</Link>
              </div>
            )}
            {saveMessage && <p className="lb-form-status" role="status">{saveMessage}</p>}
            {saveError && <p className="lb-validation-message" role="alert">{saveError}</p>}
          </section>

          <section className="lb-career-pathway" aria-labelledby="pathway-title">
            <div className="lb-pathway-heading">
              <span className="lb-pathway-icon"><GraduationCap aria-hidden="true" /></span>
              <div><p className="lb-eyebrow">A PATHWAY TO EXPLORE</p><h2 id="pathway-title">There is more than one route.</h2></div>
            </div>
            <p>People reach careers through different routes, including university, polytechnic, college and vocational training. Your next step depends on your class and interests. Ask a teacher or counsellor to help you check the right subjects and current options; do not rely on a career suggestion alone.</p>
          </section>

          <section className="lb-coach-result lb-career-reflection" aria-labelledby="reflection-title" aria-live="polite">
            <div className="lb-coach-result-heading">
              <span className="lb-coach-icon"><Sparkles aria-hidden="true" /></span>
              <div><strong id="reflection-title">A guide for your next conversation</strong><span>{loading ? "Connecting your class and interests" : aiUnavailable ? "A general reflection" : "Ideas based on your choices"}</span></div>
            </div>
            {loading ? (
              <p className="lb-coach-loading"><LoaderCircle aria-hidden="true" className="lb-spin" /> Thinking through your choices…</p>
            ) : reflection ? (
              <p className="lb-coach-text">{reflection}</p>
            ) : (
              <div>
                <p className="lb-coach-text">Your choices can point in several directions. Start with one possibility that feels interesting, learn what the day-to-day work is like, and see whether the subjects and skills appeal to you.</p>
                {aiUnavailable && <p className="lb-coach-caveat">The AI reflection is temporarily unavailable. These career cards are a general starting point, not a test result.</p>}
              </div>
            )}
            {!loading && aiUnavailable && (
              <Button type="button" variant="ghost" className="lb-retry-button" onClick={createCareerReflection}>
                <Sparkles data-icon="inline-start" aria-hidden="true" /> Try the AI reflection again
              </Button>
            )}
          </section>
          <p className="lb-career-disclaimer"><BriefcaseBusiness aria-hidden="true" /> Career ideas are possibilities, not predictions or decisions. Talk them through with a trusted adult. Save this plan to your student account to return to it later.</p>
        </>
      )}
    </div>
  )
}
