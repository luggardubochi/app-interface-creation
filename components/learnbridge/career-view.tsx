"use client"

import { useMemo, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Compass,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  LoaderCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  CAREER_ASPIRATIONS,
  CAREER_INTERESTS,
  CAREER_SUBJECTS,
  getCareerSuggestions,
  type CareerAspirationId,
  type CareerInterestId,
} from "@/lib/learnbridge-content"

type CareerCoachResponse = { text?: string; error?: string }
type Step = 0 | 1 | 2 | 3

export function CareerView() {
  const [step, setStep] = useState<Step>(0)
  const [subjects, setSubjects] = useState<string[]>([])
  const [interests, setInterests] = useState<CareerInterestId[]>([])
  const [aspirations, setAspirations] = useState<CareerAspirationId[]>([])
  const [validationMessage, setValidationMessage] = useState("")
  const [reflection, setReflection] = useState("")
  const [loading, setLoading] = useState(false)
  const [aiUnavailable, setAiUnavailable] = useState(false)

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
    const hasSelection = step === 0 ? subjects.length > 0 : step === 1 ? interests.length > 0 : aspirations.length > 0
    if (!hasSelection) {
      setValidationMessage("Choose at least one option to continue.")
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
    setSubjects([])
    setInterests([])
    setAspirations([])
    setValidationMessage("")
    setReflection("")
    setAiUnavailable(false)
  }

  async function createCareerReflection() {
    setStep(3)
    setLoading(true)
    setAiUnavailable(false)
    try {
      const response = await fetch("/api/learnbridge/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "career", subjects, interests, aspirations }),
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

  const progress = step === 3 ? 100 : ((step + 1) / 3) * 100

  return (
    <div className="lb-page lb-career-page">
      <header className="lb-page-heading">
        <div>
          <p className="lb-eyebrow">CAREER DISCOVERY</p>
          <h1>Follow your curiosity<span className="lb-greeting-dot">.</span></h1>
          <p className="lb-page-intro">A few thoughtful questions can help you find new paths to explore.</p>
        </div>
        <span className="lb-demo-pill"><span /> Ideas, not a test result</span>
      </header>

      {step < 3 ? (
        <section className="lb-career-flow" aria-labelledby="career-step-title">
          <div className="lb-career-flow-heading">
            <div className="lb-career-flow-mark"><Compass aria-hidden="true" /></div>
            <div className="lb-career-flow-copy">
              <p className="lb-eyebrow">STEP {step + 1} OF 3</p>
              <h2 id="career-step-title">
                {step === 0 && "Which school subjects do you enjoy?"}
                {step === 1 && "What do you like doing?"}
                {step === 2 && "What would you like to help make possible?"}
              </h2>
              <p>
                {step === 0 && "Choose any that feel interesting to you. There are no right answers."}
                {step === 1 && "Pick the activities that sound most like you, even if you are still learning about them."}
                {step === 2 && "Select the kind of difference that feels meaningful to explore."}
              </p>
            </div>
          </div>
          <div className="lb-progress-track lb-career-progress" role="progressbar" aria-label="Career discovery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
            <span style={{ width: `${progress}%` }} />
          </div>

          {step === 0 && (
            <div className="lb-selection-grid lb-subject-grid" role="group" aria-label="Favourite school subjects">
              {CAREER_SUBJECTS.map((subject) => {
                const selected = subjects.includes(subject)
                return (
                  <button key={subject} type="button" className={`lb-choice-card${selected ? " is-selected" : ""}`} aria-pressed={selected} onClick={() => toggleSubject(subject)}>
                    <span className="lb-choice-check">{selected && <Check aria-hidden="true" />}</span>
                    <span>{subject}</span>
                  </button>
                )
              })}
            </div>
          )}

          {step === 1 && (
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

          {step === 2 && (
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
            ) : <span className="lb-selection-hint">You can choose more than one.</span>}
            {step < 2 ? (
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
                <p className="lb-eyebrow">YOUR CAREER EXPLORATION</p>
                <h2>Here are a few possibilities.</h2>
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

          <section className="lb-career-pathway" aria-labelledby="pathway-title">
            <div className="lb-pathway-heading">
              <span className="lb-pathway-icon"><GraduationCap aria-hidden="true" /></span>
              <div><p className="lb-eyebrow">A PATHWAY TO EXPLORE</p><h2 id="pathway-title">There is more than one route.</h2></div>
            </div>
            <p>As you learn more, ask a teacher or counsellor about subject choices and routes that could fit. Depending on the career, people may explore university, polytechnic, college or vocational training. Entry requirements can change, so check with the school and institution.</p>
          </section>

          <section className="lb-coach-result lb-career-reflection" aria-labelledby="reflection-title" aria-live="polite">
            <div className="lb-coach-result-heading">
              <span className="lb-coach-icon"><Sparkles aria-hidden="true" /></span>
              <div><strong id="reflection-title">CareerGuide reflection</strong><span>{loading ? "Connecting your interests to ideas" : aiUnavailable ? "A general reflection" : "Ideas based on your choices"}</span></div>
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
          <p className="lb-career-disclaimer"><BriefcaseBusiness aria-hidden="true" /> Career ideas are possibilities, not predictions or decisions. Talk them over with a trusted adult.</p>
        </>
      )}
    </div>
  )
}
