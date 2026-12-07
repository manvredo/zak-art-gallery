-- Customers can register accounts, so "authenticated" must not mean "admin".
-- Writing (and reading private tables) is now limited to the shop owner.
-- Public reading, favorites and sending reviews stay as they were.

begin;

create or replace function public.is_admin() returns boolean
  language sql stable
  as $$ select coalesce(lower(auth.jwt() ->> 'email') = 'info@manfredzak.com', false) $$;

-- Every policy that so far allowed any logged-in user
do $$
declare p record;
begin
  for p in
    select tablename, policyname, qual, with_check
    from pg_policies
    where schemaname = 'public'
      and (coalesce(qual, '') like '%auth.role() = ''authenticated''%'
        or coalesce(with_check, '') like '%auth.role() = ''authenticated''%')
  loop
    execute format('alter policy %I on public.%I', p.policyname, p.tablename)
      || case when p.qual is not null then ' using (public.is_admin())' else '' end
      || case when p.with_check is not null then ' with check (public.is_admin())' else '' end;
  end loop;

  -- vita: any logged-in user could change everything
  for p in
    select tablename, policyname from pg_policies
    where schemaname = 'public' and tablename = 'vita' and cmd = 'ALL'
  loop
    execute format('alter policy %I on public.vita using (public.is_admin()) with check (public.is_admin())', p.policyname);
  end loop;

  -- content: every customer could publish own articles; drop the old rules
  -- (including a leftover with a placeholder e-mail address)
  for p in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'content' and roles = '{authenticated}'
  loop
    execute format('drop policy %I on public.content', p.policyname);
  end loop;
end $$;

create policy "Content admin all"
  on public.content for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

commit;
