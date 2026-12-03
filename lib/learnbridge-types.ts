import type { CareerAspirationId, CareerInterestId, LearningLevel } from "@/lib/learnbridge-content"

export type StudyMaterialKind = "notes" | "questions"

export type StudentIdentity = {
  id: string
  name: string
  email: string
}

export type StudentProfileSummary = {
  level: LearningLevel | null
}

export type SavedCareerPlan = {
  level: LearningLevel
  subjects: string[]
  interests: CareerInterestId[]
  aspirations: CareerAspirationId[]
  completedActions: string[]
  reflection: string
  updatedAt: string
}

export type CurriculumDocumentSummary = {
  id: string
  title: string
  level: LearningLevel
  subject: string
  originalName: string
  byteSize: number
  createdAt: string
}

export type StudyMaterialSummary = {
  id: string
  documentId: string
  kind: StudyMaterialKind
  title: string
  content: string
  createdAt: string
}

export type StudentWorkspaceData = {
  profile: StudentProfileSummary
  careerPlan: SavedCareerPlan | null
  documents: CurriculumDocumentSummary[]
  materials: StudyMaterialSummary[]
}
