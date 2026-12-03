import { randomUUID } from "node:crypto"
import { del, put } from "@vercel/blob"
import mammoth from "mammoth"
import { PDFParse } from "pdf-parse"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { curriculumDocuments } from "@/lib/db/schema"
import { getSessionUser } from "@/lib/auth-session"
import { LEARNING_LEVELS, type LearningLevel } from "@/lib/learnbridge-content"

export const runtime = "nodejs"

const MAX_FILE_BYTES = 4 * 1024 * 1024
const MAX_EXTRACTED_CHARACTERS = 20_000
const FILE_TYPES: Record<string, { contentType: string; extension: string }> = {
  pdf: { contentType: "application/pdf", extension: "pdf" },
  docx: { contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", extension: "docx" },
  txt: { contentType: "text/plain; charset=utf-8", extension: "txt" },
  md: { contentType: "text/markdown; charset=utf-8", extension: "md" },
}

async function extractText(extension: string, buffer: Buffer) {
  if (extension === "pdf") {
    if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") throw new Error("invalid pdf")
    const parser = new PDFParse({ data: new Uint8Array(buffer) })
    try {
      const result = await parser.getText({ first: 30 })
      return result.text
    } finally {
      await parser.destroy()
    }
  }

  if (extension === "docx") {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  }

  return new TextDecoder("utf-8").decode(buffer)
}

export async function POST(request: Request) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: "Sign in to add a syllabus or curriculum." }, { status: 401 })

  const contentLength = Number(request.headers.get("content-length") ?? 0)
  if (contentLength > MAX_FILE_BYTES + 128_000) {
    return NextResponse.json({ error: "Choose a file smaller than 4 MB." }, { status: 413 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: "Choose a syllabus file and try again." }, { status: 400 })
  }

  const file = formData.get("file")
  const level = formData.get("level")
  const subject = formData.get("subject")
  const requestedTitle = formData.get("title")

  if (
    !(file instanceof File) ||
    typeof level !== "string" || !LEARNING_LEVELS.includes(level as LearningLevel) ||
    typeof subject !== "string" || !subject.trim() || subject.trim().length > 80 ||
    (typeof requestedTitle === "string" && requestedTitle.trim().length > 100)
  ) {
    return NextResponse.json({ error: "Add a class, subject and syllabus file to continue." }, { status: 400 })
  }

  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    return NextResponse.json({ error: "Choose a file smaller than 4 MB." }, { status: 413 })
  }

  const extension = file.name.split(".").pop()?.toLowerCase() ?? ""
  const fileType = FILE_TYPES[extension]
  if (!fileType) {
    return NextResponse.json({ error: "Use a PDF, Word document, text file or Markdown file." }, { status: 415 })
  }

  const buffer = Buffer.from(await file.arrayBuffer())
  let extractedText = ""
  try {
    extractedText = (await extractText(extension, buffer))
      .replace(/\u0000/g, "")
      .replace(/[\t ]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
      .slice(0, MAX_EXTRACTED_CHARACTERS)
  } catch (error) {
    console.error("[LearnBridge] Curriculum extraction failed", error)
    return NextResponse.json({ error: "We could not read that file. Try a text-based PDF, DOCX or TXT file." }, { status: 422 })
  }

  if (extractedText.length < 40) {
    return NextResponse.json({ error: "There is not enough readable text in this file to make useful study material." }, { status: 422 })
  }

  const documentId = randomUUID()
  const originalName = file.name.replace(/[\r\n]/g, " ").slice(0, 255)
  const safeFilename = originalName.replace(/[^\p{L}\p{N}._-]+/gu, "-").slice(-100) || `curriculum.${fileType.extension}`
  const pathname = `learnbridge/curriculum/${documentId}/${safeFilename}`
  const title = typeof requestedTitle === "string" && requestedTitle.trim()
    ? requestedTitle.trim()
    : originalName.replace(/\.[^.]+$/, "").slice(0, 100)

  try {
    const blob = await put(pathname, file, {
      access: "private",
      contentType: fileType.contentType,
      addRandomSuffix: false,
    })

    try {
      await db.insert(curriculumDocuments).values({
        id: documentId,
        userId: user.id,
        level: level as LearningLevel,
        subject: subject.trim(),
        title,
        originalName,
        pathname: blob.pathname,
        contentType: fileType.contentType,
        byteSize: file.size,
        extractedText,
        createdAt: new Date(),
      })
    } catch (error) {
      await del(blob.pathname).catch((deleteError) => {
        console.error("[LearnBridge] Unattached curriculum blob cleanup failed", deleteError)
      })
      throw error
    }

    return NextResponse.json({
      document: {
        id: documentId,
        title,
        level,
        subject: subject.trim(),
        originalName,
        byteSize: file.size,
        createdAt: new Date().toISOString(),
      },
    }, { status: 201 })
  } catch (error) {
    console.error("[LearnBridge] Curriculum upload failed", error)
    return NextResponse.json({ error: "The syllabus could not be saved. Please try again." }, { status: 503 })
  }
}
