# Pitchside South Sudan

## Local development

```powershell
npm install
npm run dev
```

Without Supabase settings, the app uses browser-local storage as before.

## Shared league setup (Supabase)

The configured app reads shared league records publicly. Only accounts explicitly added to `public.league_admins` can edit them; the app does not offer public sign-up.

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql).
3. In **Authentication → Users**, create your manager account. Disable public sign-ups in the Auth settings.
4. In [`supabase/add-admin.sql`](./supabase/add-admin.sql), replace `YOUR_ADMIN_EMAIL` with the manager account email, then run that SQL in the editor. This grants that one account manager access.
5. Copy [`.env.example`](./.env.example) to `.env.local`. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to the project URL and publishable/anon key from **Project Settings → API**. Never use or expose the service-role key in the browser.
6. Restart the app or rebuild it so Vite reads the environment variables. For a hosted build, add both `VITE_` variables to the hosting provider’s environment settings before deploying.
7. Open the app on the same browser origin where the league was previously saved, choose **Admin sign in**, and sign in. If Supabase has no shared league yet, choose **Publish saved league** to migrate the clubs, players, table, matches, and transfers from that browser. This does not erase its local backup.

Visitors can browse the shared league without an account. Manager permissions are enforced by Supabase Row Level Security, not only by hidden interface controls. Local browser data is not automatically uploaded or merged after the first publish.

Different local origins (for example, `localhost` and `127.0.0.1`, or different ports) have separate browser storage. Start the configured version at the origin containing the data you intend to publish.
