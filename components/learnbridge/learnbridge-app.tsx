"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BookOpenCheck,
  BookOpenText,
  BriefcaseBusiness,
  ChevronRight,
  Compass,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { CareerView } from "@/components/learnbridge/career-view"
import { DashboardView } from "@/components/learnbridge/dashboard-view"
import { LearningView } from "@/components/learnbridge/learning-view"
import { StudyMaterialsView } from "@/components/learnbridge/study-materials-view"
import type { StudentIdentity, StudentWorkspaceData } from "@/lib/learnbridge-types"

type Section = "overview" | "learning" | "career" | "study"

type LearnBridgeAppProps = {
  identity: StudentIdentity | null
  workspace: StudentWorkspaceData
  initialSection?: Section
}

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "learning", label: "Learning support", icon: BookOpenCheck },
  { id: "career", label: "Career discovery", icon: Compass },
  { id: "study", label: "Syllabus library", icon: BookOpenText },
]

export function LearnBridgeApp({ identity, workspace, initialSection = "overview" }: LearnBridgeAppProps) {
  const [section, setSection] = useState<Section>(initialSection)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function navigate(nextSection: Section) {
    setSection(nextSection)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function renderNavigation() {
    return navigation.map((item) => {
      const Icon = item.icon
      const active = section === item.id

      return (
        <Button
          key={item.id}
          type="button"
          variant={active ? "secondary" : "ghost"}
          className={`lb-nav-item${active ? " is-active" : ""}`}
          aria-current={active ? "page" : undefined}
          onClick={() => navigate(item.id)}
        >
          <Icon data-icon="inline-start" aria-hidden="true" />
          <span>{item.label}</span>
          {active && <ChevronRight className="lb-nav-chevron" aria-hidden="true" />}
        </Button>
      )
    })
  }

  return (
    <div className="lb-app bg-background text-foreground font-sans">
      <aside className="lb-sidebar" aria-label="Main navigation">
        <div className="lb-brand">
          <span className="lb-brand-mark"><BookOpenCheck aria-hidden="true" /></span>
          <span className="lb-brand-wordmark">learnbridge<span>AI</span></span>
        </div>

        <div className="lb-nav-group">
          <p className="lb-nav-heading">YOUR LEARNING SPACE</p>
          <nav className="lb-nav-list" aria-label="Learning sections">
            {renderNavigation()}
          </nav>
        </div>

        <div className="lb-sidebar-bottom">
          <div className="lb-sidebar-note">
            <span className="lb-note-icon"><LockKeyhole aria-hidden="true" /></span>
            <div>
              <strong>{identity ? "Your private space" : "Keep your progress"}</strong>
              <p>{identity ? "Your saved plans and syllabus files belong to your account." : "Create an account to save career plans and syllabus materials."}</p>
            </div>
          </div>
          <div className="lb-sidebar-profile">
            <span className="lb-avatar" aria-hidden="true">{identity?.name.trim().charAt(0).toUpperCase() || "L"}</span>
            <span className="lb-profile-copy"><strong>{identity?.name ?? "Learner"}</strong><small>{workspace.profile.level ?? "Choose your class to begin"}</small></span>
            <span className="lb-profile-dot" aria-label={identity ? "Signed-in student" : "Student learning space"} />
          </div>
        </div>
      </aside>

      <div className="lb-main-column">
        <header className="lb-topbar">
          <div className="lb-mobile-brand">
            <span className="lb-brand-mark"><BookOpenCheck aria-hidden="true" /></span>
            <span className="lb-brand-wordmark">learnbridge<span>AI</span></span>
          </div>
          <div className="lb-topbar-context">
            <span className="lb-topbar-label">Student space</span>
            <span className="lb-topbar-divider" aria-hidden="true">/</span>
            <span>{navigation.find((item) => item.id === section)?.label}</span>
          </div>
          <div className="lb-topbar-profile">
            {identity ? (
              <>
                <Link className="lb-topbar-account" href="/account">{identity.name}</Link>
                <span className="lb-avatar" aria-hidden="true">{identity.name.trim().charAt(0).toUpperCase() || "L"}</span>
              </>
            ) : (
              <>
                <Link className="lb-inline-link" href="/sign-in">Sign in</Link>
                <Link className="lb-topbar-cta" href="/sign-up">Create account</Link>
              </>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lb-mobile-menu-button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </header>

        {mobileMenuOpen && (
          <nav className="lb-mobile-nav" aria-label="Mobile navigation">
            {renderNavigation()}
            {identity ? (
              <Link className="lb-mobile-account-link" href="/account">My student account</Link>
            ) : (
              <div className="lb-mobile-account-actions">
                <Link className="lb-inline-link" href="/sign-in">Sign in</Link>
                <Link className="lb-topbar-cta" href="/sign-up">Create account</Link>
              </div>
            )}
          </nav>
        )}

        <main className="lb-content" id="main-content" tabIndex={-1}>
          {section === "overview" && (
            <DashboardView
              onStartLearning={() => navigate("learning")}
              onExploreCareers={() => navigate("career")}
              onExploreSyllabus={() => navigate("study")}
            />
          )}
          {section === "learning" && <LearningView />}
          {section === "career" && <CareerView isAuthenticated={Boolean(identity)} savedCareerPlan={workspace.careerPlan} />}
          {section === "study" && (
            <StudyMaterialsView
              isAuthenticated={Boolean(identity)}
              initialLevel={workspace.profile.level}
              initialDocuments={workspace.documents}
              initialMaterials={workspace.materials}
            />
          )}
          <footer className="lb-footer-note">
            <LockKeyhole aria-hidden="true" />
            <span>AI guidance is a starting point, not a decision. Discuss subject and career choices with a trusted teacher, parent or counsellor.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
