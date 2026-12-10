-- 022_quiz_question_bank.sql  (run AFTER 021)
-- A bank of ready-made bilingual quiz questions (batch 1 = 15). Nothing goes live by itself:
-- a question is published only when you (or the admin) pick it for a date.
-- Proofread the Nepali before using. Run in: Supabase > SQL Editor.

create table if not exists public.quiz_bank (
  id               uuid primary key default gen_random_uuid(),
  topic            text not null,
  difficulty       public.question_difficulty not null default 'easy',
  question_en      text not null unique,
  options_en       jsonb not null check (jsonb_typeof(options_en) = 'array' and jsonb_array_length(options_en) = 4),
  correct_position smallint not null check (correct_position between 1 and 4),
  explanation_en   text not null,
  question_ne      text not null,
  options_ne       jsonb not null check (jsonb_typeof(options_ne) = 'array' and jsonb_array_length(options_ne) = 4),
  explanation_ne   text not null,
  status           text not null default 'unused' check (status in ('unused', 'used', 'retired')),
  used_on          date,
  created_at       timestamptz not null default now()
);
alter table public.quiz_bank enable row level security;
drop policy if exists "Admins manage quiz bank" on public.quiz_bank;
create policy "Admins manage quiz bank" on public.quiz_bank
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
grant select, insert, update, delete on public.quiz_bank to authenticated, service_role;

-- Core publisher (no login check; callable from the SQL Editor only).
create or replace function public.publish_bank_question(p_bank_id uuid, p_quiz_date date, p_user uuid default null)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare b public.quiz_bank%rowtype; v_q uuid; v_id uuid; v_opts uuid[] := '{}'; i int;
begin
  select * into b from public.quiz_bank where id = p_bank_id for update;
  if not found then raise exception 'Bank question not found'; end if;
  if p_quiz_date is null or p_quiz_date < (now() at time zone 'Asia/Kathmandu')::date then
    raise exception 'Choose today or a future Nepal date'; end if;
  if exists (select 1 from public.quiz_daily_assignments where quiz_date = p_quiz_date) then
    raise exception 'A question is already scheduled for %', p_quiz_date; end if;

  insert into public.quiz_questions (question_text, difficulty, status, created_by)
  values (b.question_en, b.difficulty, 'published', p_user) returning id into v_q;
  for i in 1..4 loop
    insert into public.quiz_options (question_id, option_text, position)
    values (v_q, b.options_en ->> (i - 1), i) returning id into v_id;
    v_opts := v_opts || v_id;
  end loop;
  insert into public.quiz_answer_keys (question_id, correct_option_id, explanation)
  values (v_q, v_opts[b.correct_position], b.explanation_en);
  insert into public.quiz_daily_assignments (question_id, quiz_date, is_published, created_by)
  values (v_q, p_quiz_date, true, p_user);
  insert into public.quiz_question_translations (question_id, lang, question_text, options)
  values (v_q, 'ne', b.question_ne, b.options_ne);
  insert into public.quiz_translation_explanations (question_id, lang, explanation)
  values (v_q, 'ne', b.explanation_ne);
  update public.quiz_bank set status = 'used', used_on = p_quiz_date where id = p_bank_id;
  return jsonb_build_object('ok', true, 'question_id', v_q, 'quiz_date', p_quiz_date);
end $$;
revoke all on function public.publish_bank_question(uuid, date, uuid) from public, anon, authenticated;
grant execute on function public.publish_bank_question(uuid, date, uuid) to service_role;

-- Admin-screen version (for the future admin button): same thing, but checks the admin login.
create or replace function public.admin_publish_bank_question(p_bank_id uuid, p_quiz_date date)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.is_admin() then raise exception 'Administrator access required'; end if;
  return public.publish_bank_question(p_bank_id, p_quiz_date, auth.uid());
end $$;
revoke all on function public.admin_publish_bank_question(uuid, date) from public, anon;
grant execute on function public.admin_publish_bank_question(uuid, date) to authenticated;

-- ---------------- BATCH 1 (15 questions) ----------------
insert into public.quiz_bank
 (topic, difficulty, question_en, options_en, correct_position, explanation_en, question_ne, options_ne, explanation_ne)
values
('basics','easy','What is the chemical symbol for gold?',
 '["Ag","Au","Gd","Go"]',2,'Au comes from the Latin word "aurum".',
 'सुनको रासायनिक सङ्केत के हो?','["Ag","Au","Gd","Go"]','Au ल्याटिन शब्द "aurum" बाट आएको हो।'),
('basics','easy','What is the chemical symbol for silver?',
 '["Ag","Si","Sv","Au"]',1,'Ag comes from the Latin word "argentum".',
 'चाँदीको रासायनिक सङ्केत के हो?','["Ag","Si","Sv","Au"]','Ag ल्याटिन शब्द "argentum" बाट आएको हो।'),
('units','easy','Roughly how many grams are in one tola?',
 '["8.0 g","10.0 g","11.66 g","12.5 g"]',3,'One tola is about 11.664 grams. Gold and silver rates in Nepal are quoted per tola.',
 'एक तोला लगभग कति ग्राम हुन्छ?','["८.० ग्राम","१०.० ग्राम","११.६६ ग्राम","१२.५ ग्राम"]','एक तोला करिब ११.६६४ ग्राम हुन्छ। नेपालमा सुन र चाँदीको दर प्रति तोला उल्लेख गरिन्छ।'),
('units','easy','International gold and silver prices are usually quoted per which unit?',
 '["Kilogram","Troy ounce","Tola","Pound"]',2,'The troy ounce, about 31.1 grams, is the standard unit for international precious metal prices.',
 'अन्तर्राष्ट्रिय सुन र चाँदीको मूल्य प्रायः कुन एकाइमा उल्लेख गरिन्छ?','["किलोग्राम","ट्रोय औंस","तोला","पाउन्ड"]','ट्रोय औंस, लगभग ३१.१ ग्राम, बहुमूल्य धातुको अन्तर्राष्ट्रिय मूल्यको मानक एकाइ हो।'),
('units','medium','Which is heavier: a troy ounce or an ordinary (avoirdupois) ounce?',
 '["A troy ounce","An ordinary ounce","They are identical","It depends on the metal"]',1,'A troy ounce is about 31.1 g, while an ordinary ounce is about 28.35 g.',
 'ट्रोय औंस र साधारण औंस मध्ये कुन बढी भारी हुन्छ?','["ट्रोय औंस","साधारण औंस","दुवै बराबर हुन्छन्","धातु अनुसार फरक पर्छ"]','ट्रोय औंस लगभग ३१.१ ग्राम हुन्छ भने साधारण औंस लगभग २८.३५ ग्राम हुन्छ।'),
('purity','easy','What does 24 karat gold mean?',
 '["Gold mixed half-and-half with other metals","Almost pure gold, about 99.9%","Gold-plated metal","Gold weighing 24 grams"]',2,'Karat measures gold purity out of 24 parts, so 24K is nearly pure gold.',
 '२४ क्यारेट सुनको अर्थ के हो?','["आधा सुन र आधा अन्य धातु मिसिएको","लगभग शुद्ध सुन, करिब ९९.९%","सुनको पानी चढाइएको धातु","२४ ग्राम तौलको सुन"]','क्यारेटले सुनको शुद्धता २४ भागमा नाप्छ, त्यसैले २४ क्यारेट लगभग शुद्ध सुन हो।'),
('purity','medium','About what share of 22 karat gold is pure gold?',
 '["75%","91.7%","99.9%","50%"]',2,'22 divided by 24 is about 91.7%.',
 '२२ क्यारेट सुनमा लगभग कति प्रतिशत शुद्ध सुन हुन्छ?','["७५%","९१.७%","९९.९%","५०%"]','२२ लाई २४ ले भाग गर्दा लगभग ९१.७% हुन्छ।'),
('purity','medium','What is sterling silver?',
 '["Pure silver, 100%","An alloy of 92.5% silver","Silver-plated copper","Silver mixed half-and-half with gold"]',2,'Sterling silver is 92.5% silver, usually mixed with copper, and is often marked 925.',
 'स्टर्लिङ चाँदी भनेको के हो?','["शतप्रतिशत शुद्ध चाँदी","९२.५% चाँदी भएको मिश्रधातु","चाँदीको पानी चढाइएको तामा","आधा सुन र आधा चाँदी मिसिएको धातु"]','स्टर्लिङ चाँदीमा ९२.५% चाँदी हुन्छ, प्रायः तामासँग मिसाइन्छ, र यसमा प्रायः ९२५ को छाप हुन्छ।'),
('properties','easy','Why is gold jewellery usually made from an alloy rather than pure gold?',
 '["Pure gold is too soft to hold its shape","Pure gold cannot be melted","Pure gold is magnetic","Pure gold loses weight over time"]',1,'Mixing gold with metals such as copper or silver makes it harder and more durable.',
 'सुनका गरगहना प्रायः शुद्ध सुनको सट्टा मिश्रधातुले किन बनाइन्छ?','["शुद्ध सुन आकार टिकाउन धेरै नरम हुन्छ","शुद्ध सुन पगाल्न सकिँदैन","शुद्ध सुन चुम्बकीय हुन्छ","शुद्ध सुनको तौल समयसँगै घट्छ"]','सुनलाई तामा वा चाँदी जस्ता धातुसँग मिसाउँदा यो कडा र टिकाउ हुन्छ।'),
('properties','medium','Which metal conducts electricity best?',
 '["Gold","Copper","Silver","Aluminium"]',3,'Silver has the highest electrical conductivity of all metals, which is one reason it is used in electronics.',
 'कुन धातुले बिजुली सबैभन्दा राम्रोसँग सञ्चार गर्छ?','["सुन","तामा","चाँदी","एल्युमिनियम"]','सबै धातुमध्ये चाँदीको विद्युत् सञ्चालन क्षमता सबैभन्दा बढी हुन्छ, त्यसैले यो इलेक्ट्रोनिक्समा प्रयोग हुन्छ।'),
('purity','easy','What does a hallmark on jewellery show?',
 '["Only the name of the shop","An official mark certifying the metal purity","The weight in grams","The price you paid"]',2,'A hallmark is an official stamp certifying purity, which helps buyers check what they are paying for.',
 'गरगहनामा हलमार्कले के देखाउँछ?','["पसलको नाम मात्र","धातुको शुद्धता प्रमाणित गर्ने आधिकारिक छाप","ग्राममा तौल","तपाईंले तिरेको मूल्य"]','हलमार्क शुद्धता प्रमाणित गर्ने आधिकारिक छाप हो, जसले ग्राहकलाई आफूले के किनिरहेको छ भन्ने जाँच्न मद्दत गर्छ।'),
('market','medium','What is the spot price of gold?',
 '["The price for immediate delivery","The price of jewellery in shops","A price promised for delivery next year","The lowest price of the year"]',1,'The spot price is the current market price for buying or selling gold right now, for immediate delivery.',
 'सुनको हाजिर मूल्य (स्पट प्राइस) भनेको के हो?','["तुरुन्त हस्तान्तरणका लागि मूल्य","पसलमा गरगहनाको मूल्य","अर्को वर्ष हस्तान्तरण गर्ने वाचा गरिएको मूल्य","वर्षकै सबैभन्दा कम मूल्य"]','हाजिर मूल्य भनेको तुरुन्त किन्न वा बेच्नका लागि अहिलेको बजार मूल्य हो।'),
('market','easy','Why does jewellery usually cost more than the value of its gold alone?',
 '["Making charges and taxes are added","It always contains hidden diamonds","Gold is heavier in jewellery","Shop rates are lower than market rates"]',1,'Jewellers add making charges for craftsmanship, and taxes and margins may be added too.',
 'गरगहनाको मूल्य त्यसमा भएको सुनको मूल्यभन्दा प्रायः किन बढी हुन्छ?','["बनाइ शुल्क र कर थपिन्छ","त्यसमा सधैं लुकेका हीरा हुन्छन्","गरगहनामा सुन बढी भारी हुन्छ","पसलको दर बजार दरभन्दा कम हुन्छ"]','गहना बनाउने कारिगरीका लागि बनाइ शुल्क लाग्छ, साथै कर र मुनाफा पनि थपिन सक्छ।'),
('market','medium','Gold is often called a "store of value". What does that mean?',
 '["It tends to keep its worth over long periods","Its price never changes","It can only be kept in banks","It cannot be sold"]',1,'People often hold gold to preserve value over time, but its price still rises and falls, so it is not risk-free.',
 'सुनलाई प्रायः "मूल्य जोगाउने साधन" भनिन्छ। यसको अर्थ के हो?','["यसले लामो समयसम्म आफ्नो मूल्य कायम राख्ने प्रवृत्ति देखाउँछ","यसको मूल्य कहिल्यै बदलिँदैन","यसलाई बैंकमा मात्र राख्न मिल्छ","यसलाई बेच्न मिल्दैन"]','मानिसहरू समयसँगै मूल्य जोगाउन सुन राख्छन्, तर यसको मूल्य अझै बढ्ने-घट्ने गर्छ, त्यसैले यो जोखिमरहित छैन।'),
('purity','medium','In the jewellery trade, what does "karat" (K) measure?',
 '["The purity of gold","The weight of diamonds","The size of a gem","The thickness of silver"]',1,'Karat measures gold purity out of 24, while carat (ct) measures the weight of gemstones.',
 'गरगहना व्यापारमा "क्यारेट" (K) ले के नाप्छ?','["सुनको शुद्धता","हीराको तौल","रत्नको आकार","चाँदीको मोटाइ"]','क्यारेट (K) ले सुनको शुद्धता २४ मध्ये नाप्छ, जबकि रत्नको तौल नाप्न "कैरेट" (ct) प्रयोग हुन्छ।')
on conflict (question_en) do nothing;

-- HOW TO PUBLISH ONE (SQL Editor): picks a random unused question for tomorrow (Nepal date)
-- select public.publish_bank_question(id, (now() at time zone 'Asia/Kathmandu')::date + 1)
-- from public.quiz_bank where status = 'unused' order by random() limit 1;
