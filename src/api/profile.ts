import { apiGet, apiPut, apiPost, apiDelete } from '@/lib/api'
import type {
  UserProfile,
  UpdateProfilePayload,
  WorkspaceMembership,
  WorkspaceMember,
  WorkspaceInvitePayload,
  UpdateMemberRolePayload,
  InvitationInfo,
  AcceptInvitationPayload,
  NotificationSettings,
} from '@/types/profile'

export async function getProfile(): Promise<UserProfile> {
  return apiGet<UserProfile>('/me/profile')
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<UserProfile> {
  return apiPut<UserProfile>('/me/profile', payload)
}

export async function uploadAvatar(file: File): Promise<{ avatarUrl: string }> {
  const formData = new FormData()
  formData.append('file', file)
  const API_BASE = import.meta.env.VITE_API_URL ?? '/api'
  const res = await fetch(`${API_BASE}/me/avatar`, {
    method: 'POST',
    body: formData,
    credentials: 'include',
  })
  if (!res.ok) {
    const text = await res.text()
    const data = text ? JSON.parse(text) : {}
    throw { message: (data as { message?: string })?.message ?? res.statusText, status: res.status }
  }
  return res.json() as Promise<{ avatarUrl: string }>
}

export async function getWorkspaceMemberships(): Promise<WorkspaceMembership[]> {
  return apiGet<WorkspaceMembership[]>('/me/workspaces')
}

export async function leaveWorkspace(workspaceId: string): Promise<void> {
  await apiDelete(`/me/workspaces/${workspaceId}`)
}

export async function getNotificationSettings(): Promise<NotificationSettings> {
  return apiGet<NotificationSettings>('/me/notifications')
}

export async function updateNotificationSettings(
  payload: NotificationSettings
): Promise<NotificationSettings> {
  return apiPut<NotificationSettings>('/me/notifications', payload)
}

export async function exportWorkspaceData(): Promise<Blob> {
  const API_BASE = import.meta.env.VITE_API_URL ?? '/api'
  const res = await fetch(`${API_BASE}/me/export`, {
    method: 'POST',
    credentials: 'include',
  })
  if (!res.ok) throw new Error(res.statusText)
  return res.blob()
}

/** Export workspace; returns a download URL (object URL from blob or API-provided URL). */
export async function exportWorkspace(): Promise<{ downloadUrl?: string }> {
  try {
    const blob = await exportWorkspaceData()
    const url = URL.createObjectURL(blob)
    return { downloadUrl: url }
  } catch {
    throw { message: 'Export failed' }
  }
}

export async function deleteAccount(confirmPhrase?: string): Promise<void> {
  await apiPost('/me/delete', { confirmPhrase: confirmPhrase ?? '' })
}

/** Get invitation details by token (for accept-invite page) */
export async function getInvitationByToken(token: string): Promise<InvitationInfo> {
  return apiGet<InvitationInfo>(`/invitations/${encodeURIComponent(token)}`)
}

/** Accept invitation and join workspace */
export async function acceptInvitation(payload: AcceptInvitationPayload): Promise<{ redirectTo: string }> {
  return apiPost<{ redirectTo: string }>('/invitations/accept', payload)
}

/** List members of the current workspace (admin) */
export async function getWorkspaceMembers(): Promise<WorkspaceMember[]> {
  return apiGet<WorkspaceMember[]>('/workspace/members')
}

/** Invite a user to the current workspace */
export async function inviteWorkspaceMember(payload: WorkspaceInvitePayload): Promise<WorkspaceMember> {
  return apiPost<WorkspaceMember>('/workspace/members', payload)
}

/** Update a workspace member's role */
export async function updateWorkspaceMemberRole(
  memberId: string,
  payload: UpdateMemberRolePayload
): Promise<WorkspaceMember> {
  return apiPut<WorkspaceMember>(`/workspace/members/${memberId}`, payload)
}

/** Remove a member from the current workspace */
export async function removeWorkspaceMember(memberId: string): Promise<void> {
  return apiDelete(`/workspace/members/${memberId}`)
}
