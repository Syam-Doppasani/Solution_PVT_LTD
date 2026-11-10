-- WhiteSea Labs project enquiry storage.
-- Run this in the Supabase SQL Editor for the project connected to the website.
create extension if not exists pgcrypto;
create table if not exists public.project_enquiries(
 id uuid primary key default gen_random_uuid(),
 full_name text not null,
 email text not null,
 phone text,
 company text,
 website text,
 country text,
 service text not null,
 budget text,
 message text not null,
 source text not null default 'website',
 referrer text,
 consent boolean not null default false,
 ip_address inet,
 user_agent text,
 status text not null default 'new' check(status in('new','reviewing','contacted','qualified','closed','spam')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists project_enquiries_created_at_idx on public.project_enquiries(created_at desc);
create index if not exists project_enquiries_email_created_at_idx on public.project_enquiries(email,created_at desc);
create index if not exists project_enquiries_status_created_at_idx on public.project_enquiries(status,created_at desc);
alter table public.project_enquiries enable row level security;
revoke all on table public.project_enquiries from anon,authenticated;
grant select,insert,update,delete on table public.project_enquiries to service_role;
