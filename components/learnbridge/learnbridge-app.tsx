"use client"

import { useState } from "react"
import {
  BookOpenCheck,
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

type Section = "overview" | "learning" | "career"

const navigation: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "learning", label: "Learning support", icon: BookOpenCheck },
  { id: "career", label: "Career discovery", icon: Compass },
]

export function LearnBridgeApp() {
  const [section, setSection] = useState<Section>("overview")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function navigate(nextSection: Section) {
    setSection(nextSection)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function renderNavigation(mobile = false) {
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
          {mobile && <span className="sr-only">, selected</span>}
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
              <strong>Just a demo</strong>
              <p>Your answers are not saved. No personal details needed.</p>
            </div>
          </div>
          <div className="lb-sidebar-profile">
            <span className="lb-avatar" aria-hidden="true">T</span>
            <span className="lb-profile-copy"><strong>Tomi</strong><small>JSS2 · sample learner</small></span>
            <span className="lb-profile-dot" aria-label="Sample profile" />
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
            <span className="lb-sample-tag">SAMPLE PROFILE</span>
            <span className="lb-avatar" aria-hidden="true">T</span>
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
            {renderNavigation(true)}
          </nav>
        )}

        <main className="lb-content" id="main-content" tabIndex={-1}>
          {section === "overview" && (
            <DashboardView
              onStartLearning={() => navigate("learning")}
              onExploreCareers={() => navigate("career")}
            />
          )}
          {section === "learning" && <LearningView />}
          {section === "career" && <CareerView />}
          <footer className="lb-footer-note">
            <LockKeyhole aria-hidden="true" />
            <span>Prototype only: use a nickname, never share contact details, and discuss AI guidance with a trusted adult.</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
