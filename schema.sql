-- Create resources table
create table public.resources (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid references auth.users not null,
  title text not null,
  link text not null,
  category text,
  image_url text
);

-- Enable Row Level Security
alter table public.resources enable row level security;

-- Policies
create policy "Resources are viewable by everyone."
  on public.resources for select
  using ( true );

create policy "Users can insert their own resources."
  on public.resources for insert
  to authenticated
  with check ( auth.uid() = user_id );

create policy "Users can update their own resources."
  on public.resources for update
  to authenticated
  using ( auth.uid() = user_id );

create policy "Users can delete their own resources."
  on public.resources for delete
  to authenticated
  using ( auth.uid() = user_id );

-- Create storage bucket for images
insert into storage.buckets (id, name, public) values ('resource_images', 'resource_images', true);

-- Storage bucket policies
create policy "Images are publicly accessible."
  on storage.objects for select
  using ( bucket_id = 'resource_images' );

create policy "Authenticated users can upload images."
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'resource_images' and
    (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can update their own images."
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'resource_images' and
    (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Users can delete their own images."
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'resource_images' and
    (storage.foldername(name))[1] = auth.uid()::text
  );
