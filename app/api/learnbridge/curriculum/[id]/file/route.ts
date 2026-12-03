import { get } from "@vercel/blob"
import { NextRequest, NextResponse } from "next/server"
import { and, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { curriculumDocuments } from "@/lib/db/schema"
import { getSessionUser } from "@/lib/auth-session"

type RouteContext = { params: Promise<{ id: string }> }

export async function GET(request: NextRequest, context: RouteContext) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Sign in to access this syllabus." }, { status: 401 })

  const { id } = await context.params
  if (!id || id.length > 80) return NextResponse.json({ error: "Syllabus not found." }, { status: 404 })

  try {
    const [document] = await db.select({ pathname: curriculumDocuments.pathname, contentType: curriculumDocuments.contentType, originalName: curriculumDocuments.originalName })
      .from(curriculumDocuments)
      .where(and(eq(curriculumDocuments.id, id), eq(curriculumDocuments.userId, user.id)))
      .limit(1)
    if (!document) return NextResponse.json({ error: "Syllabus not found." }, { status: 404 })

    const blob = await get(document.pathname, { access: "private" })
    if (!blob || blob.statusCode !== 200) return NextResponse.json({ error: "Syllabus file not found." }, { status: 404 })

    const safeName = document.originalName.replace(/[\r\n"\\]/g, "_")
    return new Response(blob.stream, {
      headers: {
        "Content-Type": document.contentType,
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        ETag: blob.blob.etag,
      },
    })
  } catch (error) {
    console.error("[LearnBridge] Curriculum download failed", error)
    return NextResponse.json({ error: "The syllabus file could not be opened." }, { status: 503 })
  }
}
