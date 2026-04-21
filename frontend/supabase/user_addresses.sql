create extension if not exists pgcrypto;

create table if not exists public.user_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  label text not null default 'Saved address',
  full_name text not null,
  phone text not null,
  address_line text not null,
  city text not null,
  pincode text not null,
  gst_number text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.set_updated_at_user_addresses()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_user_addresses_updated_at on public.user_addresses;

create trigger trg_user_addresses_updated_at
before update on public.user_addresses
for each row
execute function public.set_updated_at_user_addresses();

alter table public.user_addresses enable row level security;

drop policy if exists "Users can view their own addresses" on public.user_addresses;
create policy "Users can view their own addresses"
on public.user_addresses
for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own addresses" on public.user_addresses;
create policy "Users can insert their own addresses"
on public.user_addresses
for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own addresses" on public.user_addresses;
create policy "Users can update their own addresses"
on public.user_addresses
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own addresses" on public.user_addresses;
create policy "Users can delete their own addresses"
on public.user_addresses
for delete
using (auth.uid() = user_id);
