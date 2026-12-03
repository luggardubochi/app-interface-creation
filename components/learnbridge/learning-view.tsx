"use client"

import { useMemo, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  CircleHelp,
  Lightbulb,
  LoaderCircle,
  RotateCcw,
  Sparkles,
  Target,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { LEARNING_LEVELS, LEARNING_TOPICS, QUIZ_BANK, type LearningLevel, type TopicId } from "@/lib/learnbridge-content"

type CoachResponse = { text?: string; error?: string }

export function LearningView() {
  const [topicId, setTopicId] = useState<TopicId | null>(null)
  const [levelId, setLevelId] = useState<LearningLevel>("JSS1")
  const [subjectFilter, setSubjectFilter] = useState("All subjects")
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [coachText, setCoachText] = useState("")
  const [coachLoading, setCoachLoading] = useState(false)
  const [coachError, setCoachError] = useState(false)

  const questions = topicId ? QUIZ_BANK[topicId] : []
  const topic = LEARNING_TOPICS.find((item) => item.id === topicId)
  const availableSubjects = Array.from(new Set(
    LEARNING_TOPICS.filter((item) => item.levels.includes(levelId)).map((item) => item.subject),
  ))
  const visibleTopics = LEARNING_TOPICS.filter(
    (item) => item.levels.includes(levelId) && (subjectFilter === "All subjects" || item.subject === subjectFilter),
  )
  const question = questions[questionIndex]
  const score = useMemo(
    () => questions.reduce((total, item, index) => total + (answers[index] === item.answerIndex ? 1 : 0), 0),
    [answers, questions],
  )
  const progress = questions.length ? ((questionIndex + (showFeedback ? 1 : 0)) / questions.length) * 100 : 0

  function beginTopic(nextTopicId: TopicId) {
    window.scrollTo({ top: 0, behavior: "instant" })
    setTopicId(nextTopicId)
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswers([])
    setShowFeedback(false)
    setCoachText("")
    setCoachError(false)
  }

  function returnToTopics() {
    window.scrollTo({ top: 0, behavior: "instant" })
    setTopicId(null)
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswers([])
    setShowFeedback(false)
    setCoachText("")
    setCoachError(false)
  }

  function checkAnswer() {
    if (selectedOption === null) return
    setAnswers((previous) => [...previous.slice(0, questionIndex), selectedOption])
    setShowFeedback(true)
  }

  function continueQuiz() {
    if (questionIndex === questions.length - 1) {
      setQuestionIndex(questions.length)
      return
    }
    setQuestionIndex((index) => index + 1)
    setSelectedOption(null)
    setShowFeedback(false)
  }

  async function buildRevisionPlan() {
    if (!topicId || answers.length !== questions.length) return
    setCoachLoading(true)
    setCoachError(false)
    try {
      const response = await fetch("/api/learnbridge/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "learning", topicId, levelId, answers }),
      })
      const data = (await response.json()) as CoachResponse
      if (!response.ok || !data.text) throw new Error(data.error || "The learning guide is unavailable.")
      setCoachText(data.text)
    } catch {
      setCoachError(true)
      setCoachText(
        `You completed the ${topic?.title.toLowerCase()} check with ${score} out of ${questions.length}. Choose one worked example above to review, then try explaining each step in your own words. A teacher can help you check a new practice question.`,
      )
    } finally {
      setCoachLoading(false)
    }
  }

  return (
    <div className="lb-page lb-learning-page">
      {!topicId ? (
        <>
          <header className="lb-page-heading">
            <div>
              <p className="lb-eyebrow">LEARNING SUPPORT · JSS1–SS3</p>
              <h1>Build confidence, one topic at a time<span className="lb-greeting-dot">.</span></h1>
              <p className="lb-page-intro">Choose your class and a school subject, then try a short, friendly topic check.</p>
            </div>
            <span className="lb-demo-pill"><span /> No grades, just guidance</span>
          </header>

          <section className="lb-topic-intro" aria-label="About the practice checks">
            <div className="lb-topic-intro-icon"><BookOpenCheck aria-hidden="true" /></div>
            <div>
              <strong>Small steps. Clear explanations.</strong>
              <p>Review a worked explanation after every answer, then ask LearnBridge for a revision plan based on your class and topic.</p>
            </div>
          </section>

          <section className="lb-section lb-topic-section" aria-labelledby="topic-heading">
            <div className="lb-section-heading">
              <div>
                <p className="lb-eyebrow">PRACTICE LIBRARY · JSS1–SS3</p>
                <h2 id="topic-heading">Find a topic to practise</h2>
              </div>
              <span className="lb-topic-count">{visibleTopics.length} topics · 5 questions each</span>
            </div>
            <div className="lb-learning-filters">
              <label className="lb-learning-filter" htmlFor="learning-level">
                <span>Class level</span>
                <select
                  id="learning-level"
                  value={levelId}
                  onChange={(event) => {
                    setLevelId(event.target.value as LearningLevel)
                    setSubjectFilter("All subjects")
                  }}
                >
                  {LEARNING_LEVELS.map((level) => <option key={level} value={level}>{level.startsWith("JSS") ? `JSS ${level.slice(3)}` : `SS ${level.slice(2)}`}</option>)}
                </select>
              </label>
              <label className="lb-learning-filter" htmlFor="learning-subject">
                <span>Subject</span>
                <select id="learning-subject" value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)}>
                  <option>All subjects</option>
                  {availableSubjects.map((subject) => <option key={subject}>{subject}</option>)}
                </select>
              </label>
            </div>
            <div className="lb-topic-grid">
              {visibleTopics.map((item, index) => (
                <button key={item.id} type="button" className="lb-topic-card" onClick={() => beginTopic(item.id)}>
                  <span className={`lb-topic-index lb-topic-index-${(index % 2) + 1}`}>{String(index + 1).padStart(2, "0")}</span>
                  <span className="lb-topic-card-title">{item.title}</span>
                  <span className="lb-topic-card-subject">{item.subject}</span>
                  <span className="lb-topic-card-description">{item.description}</span>
                  <span className="lb-topic-card-bottom">{item.focus}<ArrowRight aria-hidden="true" /></span>
                </button>
              ))}
            </div>
          </section>

          <div className="lb-content-note">
            <CircleHelp aria-hidden="true" />
            <p>These practice questions are a learning aid, not an official exam or a measure of ability. Check your school&apos;s syllabus with a teacher.</p>
          </div>
        </>
      ) : question ? (
        <>
          <div className="lb-flow-topline">
            <Button type="button" variant="ghost" className="lb-back-button" onClick={returnToTopics}>
              <ArrowLeft data-icon="inline-start" aria-hidden="true" /> All topics
            </Button>
            <span className="lb-flow-label">{topic?.title}</span>
          </div>

          <section className="lb-quiz-card" aria-labelledby="quiz-question-title">
            <div className="lb-quiz-progress-row">
              <div>
                <p className="lb-eyebrow">A FRIENDLY CHECK</p>
                <p className="lb-quiz-count">Question {questionIndex + 1} <span>of {questions.length}</span></p>
              </div>
              <span className="lb-quiz-time"><Target aria-hidden="true" /> Take your time</span>
            </div>
            <div className="lb-progress-track" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
              <span style={{ width: `${progress}%` }} />
            </div>

            <h2 id="quiz-question-title" className="lb-question-title">{question.prompt}</h2>
            <div className="lb-answer-grid" role="group" aria-label="Choose one answer">
              {question.options.map((option, index) => {
                const isSelected = selectedOption === index
                const isCorrectAnswer = showFeedback && question.answerIndex === index
                const isWrongSelection = showFeedback && isSelected && index !== question.answerIndex
                return (
                  <button
                    key={option}
                    type="button"
                    className={`lb-answer-option${isSelected ? " is-selected" : ""}${isCorrectAnswer ? " is-correct" : ""}${isWrongSelection ? " is-incorrect" : ""}`}
                    aria-pressed={isSelected}
                    disabled={showFeedback}
                    onClick={() => setSelectedOption(index)}
                  >
                    <span className="lb-answer-letter">{String.fromCharCode(65 + index)}</span>
                    <span>{option}</span>
                    {isCorrectAnswer && <Check aria-hidden="true" className="lb-answer-check" />}
                    {isWrongSelection && <X aria-hidden="true" className="lb-answer-check" />}
                  </button>
                )
              })}
            </div>

            {showFeedback && (
              <div className={`lb-answer-feedback${selectedOption === question.answerIndex ? " is-positive" : " is-supportive"}`} role="status" aria-live="polite">
                {selectedOption === question.answerIndex ? <CheckCircle2 aria-hidden="true" /> : <Lightbulb aria-hidden="true" />}
                <div>
                  <strong>{selectedOption === question.answerIndex ? "That is right. Nice thinking." : "Good try. Let's work it through."}</strong>
                  <p>{question.explanation}</p>
                </div>
              </div>
            )}

            <div className="lb-quiz-actions">
              <span className="lb-quiz-encouragement">{showFeedback ? "Ready when you are." : "Choose the answer that feels right."}</span>
              {!showFeedback ? (
                <Button type="button" onClick={checkAnswer} disabled={selectedOption === null}>
                  Check answer <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              ) : (
                <Button type="button" onClick={continueQuiz}>
                  {questionIndex === questions.length - 1 ? "See my results" : "Next question"}
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
              )}
            </div>
          </section>
          <p className="lb-privacy-inline"><CircleHelp aria-hidden="true" /> Your answers are used only for this demo session and are not saved.</p>
        </>
      ) : (
        <>
          <div className="lb-flow-topline">
            <Button type="button" variant="ghost" className="lb-back-button" onClick={returnToTopics}>
              <ArrowLeft data-icon="inline-start" aria-hidden="true" /> Choose another topic
            </Button>
            <span className="lb-flow-label">{topic?.title}</span>
          </div>

          <section className="lb-results-card" aria-labelledby="results-title">
            <div className="lb-results-score">
              <span className="lb-results-icon"><CheckCircle2 aria-hidden="true" /></span>
              <p className="lb-eyebrow">YOUR CHECK-IN</p>
              <h1 id="results-title">{score}<span> / {questions.length}</span></h1>
              <p>questions answered correctly</p>
            </div>
            <div className="lb-results-copy">
              <p className="lb-eyebrow">A PLACE TO CONTINUE</p>
              <h2>{score === questions.length ? "A strong set of answers." : "Every question is a chance to learn."}</h2>
              <p>This short activity is only a starting point. Review any worked examples that were useful, and ask a teacher if something still feels unclear.</p>
              <Button type="button" variant="outline" onClick={returnToTopics}>
                <RotateCcw data-icon="inline-start" aria-hidden="true" /> Try another topic
              </Button>
            </div>
          </section>

          <section className="lb-revision-section" aria-labelledby="revision-heading">
            <div className="lb-section-heading">
              <div>
                <p className="lb-eyebrow">YOUR NEXT SMALL STEP</p>
                <h2 id="revision-heading">Make a revision plan</h2>
              </div>
              {!coachText && (
                <Button type="button" onClick={buildRevisionPlan} disabled={coachLoading}>
                  {coachLoading ? <LoaderCircle data-icon="inline-start" className="lb-spin" aria-hidden="true" /> : <Sparkles data-icon="inline-start" aria-hidden="true" />}
                  {coachLoading ? "Making your plan" : "Ask LearnBridge"}
                </Button>
              )}
            </div>
            {coachText ? (
              <article className="lb-coach-result" aria-live="polite">
                <div className="lb-coach-result-heading">
                  <span className="lb-coach-icon"><Sparkles aria-hidden="true" /></span>
                  <div><strong>LearnBridge learning guide</strong><span>{coachError ? "A general sample plan" : "Based on this check-in"}</span></div>
                </div>
                <p className="lb-coach-text">{coachText}</p>
                {coachError && <p className="lb-coach-caveat">The AI guide is temporarily unavailable. This general plan does not replace a teacher&apos;s advice.</p>}
                <Button type="button" variant="ghost" className="lb-retry-button" onClick={buildRevisionPlan} disabled={coachLoading}>
                  {coachLoading ? <LoaderCircle data-icon="inline-start" className="lb-spin" aria-hidden="true" /> : <RotateCcw data-icon="inline-start" aria-hidden="true" />}
                  {coachLoading ? "Trying again" : "Try the AI guide again"}
                </Button>
              </article>
            ) : (
              <article className="lb-revision-prompt">
                <div className="lb-revision-prompt-icon"><Lightbulb aria-hidden="true" /></div>
                <div>
                  <strong>A helpful plan, not a label.</strong>
                  <p>Get a short explanation of what to practise next and one extra question to try.</p>
                </div>
              </article>
            )}
          </section>
          <p className="lb-privacy-inline"><CircleHelp aria-hidden="true" /> The guide receives your topic and answer choices, not your name. It may make mistakes.</p>
        </>
      )}
    </div>
  )
}
