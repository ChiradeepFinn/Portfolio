-- Casual first-person copy for the project cards.
-- NOT a migration: run it by hand in the Supabase SQL editor when the matching
-- code deploys to production. The pages are prerendered, so redeploy after
-- running it if the deploy went out first.
-- Updates projects.hook and projects.summary only. The summary is also each
-- project page's meta description.

begin;

update public.projects set
  hook = 'Not sure what to do next?',
  summary = 'It gives you one doable thing and remembers when you’ve done it.'
where slug = 'sidequest';

update public.projects set
  hook = 'What would a photo sound like?',
  summary = 'This one translates between photos, music, text and images.'
where slug = 'synesthesia';

update public.projects set
  hook = 'Which five photos should you keep?'
where slug = 'framework';

update public.projects set
  hook = 'What should you learn first?',
  summary = 'Tell it your goal and it maps out what to learn first.'
where slug = 'path';

update public.projects set
  hook = 'Keep every version of a song, and why you changed it.'
where slug = 'stem';

commit;

-- Check: should return the five new hooks.
select slug, hook, summary from public.projects order by position;
