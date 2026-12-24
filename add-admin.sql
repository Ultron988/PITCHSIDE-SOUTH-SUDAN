-- Replace YOUR_ADMIN_EMAIL with the email of your existing Supabase Auth user.
-- Run this once in the Supabase SQL editor to grant that account manager access.
insert into public.league_admins (user_id)
select id
from auth.users
where lower(email) = lower('athormonywut15@gmail.com')
on conflict (user_id) do nothing;
