import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Zap, Shield, GitBranch, Calendar, FileText, Wallet, BookOpen } from 'lucide-react'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 animate-pulse-soft" />
        <div className="absolute top-1/2 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-accent/10 to-transparent" />
      </div>

      <header className="border-b border-border bg-card/80 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <span className="text-xl font-bold text-foreground">Atlas</span>
          <nav className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Log in
            </Link>
            <Button asChild>
              <Link to="/signup">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-hero md:text-hero-lg font-bold tracking-tight text-foreground">
              Your unified{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                command center
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Projects, content, research, calendar, and finance in one searchable workspace—powered by modular AI agents you control.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild className="min-w-[160px]">
                <Link to="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="min-w-[160px]">
                <a href="#self-host">Self-host Guide</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature grid - Bento-style */}
        <section id="features" className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-12">One workspace, every domain</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              { icon: GitBranch, title: 'Projects', desc: 'GitHub-first PM, issues, roadmaps, Kanban.' },
              { icon: FileText, title: 'Content', desc: 'Ideas → drafts → schedule → publish.' },
              { icon: BookOpen, title: 'Research', desc: 'Notes, clips, summaries with citations.' },
              { icon: Calendar, title: 'Calendar & Travel', desc: 'Events, tasks, trip planning.' },
              { icon: Wallet, title: 'Finance', desc: 'Ledger, budgets, AI summaries.' },
              { icon: Zap, title: 'AI Agents', desc: 'Domain agents with approval & audit.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <Card key={title} className="animate-fade-in-up hover:shadow-glow-primary/50" style={{ animationDelay: `${i * 50}ms` }}>
                <CardHeader>
                  <Icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA + Security */}
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-card-lg bg-card border border-border">
            <div className="flex items-center gap-3">
              <Shield className="h-10 w-10 text-secondary" />
              <div>
                <h3 className="font-semibold text-foreground">Self-hostable & secure</h3>
                <p className="text-sm text-muted-foreground">Your data, your control. Human-in-the-loop approvals and audit logs.</p>
              </div>
            </div>
            <Button size="lg" asChild>
              <Link to="/signup">Get Started</Link>
            </Button>
          </div>
        </section>

        {/* Pricing placeholder */}
        <section id="pricing" className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-8">Simple pricing</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Card className="border-primary/30">
              <CardHeader>
                <CardTitle>Self-hosted</CardTitle>
                <CardDescription>Run Atlas on your own infrastructure. Full control.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">Free</p>
                <Button className="mt-4 w-full" variant="outline" asChild>
                  <a href="#self-host">Deploy guide</a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cloud (coming soon)</CardTitle>
                <CardDescription>Managed Atlas with backups and support.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-muted-foreground">—</p>
                <Button className="mt-4 w-full" disabled>Notify me</Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border mt-24 py-8">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">© Atlas. Self-hostable command center.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
