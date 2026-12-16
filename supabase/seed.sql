-- Starting content. To add a project, insert a row like these (Supabase Table Editor works too).
-- sort_order decides position; leave gaps (10, 20, 30…) so you can slot projects in between later.

insert into public.projects
  (slug, sort_order, kicker, title_top, title_top_style, title_bottom, title_bottom_style, body, tools, image_url, image_alt, image_format, caption, live_url)
values
  ('gear', 10, 'team project', 'Gear', 'solid', null, 'solid',
   'An application that serves as a vault for personal data, supporting its users on a lifelong learning journey.',
   array['Nuxt','Typescript','Tailwind css','Figma'],
   '/img/gear-home.png', 'The home screen of the Gear app, in Dutch, with links to the user''s vault and plans and a list of recent items', 'phone', 'Home screen',
   'https://gear-snowy.vercel.app'),
  ('type-study', 20, 'self-initiated', 'Type', 'pale', 'Study', 'outline',
   'A set of generated posters exploring how far a grid can be pushed before a layout stops being readable. Each one is drawn in canvas from a seed, so the series is never the same twice.',
   array['Canvas','Vanilla js','Variable fonts'], null, null, 'cover', 'Poster series', null);
