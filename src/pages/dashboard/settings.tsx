import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  getProfile,
  updateProfile,
  getNotificationSettings,
  updateNotificationSettings,
  getWorkspaceMemberships,
  leaveWorkspace,
  exportWorkspace,
  deleteAccount,
} from '@/api/profile'
import type { UserProfile, NotificationSettings, WorkspaceMembership } from '@/types/profile'
import {
  User,
  Link2,
  Shield,
  CreditCard,
  Download,
  BookOpen,
  Bell,
  AlertTriangle,
  Building2,
  LogOut,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const profileSchema = z.object({
  displayName: z.string().max(100).optional().transform((v) => v ?? ''),
})

type ProfileFormValues = z.infer<typeof profileSchema>

const SETTINGS_TABS = [
  { value: 'profile', label: 'Profile', icon: User },
  { value: 'workspace', label: 'Workspace', icon: Building2 },
  { value: 'notifications', label: 'Notifications', icon: Bell },
  { value: 'integrations', label: 'Integrations', icon: Link2 },
  { value: 'security', label: 'Security', icon: Shield },
  { value: 'export', label: 'Export', icon: Download },
  { value: 'danger', label: 'Danger zone', icon: AlertTriangle },
] as const

export function SettingsPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [notifications, setNotifications] = useState<NotificationSettings | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)
  const [notificationsLoading, setNotificationsLoading] = useState(true)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [workspaces, setWorkspaces] = useState<WorkspaceMembership[]>([])
  const [workspacesLoading, setWorkspacesLoading] = useState(true)
  const [workspacesError, setWorkspacesError] = useState<string | null>(null)
  const [leavingId, setLeavingId] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteConfirmPhrase, setDeleteConfirmPhrase] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  const loadProfile = useCallback(async () => {
    setProfileLoading(true)
    setProfileError(null)
    try {
      const data = await getProfile()
      setProfile(data)
    } catch (err) {
      const message = err && typeof err === 'object' && 'message' in err ? String((err as { message: string }).message) : 'Failed to load profile'
      setProfileError(message)
      toast.error(message)
    } finally {
      setProfileLoading(false)
    }
  }, [])

  const loadNotifications = useCallback(async () => {
    setNotificationsLoading(true)
    try {
      const data = await getNotificationSettings()
      setNotifications(data)
    } catch {
      setNotifications({
        emailNotifications: true,
        inAppNotifications: true,
        weeklyDigest: false,
      })
    } finally {
      setNotificationsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  useEffect(() => {
    loadNotifications()
  }, [loadNotifications])

  const loadWorkspaces = useCallback(async () => {
    setWorkspacesLoading(true)
    setWorkspacesError(null)
    try {
      const data = await getWorkspaceMemberships()
      setWorkspaces(data)
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to load workspaces'
      setWorkspacesError(message)
      setWorkspaces([])
    } finally {
      setWorkspacesLoading(false)
    }
  }, [])

  useEffect(() => {
    loadWorkspaces()
  }, [loadWorkspaces])

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { displayName: '' },
  })

  useEffect(() => {
    if (profile) {
      profileForm.reset({ displayName: profile.displayName ?? '' })
    }
  }, [profile, profileForm])

  const onProfileSubmit = async (values: ProfileFormValues) => {
    if (!profile) return
    try {
      const updated = await updateProfile({ displayName: values.displayName })
      setProfile(updated)
      toast.success('Profile updated')
    } catch (err) {
      const message = err && typeof err === 'object' && 'message' in err ? String((err as { message: string }).message) : 'Failed to update profile'
      toast.error(message)
    }
  }

  const onNotificationChange = async (
    key: keyof NotificationSettings,
    checked: boolean
  ) => {
    if (!notifications) return
    const next = { ...notifications, [key]: checked }
    setNotifications(next)
    try {
      await updateNotificationSettings(next)
      toast.success('Notification settings saved')
    } catch {
      setNotifications(notifications)
      toast.error('Failed to save notification settings')
    }
  }

  const onExport = async () => {
    setIsExporting(true)
    try {
      const { downloadUrl } = await exportWorkspace()
      toast.success('Export ready')
      if (downloadUrl) window.open(downloadUrl, '_blank')
    } catch (err) {
      const message = err && typeof err === 'object' && 'message' in err ? String((err as { message: string }).message) : 'Export failed'
      toast.error(message)
    } finally {
      setIsExporting(false)
    }
  }

  const onLeaveWorkspace = async (workspaceId: string) => {
    try {
      setLeavingId(workspaceId)
      await leaveWorkspace(workspaceId)
      setWorkspaces((prev) => prev.filter((w) => w.workspaceId !== workspaceId))
      toast.success('Left workspace')
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to leave workspace'
      toast.error(message)
    } finally {
      setLeavingId(null)
    }
  }

  const onDeleteAccount = async () => {
    if (deleteConfirmPhrase !== 'DELETE') {
      toast.error('Type DELETE to confirm')
      return
    }
    setIsDeleting(true)
    try {
      await deleteAccount(deleteConfirmPhrase)
      toast.success('Account deletion initiated')
      setDeleteDialogOpen(false)
      setDeleteConfirmPhrase('')
      navigate('/', { replace: true })
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to delete account'
      toast.error(message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link to="/dashboard" className="hover:text-foreground transition-colors">
              Dashboard
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground font-medium">Settings</li>
        </ol>
      </nav>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile &amp; Workspace Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account, notifications, integrations, and workspace data.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="flex flex-wrap h-auto gap-1 p-1">
          {SETTINGS_TABS.map(({ value, label, icon: Icon }) => (
            <TabsTrigger key={value} value={value} className="gap-1.5">
              <Icon className="h-4 w-4" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Profile
              </CardTitle>
              <CardDescription>Avatar, display name, and email.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {profileLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-20 w-20 rounded-full" />
                  <Skeleton className="h-10 w-full max-w-xs" />
                  <Skeleton className="h-10 w-full max-w-xs" />
                </div>
              ) : profileError ? (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                  <p className="font-medium">Could not load profile</p>
                  <p className="mt-1">{profileError}</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={loadProfile}>
                    Retry
                  </Button>
                </div>
              ) : profile ? (
                <form
                  onSubmit={profileForm.handleSubmit(onProfileSubmit)}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-4">
                    <Avatar
                      src={profile.avatarUrl ?? undefined}
                      displayName={profile.displayName ?? undefined}
                      email={profile.email}
                      className="h-20 w-20 text-lg"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">Profile photo</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Avatar upload can be enabled when storage is configured.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="displayName">Display name</Label>
                    <Input
                      id="displayName"
                      {...profileForm.register('displayName')}
                      placeholder="Your name"
                      className="max-w-xs"
                    />
                    {profileForm.formState.errors.displayName && (
                      <p className="text-sm text-destructive">
                        {profileForm.formState.errors.displayName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      value={profile.email}
                      readOnly
                      disabled
                      className="max-w-xs bg-muted cursor-not-allowed"
                    />
                    <p className="text-xs text-muted-foreground">
                      Contact support to change your email.
                    </p>
                  </div>
                  <Button type="submit" disabled={profileForm.formState.isSubmitting}>
                    {profileForm.formState.isSubmitting ? 'Saving…' : 'Save changes'}
                  </Button>
                </form>
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workspace">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Workspace membership
              </CardTitle>
              <CardDescription>
                Workspaces you belong to. Leaving removes your access.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {workspacesLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                </div>
              ) : workspacesError ? (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                  <p>{workspacesError}</p>
                  <Button variant="outline" size="sm" className="mt-2" onClick={loadWorkspaces}>
                    Retry
                  </Button>
                </div>
              ) : workspaces.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-8 text-center">
                  <Building2 className="mx-auto h-10 w-10 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">No workspaces yet.</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Join via an admin invitation link.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {workspaces.map((w) => (
                    <li
                      key={w.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/50 p-3"
                    >
                      <div>
                        <p className="font-medium text-foreground">{w.workspaceName}</p>
                        <p className="text-xs text-muted-foreground capitalize">{w.role}</p>
                      </div>
                      {w.role !== 'owner' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onLeaveWorkspace(w.workspaceId)}
                          disabled={leavingId === w.workspaceId}
                        >
                          {leavingId === w.workspaceId ? (
                            'Leaving…'
                          ) : (
                            <>
                              <LogOut className="h-4 w-4 mr-1" />
                              Leave
                            </>
                          )}
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Choose how you receive updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {notificationsLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </div>
              ) : notifications ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <p className="font-medium">Email notifications</p>
                      <p className="text-sm text-muted-foreground">
                        Receive important updates by email.
                      </p>
                    </div>
                    <Switch
                      checked={notifications.emailNotifications}
                      onCheckedChange={(c) => onNotificationChange('emailNotifications', c)}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <p className="font-medium">In-app notifications</p>
                      <p className="text-sm text-muted-foreground">
                        Show notifications in the dashboard.
                      </p>
                    </div>
                    <Switch
                      checked={notifications.inAppNotifications}
                      onCheckedChange={(c) => onNotificationChange('inAppNotifications', c)}
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <p className="font-medium">Weekly digest</p>
                      <p className="text-sm text-muted-foreground">
                        Get a weekly summary of activity.
                      </p>
                    </div>
                    <Switch
                      checked={notifications.weeklyDigest}
                      onCheckedChange={(c) => onNotificationChange('weeklyDigest', c)}
                    />
                  </div>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="h-5 w-5" />
                Integrations
              </CardTitle>
              <CardDescription>GitHub, Google Calendar, and other connectors.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm">
                Connect GitHub
              </Button>
              <Button variant="outline" size="sm">
                Connect Google Calendar
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security
              </CardTitle>
              <CardDescription>2FA and session management.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm">
                Enable 2FA
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="export">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Export &amp; backup
              </CardTitle>
              <CardDescription>
                Download a copy of your workspace data. You will receive a link when the export is ready.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                size="sm"
                onClick={onExport}
                disabled={isExporting}
              >
                {isExporting ? 'Preparing export…' : 'Export workspace'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="danger">
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Danger zone
              </CardTitle>
              <CardDescription>
                Permanently delete your account and all associated workspace data. This cannot be undone.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setDeleteDialogOpen(true)}
              >
                Delete account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Billing &amp; plan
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

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>
              This will permanently delete your account and all workspace data. You will be signed out. This action cannot be undone. Type DELETE below to confirm.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <Label htmlFor="deleteConfirm">Confirmation</Label>
            <Input
              id="deleteConfirm"
              type="text"
              value={deleteConfirmPhrase}
              onChange={(e) => setDeleteConfirmPhrase(e.target.value)}
              placeholder="DELETE"
              className="font-mono max-w-xs"
              autoComplete="off"
              aria-describedby="delete-confirm-hint"
            />
            <p id="delete-confirm-hint" className="text-xs text-muted-foreground">
              Type DELETE to confirm account deletion.
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialogOpen(false)
                setDeleteConfirmPhrase('')
              }}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={onDeleteAccount}
              disabled={deleteConfirmPhrase !== 'DELETE' || isDeleting}
            >
              {isDeleting ? 'Deleting…' : 'Delete account'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
