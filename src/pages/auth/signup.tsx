import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'At least 8 characters'),
  workspaceName: z.string().min(1, 'Workspace name required'),
})

type FormData = z.infer<typeof schema>

export function SignupPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (_data: FormData) => {
    try {
      await new Promise((r) => setTimeout(r, 600))
      toast.success('Account created. Check your email to verify.')
      navigate('/verify-email')
    } catch {
      toast.error('Sign up failed. Try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Create account</CardTitle>
            <CardDescription>Set up your workspace and connect your tools.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" {...register('password')} />
                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="workspaceName">Workspace name</Label>
                <Input id="workspaceName" placeholder="My Workspace" {...register('workspaceName')} />
                {errors.workspaceName && (
                  <p className="text-sm text-destructive">{errors.workspaceName.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <Button type="submit" className="w-full" isLoading={isSubmitting}>
                  Sign up
                </Button>
                <Button type="button" variant="outline" className="w-full" asChild>
                  <a href="/api/auth/github">Continue with GitHub</a>
                </Button>
                <Button type="button" variant="outline" className="w-full" asChild>
                  <a href="/api/auth/google">Continue with Google</a>
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-sm text-muted-foreground text-center w-full">
                Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
