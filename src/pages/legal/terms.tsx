import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-14 items-center px-4">
          <Link to="/" className="font-semibold text-foreground">Atlas</Link>
          <nav className="ml-6 flex gap-4">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Terms of Service</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none text-muted-foreground space-y-4">
            <p>
              By using Atlas (self-hosted or cloud), you agree to use the service in compliance with applicable laws
              and to not misuse the platform for unauthorized access, abuse of integrations, or violation of
              third-party terms (e.g. GitHub, Google).
            </p>
            <p>
              Self-hosted users maintain full control of their instance and data. We provide the software as-is;
              support and liability are as set forth in your deployment and license terms.
            </p>
            <p>
              Cloud users are subject to acceptable use and fair usage policies. We reserve the right to suspend
              accounts that violate these terms.
            </p>
            <p className="text-sm">
              Last updated: 2025. For questions, contact your workspace admin or support.
            </p>
          </CardContent>
        </Card>
        <div className="mt-6">
          <Button variant="outline" asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
