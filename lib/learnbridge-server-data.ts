import { desc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { careerPlans, curriculumDocuments, studentProfiles, studyMaterials } from "@/lib/db/schema"
import { LEARNING_LEVELS, type LearningLevel, type CareerInterestId, type CareerAspirationId } from "@/lib/learnbridge-content"
import type { CurriculumDocumentSummary, SavedCareerPlan, StudentWorkspaceData, StudyMaterialSummary } from "@/lib/learnbridge-types"

function isLearningLevel(value: string | null | undefined): value is LearningLevel {
  return Boolean(value && LEARNING_LEVELS.includes(value as LearningLevel))
}

export async function loadStudentWorkspace(userId: string): Promise<StudentWorkspaceData> {
  const [profiles, plans, documentRows, materialRows] = await Promise.all([
    db.select({ level: studentProfiles.level })
      .from(studentProfiles)
      .where(eq(studentProfiles.userId, userId))
      .limit(1),
    db.select({
      level: careerPlans.level,
      subjects: careerPlans.subjects,
      interests: careerPlans.interests,
      aspirations: careerPlans.aspirations,
      completedActions: careerPlans.completedActions,
      reflection: careerPlans.reflection,
      updatedAt: careerPlans.updatedAt,
    })
      .from(careerPlans)
      .where(eq(careerPlans.userId, userId))
      .limit(1),
    db.select({
      id: curriculumDocuments.id,
      title: curriculumDocuments.title,
      level: curriculumDocuments.level,
      subject: curriculumDocuments.subject,
      originalName: curriculumDocuments.originalName,
      byteSize: curriculumDocuments.byteSize,
      createdAt: curriculumDocuments.createdAt,
    })
      .from(curriculumDocuments)
      .where(eq(curriculumDocuments.userId, userId))
      .orderBy(desc(curriculumDocuments.createdAt))
      .limit(20),
    db.select({
      id: studyMaterials.id,
      documentId: studyMaterials.documentId,
      kind: studyMaterials.kind,
      title: studyMaterials.title,
      content: studyMaterials.content,
      createdAt: studyMaterials.createdAt,
    })
      .from(studyMaterials)
      .where(eq(studyMaterials.userId, userId))
      .orderBy(desc(studyMaterials.createdAt))
      .limit(30),
  ])

  const profileLevel = profiles[0]?.level
  const plan = plans[0]
  const careerPlan: SavedCareerPlan | null = plan && isLearningLevel(plan.level)
    ? {
        level: plan.level,
        subjects: plan.subjects,
        interests: plan.interests as CareerInterestId[],
        aspirations: plan.aspirations as CareerAspirationId[],
        completedActions: plan.completedActions,
        reflection: plan.reflection,
        updatedAt: plan.updatedAt.toISOString(),
      }
    : null

  return {
    profile: { level: isLearningLevel(profileLevel) ? profileLevel : null },
    careerPlan,
    documents: documentRows
      .filter((item): item is typeof item & { level: LearningLevel } => isLearningLevel(item.level))
      .map((item): CurriculumDocumentSummary => ({
        ...item,
        level: item.level,
        createdAt: item.createdAt.toISOString(),
      })),
    materials: materialRows.map((item): StudyMaterialSummary => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
  }
}
