import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button-variants'
import Link from 'next/link'
import Image from 'next/image'
import { Trash, Edit } from 'lucide-react'

type Resource = {
  id: string
  title: string
  link: string
  category: string | null
  image_url: string | null
}

export default function ResourceCard({
  resource,
  showActions = false,
  onDelete,
}: {
  resource: Resource
  showActions?: boolean
  onDelete?: (id: string) => void
}) {
  return (
    <Card className="flex flex-col overflow-hidden h-full">
      <div className="relative w-full h-48 bg-muted">
        {resource.image_url ? (
          <Image
            src={resource.image_url}
            alt={resource.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex w-full h-full items-center justify-center text-muted-foreground">
            No Image
          </div>
        )}
      </div>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-xl line-clamp-2" title={resource.title}>
            {resource.title}
          </CardTitle>
          {resource.category && (
            <Badge variant="secondary" className="whitespace-nowrap shrink-0">
              {resource.category}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <a 
          href={resource.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-sm text-primary hover:underline line-clamp-1"
          title={resource.link}
        >
          {resource.link}
        </a>
      </CardContent>
      {showActions && (
        <CardFooter className="pt-0 flex gap-2 justify-end">
          <Link href={`/dashboard/edit/${resource.id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Link>
          <Button variant="destructive" size="sm" onClick={() => onDelete?.(resource.id)}>
            <Trash className="w-4 h-4 mr-2" />
            Delete
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
