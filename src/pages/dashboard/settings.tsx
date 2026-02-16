import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, Link2, Shield, CreditCard, Download, BookOpen } from 'lucide-react'

export function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Profile, integrations, and security.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Profile
          </CardTitle>
          <CardDescription>Avatar, display name, email.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Edit profile</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5" />
            Integrations
          </CardTitle>
          <CardDescription>GitHub, Google Calendar, and other connectors.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm">Connect GitHub</Button>
          <Button variant="outline" size="sm">Connect Google Calendar</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security
          </CardTitle>
          <CardDescription>2FA, session management.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Enable 2FA</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Billing & plan
          </CardTitle>
          <CardDescription>Self-hosted: no billing. Cloud coming later.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">You are on self-hosted.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export & backup
          </CardTitle>
          <CardDescription>Download workspace data.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Export workspace</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Self-host docs
          </CardTitle>
          <CardDescription>Deployment and backup guide.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm" asChild>
            <a href="#self-host">Open guide</a>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
