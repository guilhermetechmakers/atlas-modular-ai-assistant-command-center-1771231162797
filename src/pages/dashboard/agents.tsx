import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Bot, Plus, Settings, List } from 'lucide-react'

export function AgentsPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Agent Builder & Skills Registry</h1>
          <p className="text-muted-foreground mt-1">Create custom agents and manage skills.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New agent
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Agent creation
            </CardTitle>
            <CardDescription>Name, instructions, tone, allowed skills, memory scope, approval policy.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-24 w-full" /> : (
              <Button variant="outline" className="w-full justify-start">Create agent</Button>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <List className="h-5 w-5" />
              Skill registry
            </CardTitle>
            <CardDescription>Installed skills and approval queue.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">GitHub, Google Calendar, Web, Files.</p>
            <Button variant="outline" size="sm">View registry</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Memory viewer & test console
          </CardTitle>
          <CardDescription>Inspect agent memory and run test prompts.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" size="sm">Open test console</Button>
        </CardContent>
      </Card>
    </div>
  )
}
