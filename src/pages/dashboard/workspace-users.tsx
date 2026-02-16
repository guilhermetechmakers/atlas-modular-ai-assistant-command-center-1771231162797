import { useState, useEffect, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Select, type SelectOption } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  getWorkspaceMembers,
  inviteWorkspaceMember,
  updateWorkspaceMemberRole,
  removeWorkspaceMember,
} from '@/api/profile'
import type { WorkspaceMember, WorkspaceRole } from '@/types/profile'
import { Users, UserPlus, ChevronUp, ChevronDown, Trash2, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const ROLE_OPTIONS: SelectOption<WorkspaceRole>[] = [
  { value: 'owner', label: 'Owner' },
  { value: 'admin', label: 'Admin' },
  { value: 'member', label: 'Member' },
  { value: 'viewer', label: 'Viewer' },
]

const ITEMS_PER_PAGE = 10

type SortKey = 'displayName' | 'email' | 'role' | 'joinedAt'
type SortDir = 'asc' | 'desc'

export function WorkspaceUsersPage() {
  const [members, setMembers] = useState<WorkspaceMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('joinedAt')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [page, setPage] = useState(0)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState<WorkspaceRole>('member')
  const [inviting, setInviting] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [removeDialogMember, setRemoveDialogMember] = useState<WorkspaceMember | null>(null)
  const [removing, setRemoving] = useState(false)

  const loadMembers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getWorkspaceMembers()
      setMembers(data)
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to load workspace users'
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadMembers()
  }, [loadMembers])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (m) =>
        m.email.toLowerCase().includes(q) ||
        (m.displayName || '').toLowerCase().includes(q)
    )
  }, [members, search])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a, b) => {
      let aVal: string | number = ''
      let bVal: string | number = ''
      switch (sortKey) {
        case 'displayName':
          aVal = (a.displayName || a.email).toLowerCase()
          bVal = (b.displayName || b.email).toLowerCase()
          break
        case 'email':
          aVal = a.email.toLowerCase()
          bVal = b.email.toLowerCase()
          break
        case 'role':
          aVal = a.role
          bVal = b.role
          break
        case 'joinedAt':
          aVal = new Date(a.joinedAt).getTime()
          bVal = new Date(b.joinedAt).getTime()
          break
        default:
          return 0
      }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(page, totalPages - 1)
  const paginated = useMemo(
    () =>
      sorted.slice(
        currentPage * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
      ),
    [sorted, currentPage]
  )

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const SortIcon = ({ column }: { column: SortKey }) =>
    sortKey === column ? (
      sortDir === 'asc' ? (
        <ChevronUp className="h-4 w-4 ml-1 inline" aria-hidden />
      ) : (
        <ChevronDown className="h-4 w-4 ml-1 inline" aria-hidden />
      )
    ) : null

  const handleInvite = async () => {
    const email = inviteEmail.trim()
    if (!email) {
      toast.error('Enter an email address')
      return
    }
    setInviting(true)
    try {
      const added = await inviteWorkspaceMember({ email, role: inviteRole })
      setMembers((prev) => [...prev, added])
      setInviteOpen(false)
      setInviteEmail('')
      setInviteRole('member')
      toast.success(`Invitation sent to ${email}`)
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to invite user'
      toast.error(message)
    } finally {
      setInviting(false)
    }
  }

  const handleRoleChange = async (memberId: string, role: WorkspaceRole) => {
    setUpdatingId(memberId)
    try {
      const updated = await updateWorkspaceMemberRole(memberId, { role })
      setMembers((prev) =>
        prev.map((m) => (m.id === memberId ? updated : m))
      )
      toast.success('Role updated')
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to update role'
      toast.error(message)
    } finally {
      setUpdatingId(null)
    }
  }

  const handleRemove = async () => {
    if (!removeDialogMember) return
    setRemoving(true)
    try {
      await removeWorkspaceMember(removeDialogMember.id)
      setMembers((prev) => prev.filter((m) => m.id !== removeDialogMember.id))
      setRemoveDialogMember(null)
      toast.success('User removed from workspace')
    } catch (err) {
      const message =
        err && typeof err === 'object' && 'message' in err
          ? String((err as { message: string }).message)
          : 'Failed to remove user'
      toast.error(message)
    } finally {
      setRemoving(false)
    }
  }

  const roleVariant = (role: WorkspaceRole) =>
    role === 'owner'
      ? 'default'
      : role === 'admin'
        ? 'secondary'
        : role === 'member'
          ? 'outline'
          : 'outline'

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Workspace Users</h1>
          <p className="text-muted-foreground mt-1">
            Add, edit, or remove users and assign roles.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/dashboard/admin">
            <Button variant="outline" size="sm">
              Back to Admin
            </Button>
          </Link>
          <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Invite user
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite to workspace</DialogTitle>
                <DialogDescription>
                  Send an invitation by email. The user will receive a link to join.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="invite-email">Email</Label>
                  <Input
                    id="invite-email"
                    type="email"
                    placeholder="colleague@example.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select<WorkspaceRole>
                    value={inviteRole}
                    onValueChange={setInviteRole}
                    options={ROLE_OPTIONS}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInvite} disabled={inviting}>
                  {inviting ? 'Sending…' : 'Send invitation'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Members
          </CardTitle>
          <CardDescription>
            Manage who has access to this workspace and their permissions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(0)
                }}
                className="pl-9 max-w-sm"
                aria-label="Search members"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {sorted.length} member{sorted.length !== 1 ? 's' : ''}
            </p>
          </div>

          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
              <p className="font-medium">Could not load members</p>
              <p className="mt-1">{error}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={loadMembers}>
                Retry
              </Button>
            </div>
          ) : sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 px-4 text-center">
              <Users className="h-12 w-12 text-muted-foreground mb-4" aria-hidden />
              <h3 className="font-semibold text-foreground">No members found</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                {search.trim()
                  ? 'Try a different search, or invite new users to the workspace.'
                  : 'Invite your first team member to get started.'}
              </p>
              {!search.trim() && (
                <Button
                  size="sm"
                  className="mt-4 gap-2"
                  onClick={() => setInviteOpen(true)}
                >
                  <UserPlus className="h-4 w-4" />
                  Invite user
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" role="table">
                    <thead className="sticky top-0 z-10 bg-muted/95 backdrop-blur border-b border-border">
                      <tr>
                        <th
                          className="text-left font-medium text-foreground p-3 h-12 cursor-pointer hover:bg-muted transition-colors"
                          onClick={() => toggleSort('displayName')}
                          scope="col"
                        >
                          User <SortIcon column="displayName" />
                        </th>
                        <th
                          className="text-left font-medium text-foreground p-3 h-12 cursor-pointer hover:bg-muted transition-colors"
                          onClick={() => toggleSort('email')}
                          scope="col"
                        >
                          Email <SortIcon column="email" />
                        </th>
                        <th
                          className="text-left font-medium text-foreground p-3 h-12 cursor-pointer hover:bg-muted transition-colors"
                          onClick={() => toggleSort('role')}
                          scope="col"
                        >
                          Role <SortIcon column="role" />
                        </th>
                        <th
                          className="text-left font-medium text-foreground p-3 h-12 cursor-pointer hover:bg-muted transition-colors"
                          onClick={() => toggleSort('joinedAt')}
                          scope="col"
                        >
                          Joined <SortIcon column="joinedAt" />
                        </th>
                        <th className="text-right font-medium text-foreground p-3 h-12 w-24" scope="col">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.map((member) => (
                        <tr
                          key={member.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              <Avatar
                                src={member.avatarUrl ?? undefined}
                                displayName={member.displayName ?? undefined}
                                email={member.email}
                                className="h-9 w-9"
                              />
                              <span className="font-medium text-foreground">
                                {member.displayName || member.email}
                              </span>
                            </div>
                          </td>
                          <td className="p-3 text-muted-foreground">{member.email}</td>
                          <td className="p-3">
                            {member.role === 'owner' ? (
                              <Badge variant={roleVariant(member.role)}>{member.role}</Badge>
                            ) : (
                              <Select<WorkspaceRole>
                                value={member.role}
                                onValueChange={(role) => handleRoleChange(member.id, role)}
                                options={ROLE_OPTIONS.filter((o) => o.value !== 'owner')}
                                disabled={updatingId === member.id}
                                className={cn(
                                  'w-28 h-8 text-xs',
                                  updatingId === member.id && 'opacity-70'
                                )}
                              />
                            )}
                          </td>
                          <td className="p-3 text-muted-foreground">
                            {new Date(member.joinedAt).toLocaleDateString()}
                          </td>
                          <td className="p-3 text-right">
                            {member.role !== 'owner' && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                onClick={() => setRemoveDialogMember(member)}
                                aria-label={`Remove ${member.email}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-muted-foreground">
                    Page {currentPage + 1} of {totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.max(0, p - 1))}
                      disabled={currentPage === 0}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                      disabled={currentPage >= totalPages - 1}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={!!removeDialogMember}
        onOpenChange={(open) => !open && setRemoveDialogMember(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove from workspace</DialogTitle>
            <DialogDescription>
              {removeDialogMember && (
                <>
                  Remove <strong>{removeDialogMember.displayName || removeDialogMember.email}</strong> (
                  {removeDialogMember.email})? They will lose access to this workspace.
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRemoveDialogMember(null)}
              disabled={removing}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleRemove} disabled={removing}>
              {removing ? 'Removing…' : 'Remove'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
