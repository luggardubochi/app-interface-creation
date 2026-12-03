import Link from "next/link"
import { BookOpenCheck } from "lucide-react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { AuthForm } from "@/components/auth/auth-form"
import { auth } from "@/lib/auth"

export const metadata: Metadata = { title: "Sign in | LearnBridge AI" }

export default async function SignInPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect("/account")

  return (
    <main className="lb-auth-page">
      <Link className="lb-auth-brand" href="/" aria-label="LearnBridge AI home">
        <span className="lb-brand-mark"><BookOpenCheck aria-hidden="true" /></span>
        <span className="lb-brand-wordmark">learnbridge<span>AI</span></span>
      </Link>
      <AuthForm mode="sign-in" />
      <Link className="lb-auth-home-link" href="/">Back to learning space</Link>
    </main>
  )
}
