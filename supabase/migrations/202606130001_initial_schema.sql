-- Syndicate House: initial production schema
-- Apply with `supabase db push` or paste into the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table public.allowed_emails (
  id uuid primary key default gen_random_uuid(),
  email text unique not null check (email = lower(trim(email))),
  role text not null default 'member' check (role in ('super_admin', 'admin', 'moderator', 'member')),
  department text,
  batch text,
  added_by uuid,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text unique not null,
  avatar_url text,
  department text,
  batch text,
  role text not null default 'member' check (role in ('super_admin', 'admin', 'moderator', 'member')),
  status text not null default 'active' check (status in ('active', 'banned', 'pending')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.allowed_emails
  add constraint allowed_emails_added_by_fkey
  foreign key (added_by) references public.profiles(id) on delete set null;

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  short_code text unique not null,
  created_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  course_code text not null,
  course_name text not null,
  department_id uuid not null references public.departments(id) on delete restrict,
  semester int not null check (semester between 1 and 8),
  created_at timestamptz not null default now(),
  unique (course_code, department_id)
);

create table public.course_members (
  course_id uuid not null references public.courses(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (course_id, user_id)
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 140),
  description text not null default '' check (char_length(description) <= 1500),
  course_id uuid not null references public.courses(id) on delete restrict,
  uploader_id uuid not null references public.profiles(id) on delete restrict,
  department text not null,
  batch text not null,
  semester int not null check (semester between 1 and 8),
  teacher_name text,
  note_type text not null check (note_type in ('lecture', 'lab_report', 'assignment', 'previous_question', 'book', 'reference')),
  file_name text not null,
  file_path text unique not null,
  file_size bigint not null check (file_size > 0 and file_size <= 26214400),
  mime_type text not null check (mime_type = 'application/pdf'),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  visibility text not null default 'batch' check (visibility in ('batch', 'department', 'course')),
  views int not null default 0 check (views >= 0),
  downloads int not null default 0 check (downloads >= 0),
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  note_id uuid not null references public.notes(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_comment_id uuid references public.comments(id) on delete cascade,
  content text not null check (char_length(trim(content)) between 1 and 3000),
  is_deleted boolean not null default false,
  is_hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  name text unique not null check (char_length(name) between 1 and 32)
);

create table public.note_tags (
  note_id uuid not null references public.notes(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (note_id, tag_id)
);

create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  note_id uuid not null references public.notes(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, note_id)
);

create table public.note_votes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  note_id uuid not null references public.notes(id) on delete cascade,
  vote_type text not null default 'upvote' check (vote_type = 'upvote'),
  created_at timestamptz not null default now(),
  unique (user_id, note_id)
);

create table public.comment_reports (
  id uuid primary key default gen_random_uuid(),
  comment_id uuid not null references public.comments(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (char_length(reason) between 4 and 500),
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  reviewed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (comment_id, reporter_id)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index notes_status_created_idx on public.notes (status, created_at desc);
create index notes_course_status_idx on public.notes (course_id, status);
create index notes_scope_idx on public.notes (department, batch, visibility);
create index comments_note_created_idx on public.comments (note_id, created_at);
create index audit_logs_created_idx on public.audit_logs (created_at desc);
create index allowed_emails_email_lower_idx on public.allowed_emails (lower(email));

-- Authorization helpers use security definer to avoid recursive profile RLS.
create or replace function public.current_profile()
returns public.profiles
language sql
stable
security definer
set search_path = public
as $$
  select p from public.profiles p where p.id = auth.uid();
$$;

create or replace function public.is_active_member()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and status = 'active'
  );
$$;

create or replace function public.has_role(required_role text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select case role
      when 'super_admin' then 3
      when 'admin' then 2
      when 'moderator' then 1
      else 0
    end >= case required_role
      when 'super_admin' then 3
      when 'admin' then 2
      when 'moderator' then 1
      else 0
    end
    from public.profiles
    where id = auth.uid() and status = 'active'
  ), false);
$$;

create or replace function public.can_access_note(note_row public.notes)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_active_member() and (
    note_row.uploader_id = auth.uid()
    or public.has_role('moderator')
    or (
      note_row.status = 'approved'
      and (
        (note_row.visibility = 'batch' and exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.batch = note_row.batch
        ))
        or (note_row.visibility = 'department' and exists (
          select 1 from public.profiles p
          where p.id = auth.uid() and p.department = note_row.department
        ))
        or (note_row.visibility = 'course' and exists (
          select 1 from public.course_members cm
          where cm.user_id = auth.uid() and cm.course_id = note_row.course_id
        ))
      )
    )
  );
$$;

grant execute on function public.is_active_member() to authenticated;
grant execute on function public.has_role(text) to authenticated;
grant execute on function public.can_access_note(public.notes) to authenticated;

-- Only whitelisted emails become profiles. This trigger is the final server-side gate.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  allowed public.allowed_emails%rowtype;
begin
  select * into allowed
  from public.allowed_emails
  where email = lower(new.email)
  limit 1;

  if allowed.id is null then
    raise exception 'Email is not approved for Syndicate House';
  end if;

  insert into public.profiles (id, full_name, email, department, batch, role, status)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    lower(new.email),
    allowed.department,
    allowed.batch,
    allowed.role,
    'active'
  )
  on conflict (id) do update
    set email = excluded.email,
        department = excluded.department,
        batch = excluded.batch,
        role = excluded.role,
        status = 'active',
        updated_at = now();
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert or update of email on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
for each row execute procedure public.set_updated_at();
create trigger notes_set_updated_at before update on public.notes
for each row execute procedure public.set_updated_at();
create trigger comments_set_updated_at before update on public.comments
for each row execute procedure public.set_updated_at();

-- Stop members from elevating privileges or publishing their own uploads.
create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() = old.id and not public.has_role('admin') then
    new.role = old.role;
    new.status = old.status;
    new.email = old.email;
    new.department = old.department;
    new.batch = old.batch;
  end if;
  return new;
end;
$$;
create trigger profiles_protect_fields before update on public.profiles
for each row execute procedure public.protect_profile_fields();

create or replace function public.protect_note_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_role('moderator') then
    new.status = old.status;
    new.reviewed_by = old.reviewed_by;
    new.reviewed_at = old.reviewed_at;
    new.rejection_reason = old.rejection_reason;
    new.uploader_id = old.uploader_id;
    new.file_path = old.file_path;
  elsif new.status is distinct from old.status then
    new.reviewed_by = auth.uid();
    new.reviewed_at = now();
  end if;
  return new;
end;
$$;
create trigger notes_protect_fields before update on public.notes
for each row execute procedure public.protect_note_fields();

create or replace function public.write_audit_log()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  record_id uuid;
begin
  record_id := coalesce((to_jsonb(new) ->> 'id')::uuid, (to_jsonb(old) ->> 'id')::uuid);
  insert into public.audit_logs (actor_id, action, target_type, target_id, metadata)
  values (
    auth.uid(),
    tg_op || '_' || tg_table_name,
    tg_table_name,
    record_id,
    jsonb_build_object(
      'old_status', case when tg_op <> 'INSERT' then to_jsonb(old) ->> 'status' else null end,
      'new_status', case when tg_op <> 'DELETE' then to_jsonb(new) ->> 'status' else null end
    )
  );
  return coalesce(new, old);
end;
$$;

create trigger audit_allowed_emails after insert or update or delete on public.allowed_emails
for each row execute procedure public.write_audit_log();
create trigger audit_notes after insert or update or delete on public.notes
for each row execute procedure public.write_audit_log();
create trigger audit_profiles after update on public.profiles
for each row execute procedure public.write_audit_log();

alter table public.profiles enable row level security;
alter table public.allowed_emails enable row level security;
alter table public.departments enable row level security;
alter table public.courses enable row level security;
alter table public.course_members enable row level security;
alter table public.notes enable row level security;
alter table public.comments enable row level security;
alter table public.tags enable row level security;
alter table public.note_tags enable row level security;
alter table public.bookmarks enable row level security;
alter table public.note_votes enable row level security;
alter table public.comment_reports enable row level security;
alter table public.audit_logs enable row level security;

create policy "active members can view profiles"
  on public.profiles for select to authenticated
  using (public.is_active_member());
create policy "users can update own profile"
  on public.profiles for update to authenticated
  using (id = auth.uid() and public.is_active_member())
  with check (id = auth.uid());
create policy "admins can update profiles"
  on public.profiles for update to authenticated
  using (public.has_role('admin')) with check (public.has_role('admin'));

create policy "users can see own whitelist record"
  on public.allowed_emails for select to authenticated
  using (email = lower(auth.jwt() ->> 'email') or public.has_role('admin'));
create policy "admins insert allowed emails"
  on public.allowed_emails for insert to authenticated
  with check (public.has_role('admin') and added_by = auth.uid());
create policy "admins update allowed emails"
  on public.allowed_emails for update to authenticated
  using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "admins delete allowed emails"
  on public.allowed_emails for delete to authenticated
  using (public.has_role('admin'));

create policy "members view departments" on public.departments for select to authenticated using (public.is_active_member());
create policy "admins manage departments" on public.departments for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "members view courses" on public.courses for select to authenticated using (public.is_active_member());
create policy "admins manage courses" on public.courses for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "members view own course memberships" on public.course_members for select to authenticated using (user_id = auth.uid() or public.has_role('moderator'));
create policy "admins manage course memberships" on public.course_members for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));

create policy "authorized users view notes"
  on public.notes for select to authenticated using (public.can_access_note(notes));
create policy "members upload pending notes"
  on public.notes for insert to authenticated
  with check (public.is_active_member() and uploader_id = auth.uid() and status = 'pending');
create policy "uploaders edit pending notes"
  on public.notes for update to authenticated
  using (uploader_id = auth.uid() and status = 'pending')
  with check (uploader_id = auth.uid());
create policy "moderators review notes"
  on public.notes for update to authenticated
  using (public.has_role('moderator')) with check (public.has_role('moderator'));
create policy "uploaders delete pending notes"
  on public.notes for delete to authenticated
  using ((uploader_id = auth.uid() and status = 'pending') or public.has_role('moderator'));

create policy "authorized users view comments"
  on public.comments for select to authenticated
  using (exists (select 1 from public.notes n where n.id = note_id and public.can_access_note(n)));
create policy "members create comments"
  on public.comments for insert to authenticated
  with check (
    public.is_active_member()
    and user_id = auth.uid()
    and exists (select 1 from public.notes n where n.id = note_id and n.status = 'approved' and public.can_access_note(n))
  );
create policy "users edit own comments"
  on public.comments for update to authenticated
  using (user_id = auth.uid() or public.has_role('moderator'))
  with check (user_id = auth.uid() or public.has_role('moderator'));
create policy "users delete own comments"
  on public.comments for delete to authenticated
  using (user_id = auth.uid() or public.has_role('moderator'));

create policy "members view tags" on public.tags for select to authenticated using (public.is_active_member());
create policy "members create tags" on public.tags for insert to authenticated with check (public.is_active_member());
create policy "members view note tags" on public.note_tags for select to authenticated using (
  exists (select 1 from public.notes n where n.id = note_id and public.can_access_note(n))
);
create policy "uploaders tag own notes" on public.note_tags for insert to authenticated with check (
  exists (select 1 from public.notes n where n.id = note_id and n.uploader_id = auth.uid() and n.status = 'pending')
);

create policy "users manage own bookmarks" on public.bookmarks for all to authenticated
  using (user_id = auth.uid()) with check (
    user_id = auth.uid() and exists (select 1 from public.notes n where n.id = note_id and public.can_access_note(n))
  );
create policy "users manage own votes" on public.note_votes for all to authenticated
  using (user_id = auth.uid()) with check (
    user_id = auth.uid() and exists (select 1 from public.notes n where n.id = note_id and public.can_access_note(n))
  );
create policy "users view own reports" on public.comment_reports for select to authenticated
  using (reporter_id = auth.uid() or public.has_role('moderator'));
create policy "members create reports" on public.comment_reports for insert to authenticated
  with check (reporter_id = auth.uid() and public.is_active_member());
create policy "moderators resolve reports" on public.comment_reports for update to authenticated
  using (public.has_role('moderator')) with check (public.has_role('moderator'));
create policy "moderators view audit logs" on public.audit_logs for select to authenticated
  using (public.has_role('moderator'));

-- Audit rows are trigger-only for authenticated clients.
revoke insert, update, delete on public.audit_logs from authenticated;

-- Create a private storage bucket. Signed URLs must be generated on the server.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('notes', 'notes', false, 26214400, array['application/pdf'])
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "authorized users read note files"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'notes'
    and exists (
      select 1 from public.notes n
      where n.file_path = name and public.can_access_note(n)
    )
  );

create policy "active members upload note files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'notes'
    and public.is_active_member()
    and lower(storage.extension(name)) = 'pdf'
  );

create policy "owners and moderators delete note files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'notes'
    and exists (
      select 1 from public.notes n
      where n.file_path = name
        and ((n.uploader_id = auth.uid() and n.status = 'pending') or public.has_role('moderator'))
    )
  );

-- Atomic, authorization-aware counters.
create or replace function public.increment_note_views(note_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.notes n set views = views + 1
  where n.id = note_id and public.can_access_note(n);
end;
$$;

create or replace function public.increment_note_downloads(note_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.notes n set downloads = downloads + 1
  where n.id = note_id and public.can_access_note(n);
end;
$$;

grant execute on function public.increment_note_views(uuid) to authenticated;
grant execute on function public.increment_note_downloads(uuid) to authenticated;
