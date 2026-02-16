import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { FolderGit2, FileText, Calendar, Wallet, Bot, ArrowRight } from 'lucide-react'

export function DashboardPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Command Center</h1>
        <p className="text-muted-foreground mt-1">Your daily summary and quick actions.</p>
      </div>

      {/* Today panel placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Today</CardTitle>
          <CardDescription>Upcoming events and suggested focus.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-1/2" />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No events today. Ask: &quot;What should I do today?&quot; for suggestions.</p>
          )}
        </CardContent>
      </Card>

      {/* Bento-style cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="hover:shadow-card-hover transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">GitHub</CardTitle>
            <FolderGit2 className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <CardDescription>Repo summary and open issues.</CardDescription>
            <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
              <Link to="/dashboard/projects">View projects <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Content</CardTitle>
            <FileText className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <CardDescription>Drafts and pipeline.</CardDescription>
            <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
              <Link to="/dashboard/content">Content pipeline <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Calendar</CardTitle>
            <Calendar className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <CardDescription>Events and tasks.</CardDescription>
            <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
              <Link to="/dashboard/calendar">Calendar & Travel <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:shadow-card-hover transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Finance</CardTitle>
            <Wallet className="h-5 w-5 text-warning" />
          </CardHeader>
          <CardContent>
            <CardDescription>Ledger and runway.</CardDescription>
            <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
              <Link to="/dashboard/finance">Finance cockpit <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="md:col-span-2 hover:shadow-card-hover transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Agent activity</CardTitle>
            <Bot className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <CardDescription>Recent agent suggestions and pending approvals.</CardDescription>
            <Button variant="ghost" size="sm" className="mt-2 px-0" asChild>
              <Link to="/dashboard/agents">Agent Builder <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm">Summarize my repos</Button>
        <Button variant="outline" size="sm">What should I do today?</Button>
        <Button variant="outline" size="sm">Monthly finance summary</Button>
      </div>
    </div>
  )
}
