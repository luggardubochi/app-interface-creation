import { del } from "@vercel/blob"
import { NextResponse } from "next/server"
import { and, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { curriculumDocuments, studyMaterials } from "@/lib/db/schema"
import { getSessionUser } from "@/lib/auth-session"

type RouteContext = { params: Promise<{ id: string }> }

export async function DELETE(_request: Request, context: RouteContext) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Sign in to manage your syllabus files." }, { status: 401 })

  const { id } = await context.params
  if (!id || id.length > 80) return NextResponse.json({ error: "Syllabus not found." }, { status: 404 })

  try {
    const [document] = await db.select({ id: curriculumDocuments.id, pathname: curriculumDocuments.pathname })
      .from(curriculumDocuments)
      .where(and(eq(curriculumDocuments.id, id), eq(curriculumDocuments.userId, user.id)))
      .limit(1)
    if (!document) return NextResponse.json({ error: "Syllabus not found." }, { status: 404 })

    await del(document.pathname)
    await db.delete(studyMaterials)
      .where(and(eq(studyMaterials.documentId, document.id), eq(studyMaterials.userId, user.id)))
    await db.delete(curriculumDocuments)
      .where(and(eq(curriculumDocuments.id, document.id), eq(curriculumDocuments.userId, user.id)))

    return NextResponse.json({ deleted: true })
  } catch (error) {
    console.error("[LearnBridge] Curriculum delete failed", error)
    return NextResponse.json({ error: "The syllabus could not be removed right now." }, { status: 503 })
  }
}
