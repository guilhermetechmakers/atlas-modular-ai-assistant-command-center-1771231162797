import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-14 items-center px-4">
          <Link to="/" className="font-semibold text-foreground">Atlas</Link>
          <nav className="ml-6 flex gap-4">
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto max-w-3xl px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle>Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none text-muted-foreground space-y-4">
            <p>
              Atlas is designed to be self-hosted. When you self-host, your data stays on your infrastructure.
              We do not collect or store your personal data on our servers unless you use a managed cloud offering.
            </p>
            <p>
              For self-hosted deployments: you are responsible for your own data handling and compliance.
              We recommend encrypting sensitive data at rest, using HTTPS, and following your local privacy regulations.
            </p>
            <p>
              If you use our cloud service (when available), we will process data according to our data processing agreement
              and applicable privacy laws. You can request export or deletion of your data at any time.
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
