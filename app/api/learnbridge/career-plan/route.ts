import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { careerPlans } from "@/lib/db/schema"
import { getSessionUser } from "@/lib/auth-session"
import {
  CAREER_ASPIRATIONS,
  CAREER_INTERESTS,
  CAREER_SUBJECTS,
  LEARNING_LEVELS,
  getCareerGuidancePlan,
  type LearningLevel,
} from "@/lib/learnbridge-content"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isStringList(value: unknown, allowed: Set<string>, minimum: number, maximum: number): value is string[] {
  return Array.isArray(value) && value.length >= minimum && value.length <= maximum &&
    value.every((item) => typeof item === "string" && allowed.has(item))
}

export async function PUT(request: Request) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Sign in to save your career plan." }, { status: 401 })

  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > 12_000) return NextResponse.json({ error: "This request is too large." }, { status: 413 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "The career plan could not be read." }, { status: 400 })
  }

  if (!isRecord(body) || typeof body.level !== "string" || !LEARNING_LEVELS.includes(body.level as LearningLevel)) {
    return NextResponse.json({ error: "Choose a valid class and career plan." }, { status: 400 })
  }

  const level = body.level as LearningLevel
  const allowedSubjects = new Set(CAREER_SUBJECTS)
  const allowedInterests = new Set(CAREER_INTERESTS.map((item) => item.id))
  const allowedAspirations = new Set(CAREER_ASPIRATIONS.map((item) => item.id))
  const allowedActions = new Set(getCareerGuidancePlan(level).actions.map((item) => item.id))
  const reflection = typeof body.reflection === "string" ? body.reflection.trim() : ""

  if (
    !isStringList(body.subjects, allowedSubjects, 1, CAREER_SUBJECTS.length) ||
    !isStringList(body.interests, allowedInterests, 1, CAREER_INTERESTS.length) ||
    !isStringList(body.aspirations, allowedAspirations, 1, CAREER_ASPIRATIONS.length) ||
    !isStringList(body.completedActions, allowedActions, 0, allowedActions.size) ||
    reflection.length > 5_000
  ) {
    return NextResponse.json({ error: "Check the career choices and try again." }, { status: 400 })
  }

  try {
    await db.insert(careerPlans)
      .values({
        userId: user.id,
        level,
        subjects: body.subjects,
        interests: body.interests as typeof CAREER_INTERESTS[number]["id"][],
        aspirations: body.aspirations as typeof CAREER_ASPIRATIONS[number]["id"][],
        completedActions: body.completedActions,
        reflection,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: careerPlans.userId,
        set: {
          level,
          subjects: body.subjects,
          interests: body.interests as typeof CAREER_INTERESTS[number]["id"][],
          aspirations: body.aspirations as typeof CAREER_ASPIRATIONS[number]["id"][],
          completedActions: body.completedActions,
          reflection,
          updatedAt: new Date(),
        },
      })

    return NextResponse.json({ saved: true })
  } catch (error) {
    console.error("[LearnBridge] Career plan save failed", error)
    return NextResponse.json({ error: "Your career plan could not be saved right now." }, { status: 503 })
  }
}
