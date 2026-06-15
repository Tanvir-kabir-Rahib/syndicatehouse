# Syndicate House

A production-oriented academic resource platform for Islamic University of Technology students. It combines a Discord-like course workspace, a Notion-like information hierarchy, and a Drive-like private document library.

## What is included

- Next.js App Router, React 19, TypeScript, Tailwind CSS 4
- Reusable shadcn-style UI primitives, dark mode, responsive app shell
- Whitelist-only Supabase authentication and role-based access
- Roles: `super_admin`, `admin`, `moderator`, and `member`
- Dashboard, library, course spaces, bookmarks, uploads, PDF preview, comments
- Admin access management, bulk email approval, moderation queue, and audit log
- Private Supabase Storage bucket with signed-access-compatible RLS
- PostgreSQL migration with RLS, security-definer helpers, mutation guards, and indexes
- Credential-free demo mode for reviewing the complete interface

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). In demo mode, use:

- `student@example.com` for the member experience
- `admin@example.com` for the admin experience
- Any password containing at least 6 characters

## Supabase setup

1. Create a Supabase project.
2. Install the Supabase CLI and link the project, or use the SQL editor.
3. Apply `supabase/migrations/202606130001_initial_schema.sql`.
4. Apply `supabase/seed.sql`.
5. Copy `.env.example` to `.env.local` and provide:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-secret-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEMO_MODE=false
```

`SUPABASE_SECRET_KEY` is server-only. A legacy `SUPABASE_SERVICE_ROLE_KEY` also works. Never expose either through a `NEXT_PUBLIC_` variable or commit it.

### Authentication configuration

Disable public sign-ups in Supabase Auth if accounts are provisioned by administrators. Before inviting or creating a user, add their lowercase email to `allowed_emails`. The `handle_new_user` database trigger is a second enforcement boundary: an Auth user cannot receive a profile unless their email is approved.

The placeholders in `supabase/seed.sql` should be replaced before production.

## Private files

The migration creates a private `notes` bucket with a 25 MB PDF-only limit. Object paths use:

```text
{department}/{batch}/{courseId}/{noteId}/{filename}
```

Because the bucket itself is named `notes`, the complete logical path is:

```text
notes/{department}/{batch}/{courseId}/{noteId}/{filename}
```

Do not make the bucket public. Generate short-lived signed URLs from a server route or server action after checking `can_access_note`. The storage RLS policy also verifies the matching `notes.file_path` row.

## Security model

- `allowed_emails` is the source of truth for initial role, department, and batch.
- `profiles.status = active` is required by every member-facing policy.
- Members cannot publish their own notes or change protected profile fields.
- Batch notes require the same batch.
- Department notes require the same department.
- Course notes require a `course_members` record.
- Uploaders may edit/delete only their pending notes.
- Moderators can review notes and hide comments.
- Admin actions are recorded by database triggers in `audit_logs`.
- View/download counts use authorization-aware database functions.

The service-role client is used only for the pre-authentication whitelist lookup. All normal data access uses the user session and RLS.

## Validation and commands

```bash
npm run typecheck
npm run lint
npm run build
```

The UI falls back to typed demo data when Supabase is not configured. With production credentials, server actions use Supabase Auth, PostgreSQL, and private Storage.
