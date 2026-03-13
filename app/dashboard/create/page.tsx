import { createClient } from '@/utils/supabase/server'
import ResourceForm from '@/components/ResourceForm'
import { redirect } from 'next/navigation'

export default async function CreateResourcePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <ResourceForm userId={user.id} />
    </div>
  )
}
