import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import LogoutButton from './LogoutButton'
import { buttonVariants } from '@/components/ui/button-variants'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          StudyResource Manager
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className={buttonVariants({ variant: "ghost" })}>
            Resources
          </Link>
          {user ? (
            <>
              <Link href="/dashboard" className={buttonVariants({ variant: "ghost" })}>
                Dashboard
              </Link>
              <LogoutButton />
            </>
          ) : (
            <Link href="/login" className={buttonVariants({ variant: "default" })}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
