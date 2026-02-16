/** User profile as returned by the API */
export interface UserProfile {
  id: string
  email: string
  displayName: string | null
  avatarUrl: string | null
  createdAt: string
  updatedAt: string
}

/** Payload for updating profile */
export interface UpdateProfilePayload {
  displayName?: string
}

/** Workspace membership */
export interface WorkspaceMembership {
  id: string
  workspaceId: string
  workspaceName: string
  role: 'owner' | 'admin' | 'member'
  joinedAt: string
}

/** Invitation info (from token) */
export interface InvitationInfo {
  token: string
  workspaceName: string
  inviterEmail: string
  expiresAt: string
}

/** Accept invitation payload */
export interface AcceptInvitationPayload {
  token: string
  displayName?: string
}

/** Notification preferences */
export interface NotificationSettings {
  emailNotifications: boolean
  inAppNotifications: boolean
  weeklyDigest: boolean
}

/** Role within a workspace (for member management) */
export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer'

/** Workspace member (user in a workspace, for admin member list) */
export interface WorkspaceMember {
  id: string
  email: string
  displayName: string | null
  avatarUrl: string | null
  role: WorkspaceRole
  joinedAt: string
  invitedBy?: string
}

export interface WorkspaceInvitePayload {
  email: string
  role: WorkspaceRole
}

export interface UpdateMemberRolePayload {
  role: WorkspaceRole
}
