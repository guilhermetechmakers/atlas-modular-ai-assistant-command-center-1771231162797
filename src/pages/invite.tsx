import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { Mail, Building2, AlertCircle } from 'lucide-react'
import { getInvitationByToken, acceptInvitation } from '@/api/profile'

export function InvitePage() {
  const { token } = useParams<{ token: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [accepting, setAccepting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [workspaceName, setWorkspaceName] = useState<string | null>(null)
  const [inviterEmail, setInviterEmail] = useState<string | null>(null)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    if (!token) {
      setError('Invalid invitation link')
      setLoading(false)
      return
    }
    getInvitationByToken(token)
      .then((data) => {
        setWorkspaceName(data.workspaceName)
        setInviterEmail(data.inviterEmail)
        if (new Date(data.expiresAt) < new Date()) {
          setExpired(true)
        }
      })
      .catch((err: { message?: string }) => {
        setError(err?.message ?? 'Invalid or expired invitation')
      })
      .finally(() => setLoading(false))
  }, [token])

  const handleAccept = async () => {
    if (!token || expired) return
    setAccepting(true)
    try {
      const { redirectTo } = await acceptInvitation({ token })
      toast.success('You have joined the workspace')
      navigate(redirectTo || '/dashboard/settings')
    } catch (err: unknown) {
      const message = err && typeof err === 'object' && 'message' in err ? String((err as { message: string }).message) : 'Failed to accept invitation'
      toast.error(message)
    } finally {
      setAccepting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border bg-card">
          <CardHeader>
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-full mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border bg-card animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Invalid invitation
            </CardTitle>
            <CardDescription>{error ?? 'This invitation link is invalid or has expired.'}</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" onClick={() => navigate('/login')}>
              Go to login
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (expired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border bg-card animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Invitation expired
            </CardTitle>
            <CardDescription>This invitation has expired. Ask the workspace admin for a new link.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" onClick={() => navigate('/login')}>
              Go to login
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border bg-card shadow-card animate-fade-in transition-all duration-200 hover:shadow-card-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Join workspace
          </CardTitle>
          <CardDescription>
            You have been invited to join a workspace on Atlas.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border border-border bg-muted/50 p-4 space-y-2">
            <p className="text-sm font-medium text-foreground">{workspaceName ?? 'Workspace'}</p>
            {inviterEmail && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Mail className="h-3 w-3" />
                Invited by {inviterEmail}
              </p>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Accept to join this workspace and manage your profile from the dashboard.
          </p>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button
            variant="default"
            onClick={handleAccept}
            disabled={accepting}
            className="hover:scale-[1.02] transition-transform"
          >
            {accepting ? 'Joining…' : 'Accept & join'}
          </Button>
          <Button variant="outline" onClick={() => navigate('/login')} disabled={accepting}>
            Cancel
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
