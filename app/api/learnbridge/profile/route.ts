import { NextResponse } from "next/server"
import { eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { studentProfiles } from "@/lib/db/schema"
import { getSessionUser } from "@/lib/auth-session"
import { LEARNING_LEVELS, type LearningLevel } from "@/lib/learnbridge-content"

export async function PATCH(request: Request) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Sign in to save your student profile." }, { status: 401 })

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Choose a valid class level." }, { status: 400 })
  }

  if (
    typeof body !== "object" || body === null || Array.isArray(body) ||
    typeof (body as Record<string, unknown>).level !== "string" ||
    !LEARNING_LEVELS.includes((body as { level: LearningLevel }).level)
  ) {
    return NextResponse.json({ error: "Choose a class from JSS1 through SS3." }, { status: 400 })
  }

  const level = (body as { level: LearningLevel }).level
  try {
    await db.insert(studentProfiles)
      .values({ userId: user.id, level, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: studentProfiles.userId,
        set: { level, updatedAt: new Date() },
      })
    return NextResponse.json({ level })
  } catch (error) {
    console.error("[LearnBridge] Student profile save failed", error)
    return NextResponse.json({ error: "Your profile could not be saved right now." }, { status: 503 })
  }
}
