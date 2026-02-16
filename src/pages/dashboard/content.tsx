import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { FileText, Plus, Calendar } from 'lucide-react'

export function ContentPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Content Pipeline</h1>
          <p className="text-muted-foreground mt-1">Ideas → drafts → schedule → publish.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add content
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Ideas & drafts
            </CardTitle>
            <CardDescription>Capture ideas and edit drafts (Markdown/WYSIWYG).</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-24 w-full" /> : (
              <p className="text-sm text-muted-foreground">No drafts yet. Add an idea to get started.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Content calendar
            </CardTitle>
            <CardDescription>Schedule and repurpose tool.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Skeleton className="h-24 w-full" /> : (
              <p className="text-sm text-muted-foreground">Connect calendar to schedule posts.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
