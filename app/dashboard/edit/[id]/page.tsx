import { createClient } from '@/utils/supabase/server'
import ResourceForm from '@/components/ResourceForm'
import { redirect } from 'next/navigation'

export default async function EditResourcePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch the resource to edit
  const { data: resource, error } = await supabase
    .from('resources')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !resource) {
    return (
      <div className="container mx-auto py-10 px-4 text-center">
        <h1 className="text-2xl font-bold text-destructive mb-2">Resource Not Found</h1>
        <p className="text-muted-foreground mb-4">You cannot edit this resource.</p>
        <a href="/dashboard" className="text-primary hover:underline">Return to Dashboard</a>
      </div>
    )
  }

  // Ensure the user owns this resource
  if (resource.user_id !== user.id) {
    return (
      <div className="container mx-auto py-10 px-4 text-center">
        <h1 className="text-2xl font-bold text-destructive mb-2">Unauthorized</h1>
        <p className="text-muted-foreground mb-4">You do not have permission to edit this resource.</p>
        <a href="/dashboard" className="text-primary hover:underline">Return to Dashboard</a>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <ResourceForm userId={user.id} initialData={resource} />
    </div>
  )
}
