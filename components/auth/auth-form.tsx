"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const isSignUp = mode === "sign-up"

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setPending(true)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password })

      if (result.error) {
        setError(isSignUp
          ? "We could not create your account. Check your details and try again."
          : "Those details could not be confirmed. Check them and try again.")
        return
      }

      router.push("/account")
      router.refresh()
    } catch {
      setError("We could not complete that request. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="lb-auth-card" aria-labelledby="auth-heading">
      <p className="lb-eyebrow">YOUR LEARNBRIDGE ACCOUNT</p>
      <h1 id="auth-heading">{isSignUp ? "Make this space yours." : "Welcome back."}</h1>
      <p className="lb-auth-description">
        {isSignUp
          ? "Save your class profile, career plan and syllabus-based study materials in one private place."
          : "Sign in to return to your saved career plan and study materials."}
      </p>

      <form className="lb-auth-form" onSubmit={handleSubmit}>
        <FieldGroup>
          {isSignUp && (
            <Field>
              <FieldLabel htmlFor="student-name">Student name</FieldLabel>
              <Input
                id="student-name"
                className="lb-form-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                maxLength={80}
                required
              />
            </Field>
          )}
          <Field>
            <FieldLabel htmlFor="student-email">Email address</FieldLabel>
            <Input
              id="student-email"
              className="lb-form-input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              maxLength={254}
              required
              aria-invalid={Boolean(error)}
            />
            {isSignUp && <FieldDescription>Use an email address you can access.</FieldDescription>}
          </Field>
          <Field>
            <FieldLabel htmlFor="student-password">Password</FieldLabel>
            <Input
              id="student-password"
              className="lb-form-input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              minLength={8}
              maxLength={128}
              required
              aria-invalid={Boolean(error)}
            />
            {isSignUp && <FieldDescription>Use at least 8 characters. Never share your password.</FieldDescription>}
          </Field>
        </FieldGroup>
        {error && <FieldError>{error}</FieldError>}
        <Button className="lb-auth-submit" type="submit" disabled={pending}>
          {pending && <LoaderCircle className="lb-spin" data-icon="inline-start" aria-hidden="true" />}
          {pending ? "Please wait" : isSignUp ? "Create student account" : "Sign in"}
        </Button>
      </form>

      <p className="lb-auth-switch">
        {isSignUp ? "Already have an account? " : "New to LearnBridge? "}
        <Link href={isSignUp ? "/sign-in" : "/sign-up"}>{isSignUp ? "Sign in" : "Create an account"}</Link>
      </p>
      <p className="lb-auth-privacy">Your account is for learning support. Do not upload private identity, health or financial information.</p>
    </section>
  )
}
