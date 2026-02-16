import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { FolderGit2, Plus } from 'lucide-react'

export function ProjectsPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-1">GitHub repos, issues, and roadmaps.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New issue
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderGit2 className="h-5 w-5" />
              Repo selector & activity
            </CardTitle>
            <CardDescription>Select a repo to view issues and activity feed.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Connect GitHub in Settings to see your repos.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI PM actions</CardTitle>
            <CardDescription>Create roadmap, milestones, weekly updates.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start">Create roadmap</Button>
            <Button variant="outline" size="sm" className="w-full justify-start">Sync milestones</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Issue list</CardTitle>
          <CardDescription>Task board (Kanban) and filters.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="default">Open</Badge>
            <Badge variant="outline">Closed</Badge>
          </div>
          {isLoading ? (
            <Skeleton className="h-48 w-full" />
          ) : (
            <p className="text-sm text-muted-foreground">No issues loaded. Select a repo above.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
