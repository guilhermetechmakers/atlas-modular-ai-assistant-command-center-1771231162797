import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { BookOpen, Plus, FileSearch } from 'lucide-react'

export function ResearchPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Research & Knowledge Base</h1>
          <p className="text-muted-foreground mt-1">Notes, clips, summaries with citations.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New note
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Notes list
          </CardTitle>
          <CardDescription>Rich editor, web clipper, summarize and compare view.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileSearch className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No notes yet. Save clips or create a note to build your knowledge base.</p>
              <Button variant="outline" className="mt-4">Create first note</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
