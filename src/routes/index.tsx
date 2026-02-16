import { createBrowserRouter, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/dashboard-layout'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/auth/login'
import { SignupPage } from '@/pages/auth/signup'
import { PasswordResetPage } from '@/pages/auth/password-reset'
import { EmailVerificationPage } from '@/pages/auth/email-verification'
import { DashboardPage } from '@/pages/dashboard'
import { ProjectsPage } from '@/pages/dashboard/projects'
import { ContentPage } from '@/pages/dashboard/content'
import { ResearchPage } from '@/pages/dashboard/research'
import { CalendarPage } from '@/pages/dashboard/calendar'
import { FinancePage } from '@/pages/dashboard/finance'
import { AgentsPage } from '@/pages/dashboard/agents'
import { SettingsPage } from '@/pages/dashboard/settings'
import { AdminPage } from '@/pages/dashboard/admin'
import { AuditPage } from '@/pages/dashboard/audit'
import { WorkspaceUsersPage } from '@/pages/dashboard/workspace-users'
import { NotFoundPage } from '@/pages/errors/not-found'
import { ServerErrorPage } from '@/pages/errors/server-error'
import { PrivacyPage } from '@/pages/legal/privacy'
import { TermsPage } from '@/pages/legal/terms'
import { InvitePage } from '@/pages/invite'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/password-reset', element: <PasswordResetPage /> },
  { path: '/verify-email', element: <EmailVerificationPage /> },
  { path: '/invite/:token', element: <InvitePage /> },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'content', element: <ContentPage /> },
      { path: 'research', element: <ResearchPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'finance', element: <FinancePage /> },
      { path: 'agents', element: <AgentsPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'admin', element: <AdminPage /> },
      { path: 'workspace-users', element: <WorkspaceUsersPage /> },
      { path: 'audit', element: <AuditPage /> },
    ],
  },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/404', element: <NotFoundPage /> },
  { path: '/500', element: <ServerErrorPage /> },
  { path: '*', element: <Navigate to="/404" replace /> },
])
