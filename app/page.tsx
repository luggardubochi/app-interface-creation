import { LearnBridgeApp } from "@/components/learnbridge/learnbridge-app"
import { getSessionUser } from "@/lib/auth-session"
import { loadStudentWorkspace } from "@/lib/learnbridge-server-data"
import type { StudentWorkspaceData } from "@/lib/learnbridge-types"

type PageProps = { searchParams: Promise<{ section?: string }> }

export default async function Page({ searchParams }: PageProps) {
  const [identity, params] = await Promise.all([getSessionUser(), searchParams])
  const workspace: StudentWorkspaceData = identity
    ? await loadStudentWorkspace(identity.id)
    : { profile: { level: null }, careerPlan: null, documents: [], materials: [] }
  const initialSection = params.section === "learning" || params.section === "career" || params.section === "study"
    ? params.section
    : "overview"

  return (
    <LearnBridgeApp
      identity={identity ? { id: identity.id, name: identity.name, email: identity.email } : null}
      workspace={workspace}
      initialSection={initialSection}
    />
  )
}

