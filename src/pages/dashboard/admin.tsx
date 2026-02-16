import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, BarChart3, ShieldCheck, ClipboardList, Settings } from 'lucide-react'

export function AdminPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Workspace governance, users, and audit.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User management
            </CardTitle>
            <CardDescription>Invites, roles, permissions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" asChild>
              <Link to="/dashboard/workspace-users">Manage users</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Usage analytics
            </CardTitle>
            <CardDescription>Usage and rate limits.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm">View analytics</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              Skill approval queue
            </CardTitle>
            <CardDescription>Approve or reject third-party skills.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm">Review queue</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Audit logs
          </CardTitle>
          <CardDescription>Append-only audit log viewer.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm" asChild>
            <Link to="/dashboard/audit">View audit logs</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            System settings
          </CardTitle>
          <CardDescription>Retention, backup policy.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Configure</Button>
        </CardContent>
      </Card>
    </div>
  )
}
