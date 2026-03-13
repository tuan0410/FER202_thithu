import { createClient } from '@/utils/supabase/server'
import ResourceCard from '@/components/ResourceCard'

export default async function Home() {
  const supabase = await createClient()

  // Fetch all resources ordered by latest
  const { data: resources, error } = await supabase
    .from('resources')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="container mx-auto py-10 px-4 text-center text-destructive">
        Failed to load resources.
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex flex-col items-center text-center space-y-4 mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Discover Study Resources
        </h1>
        <p className="text-xl text-muted-foreground max-w-[700px]">
          A curated list of helpful links, tutorials, and tools shared by our community.
        </p>
      </div>

      {resources?.length === 0 ? (
        <div className="text-center text-muted-foreground mt-20">
          No resources found. Be the first to share!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {resources?.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}
    </div>
  )
}
