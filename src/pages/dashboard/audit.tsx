import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ClipboardList } from 'lucide-react'

export function AuditPage() {
  const isLoading = false

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Audit logs</h1>
        <p className="text-muted-foreground mt-1">Immutable record of agent actions and approvals.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Log entries
          </CardTitle>
          <CardDescription>Append-only. Filter by agent, action, date.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No audit entries yet. Agent actions will appear here.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
