'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import Image from 'next/image'

type Resource = {
  id?: string
  title: string
  link: string
  category: string
  image_url: string
}

export default function ResourceForm({
  initialData,
  userId,
}: {
  initialData?: Resource
  userId: string
}) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(initialData?.image_url || null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    const title = formData.get('title') as string
    const link = formData.get('link') as string
    const category = formData.get('category') as string
    
    let imageUrl = initialData?.image_url || ''

    if (file) {
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}/${Date.now()}.${fileExt}`

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('resource_images')
        .upload(fileName, file, { upsert: true })

      if (uploadError) {
        toast.error('Image upload failed: ' + uploadError.message)
        setLoading(false)
        return
      }

      const { data: publicUrlData } = supabase.storage
        .from('resource_images')
        .getPublicUrl(fileName)
        
      imageUrl = publicUrlData.publicUrl
    }

    if (!imageUrl) {
      toast.error('An image is required')
      setLoading(false)
      return
    }

    const payload = { title, link, category, image_url: imageUrl, user_id: userId }

    if (initialData?.id) {
      // Update
      const { error } = await supabase.from('resources').update(payload).eq('id', initialData.id)
      if (error) {
        toast.error('Update failed: ' + error.message)
      } else {
        toast.success('Resource updated!')
        router.push('/dashboard')
        router.refresh()
      }
    } else {
      // Create
      const { error } = await supabase.from('resources').insert([payload])
      if (error) {
        toast.error('Creation failed: ' + error.message)
      } else {
        toast.success('Resource created!')
        router.push('/dashboard')
        router.refresh()
      }
    }
    
    setLoading(false)
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="text-2xl">{initialData ? 'Edit Resource' : 'Add New Resource'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title (Required)</Label>
            <Input id="title" name="title" required defaultValue={initialData?.title} placeholder="e.g., Intro to Next.js" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="link">Link/URL (Required)</Label>
            <Input id="link" name="link" type="url" required defaultValue={initialData?.link} placeholder="https://..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category (Optional)</Label>
            <Input id="category" name="category" defaultValue={initialData?.category || ''} placeholder="e.g., UI/UX, AI, Next.js" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image Avatar/Thumbnail (Required if no initial image)</Label>
            <Input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} required={!initialData?.image_url} />
            {preview && (
              <div className="relative mt-4 w-32 h-32 border rounded overflow-hidden">
                <Image src={preview} alt="Preview" fill className="object-cover" />
              </div>
            )}
          </div>

        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" type="button" onClick={() => router.back()} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Resource'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
