-- Projects link to the live product instead of the source code.
-- The old values are repository links, so they are cleared rather than carried over.
alter table public.projects rename column repo_url to live_url;
alter table public.projects rename constraint repo_url_is_https to live_url_is_https;
update public.projects set live_url = null;
update public.projects set live_url = 'https://gear-snowy.vercel.app' where slug = 'gear';
