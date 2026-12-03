import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { AccountView } from "@/components/auth/account-view"
import { getSessionUser } from "@/lib/auth-session"
import { loadStudentWorkspace } from "@/lib/learnbridge-server-data"

export const metadata: Metadata = { title: "Student account | LearnBridge AI" }

export default async function AccountPage() {
  const user = await getSessionUser()
  if (!user) redirect("/sign-in")

  const workspace = await loadStudentWorkspace(user.id)
  return <AccountView user={{ id: user.id, name: user.name, email: user.email }} workspace={workspace} />
}
