import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Mail } from 'lucide-react'

export function EmailVerificationPage() {
  const [resendCooldown, setResendCooldown] = useState(0)

  const handleResend = async () => {
    if (resendCooldown > 0) return
    try {
      await new Promise((r) => setTimeout(r, 400))
      toast.success('Verification email sent. Check your inbox.')
      setResendCooldown(60)
      const id = setInterval(() => {
        setResendCooldown((c) => {
          if (c <= 1) clearInterval(id)
          return Math.max(0, c - 1)
        })
      }, 1000)
    } catch {
      toast.error('Could not send. Try again later.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-center mb-2">
            <Mail className="h-12 w-12 text-primary" />
          </div>
          <CardTitle>Verify your email</CardTitle>
          <CardDescription>
            We sent a verification link to your email. Click it to activate your account and complete OAuth setup.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            Didn&apos;t get the email? Check spam or request a new link below. Rate limit: one email per minute.
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={resendCooldown > 0}
          >
            {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend verification email'}
          </Button>
        </CardContent>
        <CardFooter>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground w-full text-center">
            Back to login
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
