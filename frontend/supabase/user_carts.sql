create extension if not exists pgcrypto;

create table if not exists public.user_carts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.set_updated_at_user_carts()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_user_carts_updated_at on public.user_carts;

create trigger trg_user_carts_updated_at
before update on public.user_carts
for each row
execute function public.set_updated_at_user_carts();

alter table public.user_carts enable row level security;

drop policy if exists "Users can view their own cart" on public.user_carts;
create policy "Users can view their own cart"
on public.user_carts
for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert their own cart" on public.user_carts;
create policy "Users can insert their own cart"
on public.user_carts
for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own cart" on public.user_carts;
create policy "Users can update their own cart"
on public.user_carts
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own cart" on public.user_carts;
create policy "Users can delete their own cart"
on public.user_carts
for delete
using (auth.uid() = user_id);
