-- Row level security for blog_posts, projects, client_reviews and blog_comments.
-- Already run on the live database on 2026-12-24. Kept here as a record.
-- "authenticated" means every signed-in user is an admin, so keep public sign-ups off in Supabase.
-- Protects the 4 open tables. Safe to run more than once. All or nothing: if anything fails, nothing changes.
begin;

-- Blog posts: visitors read published ones only. Signed-in admins can do everything.
alter table public.blog_posts enable row level security;
drop policy if exists "Public read published posts" on public.blog_posts;
drop policy if exists "Admins manage posts" on public.blog_posts;
create policy "Public read published posts" on public.blog_posts for select to anon using (is_published = true);
create policy "Admins manage posts" on public.blog_posts for all to authenticated using (true) with check (true);

-- Case studies: same.
alter table public.projects enable row level security;
drop policy if exists "Public read published projects" on public.projects;
drop policy if exists "Admins manage projects" on public.projects;
create policy "Public read published projects" on public.projects for select to anon using (is_published = true);
create policy "Admins manage projects" on public.projects for all to authenticated using (true) with check (true);

-- Client reviews: same.
alter table public.client_reviews enable row level security;
drop policy if exists "Public read published reviews" on public.client_reviews;
drop policy if exists "Admins manage reviews" on public.client_reviews;
create policy "Public read published reviews" on public.client_reviews for select to anon using (is_published = true);
create policy "Admins manage reviews" on public.client_reviews for all to authenticated using (true) with check (true);

-- Comments: visitors can post (waiting for approval) and read approved ones, but never see email addresses.
alter table public.blog_comments enable row level security;
drop policy if exists "Public read approved comments" on public.blog_comments;
drop policy if exists "Public post comments" on public.blog_comments;
drop policy if exists "Admins manage comments" on public.blog_comments;
create policy "Public read approved comments" on public.blog_comments for select to anon using (is_approved = true);
create policy "Public post comments" on public.blog_comments for insert to anon with check (is_approved = false);
create policy "Admins manage comments" on public.blog_comments for all to authenticated using (true) with check (true);
revoke select on public.blog_comments from anon;
grant select (id, post_slug, name, website, content, is_approved, created_at, updated_at) on public.blog_comments to anon;

commit;
