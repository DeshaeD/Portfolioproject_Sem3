-- A project name can be a single word ("Gear"), so the second title line becomes optional.
alter table public.projects alter column title_bottom drop not null;

-- Optional link to the project's source code. https only, because it ends up in an href.
alter table public.projects
  add column repo_url text,
  add constraint repo_url_is_https check (repo_url is null or repo_url like 'https://%');
