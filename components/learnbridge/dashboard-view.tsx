import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Clock3,
  Sparkles,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type DashboardViewProps = {
  onStartLearning: () => void
  onExploreCareers: () => void
  onExploreSyllabus: () => void
}

export function DashboardView({ onStartLearning, onExploreCareers, onExploreSyllabus }: DashboardViewProps) {
  return (
    <div className="lb-page lb-dashboard">
      <header className="lb-page-heading">
        <div>
          <p className="lb-eyebrow">YOUR NEXT STEP STARTS HERE</p>
          <h1>Start with what interests you<span className="lb-greeting-dot">.</span></h1>
          <p className="lb-page-intro">Build confidence in school and explore what you might want to do next.</p>
        </div>
        <span className="lb-demo-pill"><span /> JSS1 through SS3</span>
      </header>

      <section className="lb-hero" aria-labelledby="hero-title">
        <div className="lb-hero-copy">
          <span className="lb-hero-kicker"><Sparkles aria-hidden="true" /> YOUR LEARNING JOURNEY</span>
          <h2 id="hero-title">Curious minds go places.</h2>
          <p>Build confidence in what you are learning now, then explore where your interests could take you.</p>
          <div className="lb-hero-actions">
            <Button type="button" variant="secondary" className="lb-hero-button" onClick={onStartLearning}>
              Start a learning check <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Button>
            <button className="lb-hero-text-button" type="button" onClick={onExploreCareers}>
              Explore careers <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
          <div className="lb-hero-meta">
            <span><Clock3 aria-hidden="true" /> About 5 minutes</span>
            <span><Check aria-hidden="true" /> No grades, just guidance</span>
          </div>
        </div>
        <div className="lb-hero-image-wrap">
          <Image
            src="/learnbridge-study.png"
            alt="Two classmates working through a fractions problem together"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 40vw"
            className="lb-hero-image"
          />
          <div className="lb-image-caption"><BookOpen aria-hidden="true" /><span>Learn together, one step at a time</span></div>
        </div>
      </section>

      <section className="lb-section" aria-labelledby="choose-heading">
        <div className="lb-section-heading">
          <div>
            <p className="lb-eyebrow">CHOOSE YOUR PATH</p>
            <h2 id="choose-heading">What would you like to explore?</h2>
          </div>
          <p className="lb-section-aside">Both are a good place to begin.</p>
        </div>
        <div className="lb-path-grid">
          <article className="lb-path-card lb-learning-card">
            <div className="lb-path-card-top">
              <span className="lb-path-icon"><BookOpen aria-hidden="true" /></span>
              <span className="lb-path-label">LEARNING SUPPORT</span>
            </div>
            <h3>Make school subjects feel more manageable.</h3>
            <p>Practise maths, English, science, social studies and more. Choose a class from JSS1 through SS3 and get clear explanations.</p>
            <div className="lb-path-bottom">
              <span><Target aria-hidden="true" /> JSS1–SS3 · Multiple subjects</span>
              <Button type="button" variant="outline" className="lb-path-button" onClick={onStartLearning}>
                Choose a topic <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          </article>

          <article className="lb-path-card lb-career-card">
            <div className="lb-path-card-top">
              <span className="lb-path-icon lb-career-icon"><BriefcaseBusiness aria-hidden="true" /></span>
              <span className="lb-path-label">CAREER DISCOVERY</span>
            </div>
            <h3>Follow what makes you curious.</h3>
            <p>Connect favourite subjects and interests to several possible careers, skills and routes to explore.</p>
            <div className="lb-path-bottom">
              <span><Clock3 aria-hidden="true" /> A few thoughtful choices</span>
              <Button type="button" variant="outline" className="lb-path-button" onClick={onExploreCareers}>
                Find possibilities <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section className="lb-personalized-card" aria-labelledby="personalized-learning-title">
        <span className="lb-personalized-icon"><BookOpen aria-hidden="true" /></span>
        <div className="lb-personalized-copy">
          <p className="lb-eyebrow">PERSONALIZED LEARNING</p>
          <h2 id="personalized-learning-title">Bring your school syllabus.</h2>
          <p>Upload a curriculum to make revision notes and practice questions from the topics your class is studying.</p>
        </div>
        <Button type="button" variant="outline" className="lb-path-button" onClick={onExploreSyllabus}>
          Add syllabus <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </section>

      <section className="lb-lower-grid" aria-label="About your learning space">
        <article className="lb-week-card">
          <div className="lb-week-heading">
            <div>
              <p className="lb-eyebrow">A GENTLE REMINDER</p>
              <h2>Progress is made in small steps.</h2>
            </div>
            <span className="lb-week-mark"><Check aria-hidden="true" /></span>
          </div>
          <p>Try one topic, notice what feels clear, and ask for help wherever you get stuck. You do not need to know everything today.</p>
          <div className="lb-demo-status"><span className="lb-demo-status-dot" /> Practice and reflection <span>·</span> Save plans with an account</div>
        </article>
        <aside className="lb-support-card">
          <div className="lb-support-icon"><Sparkles aria-hidden="true" /></div>
          <p className="lb-eyebrow">A HELPFUL PARTNER</p>
          <h2>AI can help you explore. People help you decide.</h2>
          <p>Talk through important learning or career choices with a teacher, parent or counsellor.</p>
        </aside>
      </section>
    </div>
  )
}
