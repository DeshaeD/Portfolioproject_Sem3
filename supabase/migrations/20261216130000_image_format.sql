-- How a project image is framed: 'cover' fills the layout's image area,
-- 'phone' is a phone screen with rounded corners, shown 4 x 9 grid cells.
alter table public.projects
  add column image_format text not null default 'cover',
  add constraint image_format_is_known check (image_format in ('cover', 'phone'));
