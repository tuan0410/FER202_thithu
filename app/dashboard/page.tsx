import { createClient } from '@/utils/supabase/server'
import DashboardResourceListItem from '@/components/DashboardResourceListItem'
import { buttonVariants } from '@/components/ui/button-variants'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch only the user's resources
  const { data: resources } = await supabase
    .from('resources')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your personal study resources here.</p>
        </div>
        <Link href="/dashboard/create" className={buttonVariants()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Resource
        </Link>
      </div>

      {resources?.length === 0 ? (
        <div className="text-center p-12 bg-card rounded-lg border border-dashed">
          <p className="text-muted-foreground mb-4">You have not added any resources yet.</p>
          <Link href="/dashboard/create" className={buttonVariants({ variant: "outline" })}>Add First Resource</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {resources?.map((resource) => (
            <DashboardResourceListItem key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}
