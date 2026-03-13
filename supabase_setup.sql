-- SQL Setup Instructions for Supabase

-- 1. Create the `resources` table
CREATE TABLE IF NOT EXISTS public.resources (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  title text NOT NULL,
  link text NOT NULL,
  category text,
  image_url text NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL
);

-- 2. Enable Row Level Security (RLS) on the `resources` table
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies for the `resources` table
-- Allow anyone to read all resources
CREATE POLICY "Enable read access for all users" ON public.resources
  FOR SELECT USING (true);

-- Allow authenticated users to insert their own resources
CREATE POLICY "Enable insert for authenticated users only" ON public.resources
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own resources
CREATE POLICY "Enable update for users based on user_id" ON public.resources
  FOR UPDATE USING (auth.uid() = user_id);

-- Allow users to delete their own resources
CREATE POLICY "Enable delete for users based on user_id" ON public.resources
  FOR DELETE USING (auth.uid() = user_id);


-- 4. Create a storage bucket for images
-- Go to Storage in Supabase Dashboard and create a new bucket named 'resource_images'
-- Make sure it is set to "Public Bucket"
BEGIN;
  INSERT INTO storage.buckets (id, name, public) 
  VALUES ('resource_images', 'resource_images', true)
  ON CONFLICT (id) DO NOTHING;
COMMIT;

-- 5. Enable RLS on storage objects
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 6. Create Storage Policies
-- Allow anyone to read images
CREATE POLICY "Public Access" ON storage.objects
  FOR SELECT USING (bucket_id = 'resource_images');

-- Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload images" ON storage.objects
  FOR INSERT WITH CHECK (
    auth.uid() IS NOT NULL AND 
    bucket_id = 'resource_images'
  );
