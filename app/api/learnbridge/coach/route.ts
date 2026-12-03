import { generateText } from "ai"
import { NextResponse } from "next/server"
import {
  CAREER_ASPIRATIONS,
  CAREER_INTERESTS,
  CAREER_SUBJECTS,
  LEARNING_LEVELS,
  LEARNING_TOPICS,
  QUIZ_BANK,
  type CareerAspirationId,
  type CareerInterestId,
  type LearningLevel,
  type TopicId,
} from "@/lib/learnbridge-content"

const MODEL = "google/gemini-3.8-flash"
const allowedTopicIds = new Set(LEARNING_TOPICS.map((topic) => topic.id))
const allowedSubjects = new Set<string>(CAREER_SUBJECTS)
const allowedInterests = new Set<string>(CAREER_INTERESTS.map((interest) => interest.id))
const allowedAspirations = new Set<string>(CAREER_ASPIRATIONS.map((aspiration) => aspiration.id))

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isAllowedStringArray(value: unknown, allowed: Set<string>, maximum: number): value is string[] {
  return Array.isArray(value) && value.length > 0 && value.length <= maximum && value.every((item) => typeof item === "string" && allowed.has(item))
}

function makeLearningPrompt(topicId: TopicId, levelId: LearningLevel, answers: number[]) {
  const questions = QUIZ_BANK[topicId]
  const topic = LEARNING_TOPICS.find((item) => item.id === topicId)
  const topicTitle = topic?.title ?? "the selected topic"
  const subject = topic?.subject ?? "the selected subject"
  const correctCount = answers.reduce((total, answer, index) => total + (answer === questions[index].answerIndex ? 1 : 0), 0)
  const missed = questions
    .map((question, index) => ({ question, answer: answers[index], index }))
    .filter(({ question, answer }) => question.answerIndex !== answer)

  return {
    correctCount,
    prompt: [
      `A ${levelId} learner completed a ${questions.length}-question ${topicTitle} check in ${subject}. The verified score is ${correctCount} out of ${questions.length}; do not change it.`,
      missed.length
        ? `For any missed questions, use only these checked explanations:\n${missed.map(({ question, index }) => `${index + 1}. ${question.prompt} Correct explanation: ${question.explanation}`).join("\n")}`
        : "All five answers were correct. Do not invent a weak area.",
      "Write a short, warm revision plan in simple English. Celebrate effort without judging ability. Give two small next steps, explain a missed idea only when provided above, and end with one similar practice question without its answer. Do not claim the learner has mastered or failed a topic. Do not ask for personal details.",
    ].join("\n\n"),
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > 8_192) {
    return NextResponse.json({ error: "This request is too large." }, { status: 413 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Please try again with a valid request." }, { status: 400 })
  }

  if (!isRecord(body) || typeof body.kind !== "string") {
    return NextResponse.json({ error: "Choose a learning or career activity." }, { status: 400 })
  }

  if (body.kind === "learning") {
    const topicId = typeof body.topicId === "string" && allowedTopicIds.has(body.topicId as TopicId)
      ? body.topicId as TopicId
      : null
    const learningTopic = topicId ? LEARNING_TOPICS.find((item) => item.id === topicId) : undefined
    const levelId = typeof body.levelId === "string" && LEARNING_LEVELS.includes(body.levelId as LearningLevel)
      ? body.levelId as LearningLevel
      : null
    const questions = topicId ? QUIZ_BANK[topicId] : []

    if (
      !topicId ||
      !learningTopic ||
      !levelId ||
      !learningTopic.levels.includes(levelId) ||
      !Array.isArray(body.answers) ||
      body.answers.length !== questions.length ||
      !body.answers.every((answer, index) => Number.isInteger(answer) && answer >= 0 && answer < questions[index].options.length)
    ) {
      return NextResponse.json({ error: "The learning check could not be verified." }, { status: 400 })
    }

    const { correctCount, prompt } = makeLearningPrompt(topicId, levelId, body.answers as number[])

    try {
      const result = await generateText({
        model: MODEL,
        system: "You are LearnBridge Learning Assistant, a patient study helper for secondary school students in Nigeria. Use clear, age-appropriate language, short paragraphs, and encouraging feedback. A quiz is practice, not a grade or a measure of a learner's ability. Never invent scores, checked answers, curriculum facts, or a student's strengths. If a detail is uncertain, say so and suggest asking a teacher. Do not request personal information.",
        prompt,
        maxOutputTokens: 360,
        temperature: 0.35,
        timeout: { totalMs: 20_000 },
      })
      return NextResponse.json({ text: result.text, score: correctCount })
    } catch (error) {
      console.error("[LearnBridge] Learning guide request failed", error)
      return NextResponse.json({ error: "The learning guide is temporarily unavailable." }, { status: 503 })
    }
  }

  if (body.kind === "career") {
    const level = typeof body.level === "string" && LEARNING_LEVELS.includes(body.level as LearningLevel)
      ? body.level as LearningLevel
      : null

    if (
      !level ||
      !isAllowedStringArray(body.subjects, allowedSubjects, CAREER_SUBJECTS.length) ||
      !isAllowedStringArray(body.interests, allowedInterests, CAREER_INTERESTS.length) ||
      !isAllowedStringArray(body.aspirations, allowedAspirations, CAREER_ASPIRATIONS.length)
    ) {
      return NextResponse.json({ error: "Choose your class and at least one option in each career section." }, { status: 400 })
    }

    const subjectLabels = body.subjects as string[]
    const interestLabels = CAREER_INTERESTS.filter((item) => (body.interests as string[]).includes(item.id)).map((item) => item.label)
    const aspirationLabels = CAREER_ASPIRATIONS.filter((item) => (body.aspirations as string[]).includes(item.id)).map((item) => item.label)

    try {
      const result = await generateText({
        model: MODEL,
        system: "You are LearnBridge CareerGuide, a supportive career exploration helper for secondary school students in Nigeria, from JSS1 through SS3. Use simple, respectful, age-appropriate language. Avoid stereotypes, certainty, rankings, or high-stakes advice. Career ideas are possibilities, never a test result or a single destiny. Connect suggestions only to the learner's selected interests and subjects. Give practical, low-cost activities the learner can safely do at school or discuss with a trusted adult. For subject choices and education routes, remind the learner to verify current options with their school, a trusted adult, and official institution sources. Never invent admission requirements, fees, guaranteed outcomes, or licensing details. Never ask for personal information.",
        prompt: `The learner is in ${level}. They selected these subjects: ${subjectLabels.join(", ")}. They enjoy: ${interestLabels.join(", ")}. They hope to: ${aspirationLabels.join(", ")}.\n\nSuggest three varied career possibilities and briefly explain how each could connect to their choices. Then guide them through a practical next step appropriate for ${level}: give one small activity to try, one question to ask a teacher or counsellor, and one way to learn more about a career or training route. Use short bullets and everyday language. Make clear that the student can change direction as they learn. Never give exact admission requirements or promise that a path is right for them.`,
        maxOutputTokens: 600,
        temperature: 0.4,
        timeout: { totalMs: 20_000 },
      })
      return NextResponse.json({ text: result.text })
    } catch (error) {
      console.error("[LearnBridge] Career guide request failed", error)
      return NextResponse.json({ error: "The career reflection is temporarily unavailable." }, { status: 503 })
    }
  }

  return NextResponse.json({ error: "Choose a learning or career activity." }, { status: 400 })
}
