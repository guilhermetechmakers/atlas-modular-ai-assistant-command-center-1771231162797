import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

const requestSchema = z.object({ email: z.string().email('Invalid email') })
const resetSchema = z.object({
  token: z.string().min(1, 'Token required'),
  password: z.string().min(8, 'At least 8 characters'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { message: 'Passwords must match', path: ['confirm'] })

type RequestForm = z.infer<typeof requestSchema>
type ResetForm = z.infer<typeof resetSchema>

export function PasswordResetPage() {
  const [step, setStep] = useState<'request' | 'reset' | 'success'>('request')
  const requestForm = useForm<RequestForm>({ resolver: zodResolver(requestSchema) })
  const resetForm = useForm<ResetForm>({ resolver: zodResolver(resetSchema) })

  const onRequest = async (_data: RequestForm) => {
    try {
      await new Promise((r) => setTimeout(r, 500))
      toast.success('If an account exists, we sent a reset link.')
      setStep('reset')
    } catch {
      toast.error('Something went wrong.')
    }
  }

  const onReset = async (_data: ResetForm) => {
    try {
      await new Promise((r) => setTimeout(r, 500))
      toast.success('Password updated. You can log in now.')
      setStep('success')
    } catch {
      toast.error('Reset failed. Check the link or try again.')
    }
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Password reset</CardTitle>
            <CardDescription>Your password has been updated. Log in with your new password.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild className="w-full"><Link to="/login">Log in</Link></Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  if (step === 'reset') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Set new password</CardTitle>
            <CardDescription>Enter the token from your email and choose a new password.</CardDescription>
          </CardHeader>
          <form onSubmit={resetForm.handleSubmit(onReset)}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="token">Reset token</Label>
                <Input id="token" {...resetForm.register('token')} />
                {resetForm.formState.errors.token && (
                  <p className="text-sm text-destructive">{resetForm.formState.errors.token.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">New password</Label>
                <Input id="password" type="password" {...resetForm.register('password')} />
                {resetForm.formState.errors.password && (
                  <p className="text-sm text-destructive">{resetForm.formState.errors.password.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm">Confirm password</Label>
                <Input id="confirm" type="password" {...resetForm.register('confirm')} />
                {resetForm.formState.errors.confirm && (
                  <p className="text-sm text-destructive">{resetForm.formState.errors.confirm.message}</p>
                )}
              </div>
              <Button type="submit" className="w-full" isLoading={resetForm.formState.isSubmitting}>
                Reset password
              </Button>
            </CardContent>
          </form>
          <CardFooter>
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Back to login</Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Reset password</CardTitle>
          <CardDescription>Enter your email and we&apos;ll send a reset link.</CardDescription>
        </CardHeader>
        <form onSubmit={requestForm.handleSubmit(onRequest)}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...requestForm.register('email')} />
              {requestForm.formState.errors.email && (
                <p className="text-sm text-destructive">{requestForm.formState.errors.email.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" isLoading={requestForm.formState.isSubmitting}>
              Send reset link
            </Button>
          </CardContent>
        </form>
        <CardFooter>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Back to login</Link>
        </CardFooter>
      </Card>
    </div>
  )
}

