'use client'

import { useState } from 'react'
import { login, signup } from '@/app/auth-actions/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)

  async function clientAction(formData: FormData) {
    const action = isLogin ? login : signup;
    const result = await action(formData)
    
    // Server action redirects on success, if there's no result it succeeded.
    if (result?.error) {
      toast.error(result.error)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <form action={clientAction}>
          <CardHeader>
            <CardTitle className="text-2xl">{isLogin ? 'Login' : 'Sign up'}</CardTitle>
            <CardDescription>
              {isLogin ? 'Enter your email below to login to your account.' : 'Create a new account.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full">{isLogin ? 'Sign in' : 'Create account'}</Button>
            <button
              type="button"
              className="text-sm underline"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
            </button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
