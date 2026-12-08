-- 021_quiz_nepali_translations.sql
-- Lets a daily quiz question have a Nepali version (question + 4 options + explanation).
-- Existing questions keep working; with no Nepali version the English one is shown.
-- The explanation lives in an admin-only table and is released ONLY after a player has
-- answered, so it cannot give the answer away. Run in: Supabase > SQL Editor.

create table if not exists public.quiz_question_translations (
  question_id   uuid not null references public.quiz_questions(id) on delete cascade,
  lang          text not null check (lang in ('ne')),
  question_text text not null check (char_length(trim(question_text)) between 1 and 1000),
  options       jsonb not null
                check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) = 4),
  updated_at    timestamptz not null default now(),
  primary key (question_id, lang)
);
create table if not exists public.quiz_translation_explanations (
  question_id    uuid not null,
  lang           text not null,
  explanation    text,
  primary key (question_id, lang),
  foreign key (question_id, lang) references public.quiz_question_translations(question_id, lang) on delete cascade
);

alter table public.quiz_question_translations     enable row level security;
alter table public.quiz_translation_explanations enable row level security;

drop policy if exists "Public reads published translations" on public.quiz_question_translations;
create policy "Public reads published translations" on public.quiz_question_translations
  for select to anon, authenticated
  using (exists (select 1 from public.quiz_questions q where q.id = question_id and q.status = 'published'));
drop policy if exists "Admins manage translations" on public.quiz_question_translations;
create policy "Admins manage translations" on public.quiz_question_translations
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "Admins manage explanations" on public.quiz_translation_explanations;
create policy "Admins manage explanations" on public.quiz_translation_explanations
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

grant select on public.quiz_question_translations to anon, authenticated;
grant insert, update, delete on public.quiz_question_translations to authenticated;
grant select, insert, update, delete on public.quiz_translation_explanations to authenticated;
grant select, insert, update, delete on public.quiz_question_translations, public.quiz_translation_explanations to service_role;

-- Nepali explanation, only after this player has answered today's question.
create or replace function public.get_quiz_explanation_ne(
  p_assignment_id uuid, p_guest_token_hash text default null)
returns text
language plpgsql stable security definer
set search_path = ''
as $$
declare v_q uuid; v_uid uuid := auth.uid(); v_gid uuid; v_text text;
begin
  select question_id into v_q from public.quiz_daily_assignments
  where id = p_assignment_id and is_published;
  if v_q is null then return null; end if;
  if v_uid is null then
    select id into v_gid from public.guest_quiz_sessions
    where token_hash = p_guest_token_hash and expires_at > now();
  end if;
  if not exists (
    select 1 from public.quiz_attempts a
    where a.assignment_id = p_assignment_id
      and ((v_uid is not null and a.user_id = v_uid)
        or (v_uid is null and v_gid is not null and a.guest_session_id = v_gid))
  ) then return null; end if;
  select explanation into v_text from public.quiz_translation_explanations
  where question_id = v_q and lang = 'ne';
  return v_text;
end $$;
revoke all on function public.get_quiz_explanation_ne(uuid, text) from public;
grant execute on function public.get_quiz_explanation_ne(uuid, text) to anon, authenticated;