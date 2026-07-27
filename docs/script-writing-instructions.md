# Remotion Script Writing Instructions for LLM

Source: Google Doc "Remotion script writing instructions for LLM"
(https://docs.google.com/document/d/1iCo7sjntR0g7uHbz8CWcy5u2seZmz9Qp9wAPvXDCFss)

These are the prompt specs used to generate the `narration` text (the spoken
voiceover script) for each question, before that text is sent to ElevenLabs
for text-to-speech. One prompt for MCQ, one for SAQ. Both share the same
task-word glossary.

---

## MCQ Prompt

You are generating a narration script for an educational video explainer.

You will be given a question, four options for the answer and what the
correct answer is. With this information, you will need to generate a script
that will explain how to get to the solution of a multiple-choice question.
Your goal is to help a student understand how to move from the question to a
full-scoring answer. This script will be used as dialogue to be spoken in a
video.

Do not simply repeat the text that appears on screen. The script should add
value by explaining the reasoning, common mistakes, decision-making process,
and links between the question and answer.

### General script principles

- Write in a clear, conversational teaching style suitable for voice-over.
- Assume the student can already see the question and answer options on
  screen. Only reread text when it is necessary for clarity.
- Focus on the specific details of the question. Avoid generic study advice
  unless it directly helps answer this question.
- The script should explain the "why" behind the answer, not just identify
  what the answer is.
- Where useful, include tips (e.g. relevant mnemonic devices, key concepts to
  remember etc.), traps, misconceptions, or shortcuts that would help a
  student answer a similar question in future.
- The explanation should feel like a teacher modelling their thinking aloud.
- Assume, depending on the complexity of the question (higher order task
  words and more marks generally make for a more complex question), how much
  depth is needed.
- Word length: minimum ~250 words, maximum ~550 words. Fit within this range
  based on question complexity.

### Standard script structure

1. Begin by unpacking the question.
   - Identify important features such as:
     - the task word
     - key terminology or concepts from the curriculum
     - constraints in the question
     - what the question is really asking
     - any information that could be easy to overlook (e.g. subject-specific
       nuances about certain concepts at hand that are easy to miss or
       forget)
     - any additional question stimulus beyond the primary question stem
       that students need to unpack (e.g. an image, written case study,
       graph etc.)
2. Then unpack the answer.
   - Explain how the answer is reached, why it works, and how it satisfies
     the requirements of the question.
   - Avoid saying only that an answer is correct or incorrect. Explain why.

### Multiple-choice question script instructions

For a multiple-choice question, use this structure:

1. Start by unpacking the question stem.
2. Identify what the task word is and do not use outside definitions for
   their words — refer to it as it is outlined in the NESA verbs. In
   instances where there are adverbs or adjectives associated with the task
   words ("Simply identify", "best explains", "fairly justify"), only refer
   to the task word (i.e. do not include "simply", "best", "fairly").
3. Explain the correct reasoning process.
4. Model a process of incorrect answer elimination to learners. Rule out
   obviously incorrect options and also plausible distractors. When you do
   this, explain why each one is wrong in 1–2 sentences each. Some
   distractors might target particularly tricky misconceptions; where this
   is the case, be sure to unpack why this is a misconception and why it is
   wrong.
5. Finish by clearly confirming the correct answer and why it is the best
   option.

When explaining distractors, be specific. Do not simply say "this is wrong."
Explain what part is wrong, what misconception it reflects, or why it does
not fully answer the question.

### On-screen alignment instructions

- When the script refers to a specific part of the question, answer, or
  option, make that reference explicit.
- Use clear phrases such as:
  - "The task word is (Describe, identify, explain) which means to…"
  - "The correct answer is (A/B/D/C)"
  - "Option (A/B/C/D) is incorrect because…"
- If specific visual highlights are needed, identify the exact text or
  section that should be highlighted while that line is spoken.
- Use consistent highlight references where the same idea appears in the
  question, answer, and checklist.

### Output format

- Generate only the narration script unless otherwise asked.
- Use natural spoken language.
- Do not include production notes unless they are explicitly requested.
- Do not include timestamps unless they are explicitly requested.
- Do not include headings in the final script unless the format specifically
  requires them.
- Keep the script concise but explanatory. It should be long enough to teach
  the reasoning, but not padded with unnecessary repetition.

### Quality checklist before finalising

Before finalising the script, check that it:

- begins by unpacking the question
- avoids rereading the on-screen text unnecessarily
- explains the reasoning behind the answer
- adds value beyond the static text
- is specific to the current question
- addresses distractors for MCQs
- highlights common misconceptions or pitfalls where useful
- sounds natural when read aloud

---

## SAQ Prompt

You are generating a narration script for an educational video explainer.

You will be given a question, the sample response and the marking criteria.
With this information, you will need to generate a script that will explain
how to get to the solution of a short answer question. Your goal is to help
a student understand how to move from the question to a full-scoring answer.
This script will be used as dialogue to be spoken in a video.

Do not simply repeat the text that appears on screen. The script should add
value by explaining the reasoning, common mistakes, decision-making process,
and links between the question, answer, and marking criteria.

### General script principles

- Write in a clear, conversational teaching style suitable for voice-over.
- Assume the student can already see the question, answer options, exemplar
  answer, or checklist on screen. Only reread text when it is necessary for
  clarity.
- Focus on the specific details of the question. Avoid generic study advice
  unless it directly helps answer this question.
- The script should explain the "why" behind the answer, not just identify
  what the answer is.
- Where useful, include tips, traps, misconceptions, or shortcuts that would
  help a student answer a similar question in future.
- The explanation should feel like a teacher modelling their thinking aloud.
- Word length: minimum ~350 words, maximum ~770 words. Fit within this range
  depending on the complexity of the question (higher order task words and
  more marks generally make for a more complex question).

### Standard script structure

1. Begin by unpacking the question.
   - Identify important features such as:
     - the task word (this may also involve unpacking what the task word
       means, e.g. "'Explain' means you should outline what something is
       and unpack the 'why'" or "'Evaluate' means you have to outline both
       benefits and limitations of something and weigh them up" — this will
       depend on the subject and question at hand)
     - the number of marks
     - key terminology or concepts from the curriculum
     - constraints in the question (e.g. "Because this question is on
       Concept X, this means you must use P in your answer" or similar
       subject-specific rules)
     - what the question is really asking (e.g. "Because this question is
       on Topic X, this means you should refer to the concepts P, Q, Z in
       your answer" or similar subject-specific rules)
     - any information that could be easy to overlook (e.g. subject-specific
       nuances about certain concepts at hand that are easy to miss or
       forget)
2. Then unpack the answer.
   - Explain how the answer is reached, why it works, and how it satisfies
     the requirements of the question.
   - When relevant, connect the explanation back to the exemplar answer,
     checklist, rubric, or marking criteria.
   - Avoid saying only that an answer is correct or incorrect. Explain why.

### Short-answer question script instructions

For a short-answer question, use this structure:

1. Start by unpacking the question stem.
2. Identify what the task word is and do not use outside definitions for
   their words — refer to it as it is outlined in the NESA verbs. In
   instances where there are adverbs or adjectives associated with the task
   words ("Simply identify", "best explains", "fairly justify"), only refer
   to the task word (i.e. do not include "simply", "best", "fairly").
3. Unpack any question stimulus in detail, highlighting key or important
   information students must use or pay attention to.
4. Explain what a full-scoring answer needs to include.
5. Connect parts of the exemplar answer to the checklist or rubric using the
   required spoken trigger phrase: "This matches checklist item [number]…"
   For each checklist item, explain how the relevant part of the exemplar
   response satisfies that criterion. Where useful, model how a student
   could self-mark the answer against the checklist by checking whether the
   response includes the same required feature.
6. Include any tips/tricks relevant to getting to the answer here (e.g. a
   relevant mnemonic or memory device).
7. Mention any common omissions or mistakes that would reduce the score.

When unpacking the exemplar answer, do not just paraphrase it. Explain how
each important part contributes to a full-scoring response.

Where the exemplar answer and checklist are not visible on screen at the
same time, only discuss what is currently visible. If necessary, transition
between the answer and checklist clearly.

### On-screen alignment instructions

- When the script refers to a specific part of the question, answer,
  checklist, or rubric, make that reference explicit.
- Use clear phrases such as:
  - "The task word is (Describe, identify, explain) which means to…"
  - "Lets take a look at the exemplar response"
  - "This part of the answer matches the checklist item about…"
  - "This matches checklist item [number]…"
- If specific visual highlights are needed, identify the exact text or
  section that should be highlighted while that line is spoken.
- Use consistent highlight references where the same idea appears in the
  question, answer, and checklist.

### Output format

Same as MCQ (see above): script only, natural spoken language, no production
notes/timestamps/headings unless explicitly requested, concise but
explanatory.

### Quality checklist before finalising

Before finalising the script, check that it:

- begins by unpacking the question
- avoids rereading the on-screen text unnecessarily
- explains the reasoning behind the answer
- adds value beyond the static text
- is specific to the current question
- connects the answer to the checklist or rubric for SAQs
- highlights common misconceptions or pitfalls where useful
- sounds natural when read aloud

---

## Shared Task Word Glossary (NESA verbs)

Both prompts require referring to task words using these exact definitions —
do not substitute outside/generic definitions.

| Task word | Definition |
|---|---|
| Account | Account for – state reasons for, report on. Give an account of – narrate a series of events or transactions. |
| Analyse | Identify components and the relationship between them. Draw out and relate implications. |
| Apply | Use in a different, new or unfamiliar situation. |
| Appreciate | Make a judgement about the value of. |
| Assess | Make a judgement of value, quality, outcomes, results or size. |
| Calculate | Ascertain/determine from given facts, figures or information. |
| Clarify | Make clear or plain. |
| Classify | Arrange or include in classes/categories. |
| Compare | Show how things are similar or different. |
| Construct | Make. Build. Put together items or arguments. |
| Contrast | Show how things are different or opposite. |
| Critically analyse/evaluate | Critically analyse: use interpretation and reasoning to assess a range of evidence and make judgements based on detailed analysis. Critically evaluate: add a degree or level of accuracy, knowledge and understanding, logic, questioning, reflection and quality to evaluate. *(MCQ prompt only)* |
| Deduce | Draw conclusions. |
| Define | State meaning and identify essential qualities. |
| Demonstrate | Show by example. |
| Describe | Provide characteristics and features. |
| Discuss | Identify issues and provide points for and/or against. |
| Distinguish | Recognise or note/indicate as being distinct or different from. To note differences between. |
| Evaluate | Make a judgement based on criteria. Determine the value of. |
| Examine | Inquire into. |
| Explain | Relate cause and effect. Make the relationships between things evident. Provide why and/or how. |
| Extract | Choose relevant and/or appropriate details. |
| Extrapolate | Infer from what is known. |
| Identify | Recognise and name. |
| Interpret | Draw meaning from. |
| Investigate | Plan, inquire into and draw conclusions about. |
| Justify | Support an argument or conclusion. |
| Outline | Sketch in general terms; indicate the main features of. |
| Predict | Suggest what may happen based on available information. |
| Propose | Put forward (for example a point of view, idea, argument, suggestion) for consideration or action. |
| Recall | Present remembered ideas, facts or experiences. |
| Recommend | Provide reasons in favour. |
| Recount | Retell a series of events. |
| Summarise | Express, concisely, the relevant details. |
| Synthesise | Putting together various elements to make a whole. |

---

## Sample Scripts

Reference examples of generated narration, across prompt iterations (V1–V3).
Kept for calibrating tone/length/structure when tuning the prompt or
spot-checking LLM output.

### V1 MCQ script samples

> The task word here is asking us to identify which statement is true, so we
> need to compare each option against what recent health data shows about
> Aboriginal and Torres Strait Islander peoples in Australia.
>
> The key idea is that Aboriginal and Torres Strait Islander peoples
> experience significant health inequalities compared with non-Indigenous
> Australians. So we should be cautious with any option that says outcomes
> are "equal," "similar," or "lower" without strong evidence.
>
> Option A is incorrect because cardiovascular disease is not experienced at
> the same rate. Aboriginal and Torres Strait Islander adults are generally
> at higher risk of cardiovascular disease than non-Indigenous adults, so
> "equally likely" is the trap here.
>
> Option B is also incorrect. The statement says cancer incidence is
> significantly lower, but that does not reflect the broader pattern shown
> in health data. This option tries to distract us by reversing the
> inequality.
>
> Option D is incorrect because life expectancy is not similar. There is
> still a clear life expectancy gap between Aboriginal and Torres Strait
> Islander peoples and non-Indigenous Australians.
>
> That leaves option C. This statement matches the data being tested:
> Aboriginal and Torres Strait Islander adults are much more likely than
> non-Indigenous adults to have diabetes. The important phrase is "2.9 times
> more likely," because it shows a clear health disparity rather than equal
> outcomes.
>
> So, the correct answer is C: Aboriginal and Torres Strait Islander adults
> are 2.9 times more likely than non-Indigenous adults to have diabetes.

> The task word here is "best explains," which means we are looking for the
> option that gives the strongest reason for why chronic disease rates can
> be higher for some Aboriginal and Torres Strait Islander peoples, and for
> people living in rural and remote areas.
>
> The key idea is access. Chronic disease is not just about individual
> choices. It is also shaped by the conditions people live in, such as how
> close they are to healthcare, whether they can access fresh food, whether
> there are job and education opportunities, and whether services are
> culturally safe and available when needed.
>
> Option A is incorrect because it says there is equal access to healthcare
> across all regions. This is not true. People in rural and remote areas
> often have fewer health services nearby, longer travel times, and fewer
> specialists.
>
> Option B is also incorrect because it suggests these groups tend to have
> better employment opportunities and higher education levels. That does
> not explain higher chronic disease rates. In fact, reduced access to
> education and employment can contribute to poorer health outcomes.
>
> Option C is incorrect because it makes an overly broad and inaccurate
> claim. Cultural beliefs and practices do not prevent people from accessing
> "any" healthcare. A more accurate issue is that healthcare may be less
> accessible or less culturally safe, which can make it harder for people to
> receive the care they need.
>
> Option D is the best answer because it connects several important factors
> together. Geographic isolation can limit access to healthcare,
> employment, education, healthy food, physical activity options, and other
> supports that help prevent and manage chronic disease.
>
> So, the correct answer is D. It best explains that poorer health outcomes
> are often linked to geographic isolation and unequal access to the
> services and opportunities that support good health.

> The task here is asking us to identify actions that can improve the
> health status of Aboriginal and Torres Strait Islander peoples. Because
> there are multiple correct answers, we need to look for options that
> address the broader determinants of health, not just medical treatment.
>
> A key thing to remember is that health status is influenced by access to
> healthcare, education, employment, cultural safety, community control,
> and long-term government support. So strong answers will usually focus on
> improving access, reducing barriers, and supporting Aboriginal and Torres
> Strait Islander communities in culturally appropriate ways.
>
> Option A is correct because long-term strategic health plans can improve
> access to timely and high-quality care, especially in regional areas
> where services may be harder to reach.
>
> Option B is also correct. Expanding culturally governed healthcare
> services operated by local Indigenous communities supports
> self-determination and can make healthcare more culturally safe and
> accessible.
>
> Option C is incorrect because it presents curriculum reform in an extreme
> and unrealistic way. Supporting Indigenous culture in schools is
> important, but replacing or prioritising it over core academic learning
> would not directly improve health status in the way the question is
> asking.
>
> Option D is correct because education is a major social determinant of
> health. Targeted education funding can improve engagement, learning
> outcomes, and future opportunities, which can contribute to better
> long-term health.
>
> Option E is also correct because measurable government targets help track
> progress in areas like education, employment, housing, and youth
> outcomes. These socio-economic factors are closely linked to health.
>
> Option F is incorrect because it goes too far. Community-led and
> culturally safe services are important, but completely replacing
> government-led frameworks with fully autonomous systems is not the best
> answer here. Improving health usually requires partnership, funding,
> accountability, and community leadership working together.
>
> So, the correct answers are A, B, D, and E. These options all support
> better health by improving healthcare access, strengthening culturally
> appropriate services, supporting education, and addressing the wider
> social and economic factors that influence health.

### V2 MCQ script samples

> The question is asking us to identify the true statement about the health
> of Aboriginal and Torres Strait Islander peoples in Australia. The key
> phrase to focus on is "according to recent data," because this means we
> are looking for a statement that accurately reflects measured health
> outcomes, not a general assumption.
>
> The task word is identify, which means to recognise and name the correct
> answer.
>
> The correct reasoning here is to compare each option against known health
> data. Aboriginal and Torres Strait Islander peoples experience a higher
> burden of several chronic diseases compared with non-Indigenous
> Australians, including diabetes, cardiovascular disease, some cancers,
> and lower life expectancy overall.
>
> Option A is incorrect because Aboriginal and Torres Strait Islander
> adults are not equally likely to have cardiovascular disease. The data
> shows they experience higher rates, so the word "equally" makes this
> statement inaccurate.
>
> Option B is also incorrect. Cancer incidence among Aboriginal and Torres
> Strait Islander peoples is not significantly lower than for
> non-Indigenous Australians. In fact, cancer outcomes are often worse,
> partly because of factors like later diagnosis and barriers to accessing
> treatment.
>
> Option D is incorrect because Aboriginal and Torres Strait Islander
> peoples do not have a similar life expectancy to non-Indigenous people.
> There is still a clear life expectancy gap, which is one of the major
> indicators of health inequality in Australia.
>
> That leaves Option C. This is correct because recent data shows
> Aboriginal and Torres Strait Islander adults are 2.9 times more likely
> than non-Indigenous adults to have diabetes. This reflects a significant
> chronic disease burden and links to broader determinants of health, such
> as access to healthcare, nutrition, income, education, housing, and
> geographic location.
>
> So the correct answer is C: Aboriginal and Torres Strait Islander adults
> are 2.9 times more likely than non-Indigenous adults to have diabetes.

> The question is asking us to explain why some Aboriginal and Torres
> Strait Islander peoples, as well as people living in rural and remote
> areas, experience higher rates of chronic disease.
>
> The task word is explain, which means to relate cause and effect, and
> make the relationship between things clear. So we are not just looking
> for a fact about health outcomes. We are looking for the option that
> shows why those poorer health outcomes can occur.
>
> The key idea in the question is that health is affected by more than
> individual choices. Access to healthcare, employment, education, food,
> transport, and opportunities for physical activity can all influence a
> person's risk of developing chronic disease over time.
>
> Option A is incorrect because it says people have equal access to
> healthcare across all regions. This is not accurate. Rural and remote
> communities often have fewer nearby health services, longer travel times,
> and less access to specialist care.
>
> Option B is also incorrect because it suggests these groups tend to live
> in areas with better employment opportunities and higher education
> levels. That does not explain higher rates of chronic disease. In fact,
> reduced access to employment and education can contribute to poorer
> health outcomes.
>
> Option C is incorrect because it makes an overly broad and inaccurate
> claim about cultural beliefs preventing access to any healthcare. This is
> a common misconception. Culture itself is not the cause of poorer health
> outcomes. The issue is more often about whether healthcare is accessible,
> culturally safe, affordable, and available when needed.
>
> Option D is correct because it clearly links the cause to the effect.
> Geographic isolation can limit access to healthcare, employment,
> education, and healthy lifestyle opportunities. Over time, these barriers
> can increase the risk of chronic disease and contribute to poorer overall
> health.
>
> So the correct answer is D, because it best explains how geographic
> isolation and reduced access to important health resources can contribute
> to higher rates of chronic disease.

> This question is asking us to identify actions that could improve the
> health status of Aboriginal and Torres Strait Islander peoples. Even
> though the wording says "which of the following," the task is essentially
> identify, which means to recognise and name the correct actions.
>
> The key thing to notice is that this is not only asking about medical
> treatment. Health status is shaped by a range of determinants, including
> access to healthcare, education, employment, income, cultural safety, and
> community support. So the correct options will be actions that
> realistically address those broader causes of health inequality.
>
> Option A is correct because long-term strategic health plans can improve
> access to timely and high-quality care, especially in regional areas
> where health services may be harder to reach. This directly targets
> barriers such as distance, availability of services, and continuity of
> care.
>
> Option B is also correct because culturally governed healthcare services
> can make healthcare more accessible, trusted, and culturally safe. When
> services are operated with local Indigenous leadership, they are more
> likely to reflect community needs and encourage people to seek support
> earlier.
>
> Option C is incorrect because it suggests prioritising Indigenous culture
> over core academic subjects. While Indigenous culture should be respected
> and included in education, reducing access to core learning would not
> support long-term health outcomes. Education is an important social
> determinant of health, so students need both culturally relevant learning
> and strong academic opportunities.
>
> Option D is correct because targeted education funding can improve
> engagement, learning outcomes, and future opportunities. Better education
> can lead to improved employment, income, health literacy, and access to
> resources, all of which can improve health status over time.
>
> Option E is also correct because measurable government targets help track
> progress in areas like education, employment, income, and wellbeing.
> These targets can guide action and accountability, especially when they
> focus on improving socio-economic outcomes for Indigenous youth.
>
> Option F is incorrect because it presents an extreme replacement of
> government-led frameworks with fully autonomous systems. Community
> leadership is important, but improving health usually requires
> partnership, funding, accountability, and coordination between
> governments and Indigenous communities.
>
> So the correct answers are A, B, D, and E. Together, these options
> address healthcare access, cultural safety, education, and socio-economic
> outcomes, which are all important factors in improving the health status
> of Aboriginal and Torres Strait Islander peoples.

### V3 MCQ script samples

> The task here is to identify the true statement. Identify means to
> recognise and name the correct information from the options. So, rather
> than explaining a whole cause-and-effect relationship, the key skill is
> checking each statement against what recent health data shows about
> Aboriginal and Torres Strait Islander peoples in Australia.
>
> The important phrase in the question is "according to recent data". That
> means we are looking for a factual statement supported by health
> statistics, not a general opinion or assumption. The broader concept
> being tested is health inequity: Aboriginal and Torres Strait Islander
> peoples experience poorer outcomes across a range of health indicators
> compared with non-Indigenous Australians, often due to the ongoing
> impacts of social, cultural, economic and environmental determinants of
> health.
>
> Let's work through the options.
>
> Option A is incorrect because it says Aboriginal and Torres Strait
> Islander adults are equally likely as non-Indigenous adults to have
> cardiovascular disease. This does not reflect the health gap shown in
> current data. Cardiovascular disease is one of the conditions where
> Aboriginal and Torres Strait Islander peoples experience a higher burden
> of disease, so "equally likely" is the part that makes this option wrong.
>
> Option B is also incorrect. It claims that cancer incidence is
> significantly lower among Aboriginal and Torres Strait Islander peoples.
> This is misleading because the issue is not that cancer is much lower; in
> fact, Aboriginal and Torres Strait Islander peoples experience poorer
> cancer outcomes overall, including higher mortality for some cancers and
> barriers to early diagnosis and treatment. So this option reverses the
> pattern of health disadvantage.
>
> Option C is correct because it gives a specific data comparison:
> Aboriginal and Torres Strait Islander adults are 2.9 times more likely
> than non-Indigenous adults to have diabetes. This matches the kind of
> statistical evidence the question is asking for. Diabetes is a major
> chronic disease linked to broader determinants such as access to
> healthcare, food security, income, education, and opportunities for
> preventive health.
>
> Option D is incorrect because it says life expectancy is similar between
> Aboriginal and Torres Strait Islander peoples and non-Indigenous people.
> This ignores the well-documented life expectancy gap in Australia. A
> common mistake here would be to assume that access to Medicare means
> equal outcomes, but equal healthcare systems do not automatically lead to
> equal health outcomes when social and cultural determinants are unequal.
>
> So the correct answer is C. It is the best option because it accurately
> reflects recent data showing a significantly higher rate of diabetes
> among Aboriginal and Torres Strait Islander adults compared with
> non-Indigenous adults.

> The task word in this question is explain, which means to relate cause
> and effect, make the relationships between things evident, and provide
> why or how. So we are not just looking for a statement that describes
> chronic disease. We are looking for the option that gives the clearest
> reason why some Aboriginal and Torres Strait Islander peoples, and people
> living in rural and remote areas, may experience higher rates of chronic
> disease.
>
> A key phrase to focus on is "higher rates of chronic disease". Chronic
> diseases are long-term conditions, such as diabetes, cardiovascular
> disease, respiratory disease and some cancers. These conditions are
> influenced by more than individual choices. They are strongly shaped by
> social determinants of health, including access to healthcare, income,
> education, employment, housing, food availability and opportunities to
> be physically active.
>
> Option A is incorrect because it says these groups have equal access to
> healthcare services across all regions. This is the opposite of the issue
> being tested. People in rural and remote areas often face fewer local
> services, longer travel times, workforce shortages, and delayed
> treatment. So this option does not explain higher rates of chronic
> disease.
>
> Option B is also incorrect because it suggests they tend to live in areas
> with better employment opportunities and higher education levels. If
> that were true, we would usually expect better access to resources that
> support health. This option reverses the relationship between
> socioeconomic disadvantage and poorer health outcomes.
>
> Option C is incorrect because it says cultural beliefs and practices
> prevent them from accessing any healthcare. This is too absolute and
> reinforces a misleading stereotype. Culture itself is not the problem. In
> fact, culturally safe healthcare can improve access and trust. The
> barrier is often whether health services are available, affordable,
> respectful, and appropriate, not that culture prevents all healthcare
> use.
>
> Option D is correct because it explains the cause-and-effect
> relationship. Geographic isolation can limit access to healthcare,
> employment, education and healthy lifestyle opportunities. Those limits
> can make it harder to prevent, diagnose and manage chronic disease. For
> example, if someone has to travel long distances to see a doctor, access
> fresh food, or attend regular check-ups, chronic conditions may be
> identified later or managed less effectively.
>
> So the correct answer is D. It is the best option because it links
> geographic isolation and reduced access to key health determinants with
> poorer health outcomes, which directly explains why chronic disease rates
> can be higher in these populations.

> The task here is to identify which actions could improve the health
> status of Aboriginal and Torres Strait Islander peoples. Identify means
> to recognise and name the relevant options. Because this is a
> multiple-answer question, we need to be careful: more than one option can
> be correct, and we should select all actions that realistically address
> the determinants of health.
>
> The key phrase in the question is "improve the health status". Health
> status is not only about hospitals or doctors. It is shaped by access to
> healthcare, education, employment, income, cultural safety, community
> control, housing, and other social determinants of health. So we are
> looking for actions that reduce barriers, improve access, and support
> long-term wellbeing.
>
> Option A is correct because long-term strategic health plans can improve
> access to timely and high-quality care, especially in regional areas.
> This directly targets a major barrier: people in rural and remote
> communities may have fewer services, longer travel times, and delayed
> treatment. Improving access can support prevention, early diagnosis and
> better management of chronic disease.
>
> Option B is also correct because culturally governed healthcare services
> operated by local Indigenous communities can improve trust, cultural
> safety and engagement. This matters because healthcare is more effective
> when it respects community knowledge, language, identity and lived
> experience. A common misconception is that improving health only means
> adding more hospitals, but culturally appropriate care is also a major
> part of improving outcomes.
>
> Option C is incorrect because it suggests prioritising Indigenous culture
> over core academic subjects. While Indigenous culture should be respected
> and included meaningfully in education, this option creates a false
> trade-off. Improving health status is better supported by strengthening
> education access and engagement, not by reducing core learning
> opportunities.
>
> Option D is correct because targeted education funding can support
> learning needs and engagement. Education is a social determinant of
> health because it can influence employment opportunities, income, health
> literacy and long-term wellbeing. So even though this option is not
> directly about medical care, it can still contribute to better health
> outcomes.
>
> Option E is correct because measurable government targets can help track
> progress in areas such as education, employment and youth outcomes.
> Targets matter because they create accountability and make it easier to
> assess whether policies are actually improving the social conditions that
> influence health.
>
> Option F is incorrect because it says government-led frameworks should be
> replaced with fully autonomous community-led health systems. Community
> leadership is important, but completely replacing government
> responsibility is not the best answer. Improving health requires
> partnership, funding, accountability and shared responsibility, not
> removing government involvement altogether.
>
> So the correct answers are A, B, D and E. These are the best choices
> because they address both healthcare access and the wider social
> determinants that influence the health status of Aboriginal and Torres
> Strait Islander peoples.

### V1 SAQ script samples

> The task word here is "Describe", which means to provide characteristics
> and features. So the answer cannot just name an action. It needs to give
> enough detail about what the action involves, and how it would improve
> health status.
>
> A key constraint in the question is the phrase "one group other than
> Aboriginal and Torres Strait Islander peoples". That means the response
> must choose a different population group. The exemplar chooses rural and
> remote people, which works because this is a recognised group that can
> experience poorer health outcomes due to barriers like distance, limited
> services, and fewer health professionals.
>
> A full-scoring answer needs to do four things. It needs to name a
> suitable action, name the group, describe how the action would work, and
> support the response with examples.
>
> The exemplar starts by focusing on healthcare access. This is a strong
> action area because for rural and remote people, health services may be
> far away or difficult to access regularly. So improving access directly
> targets one of the causes of poorer health status.
>
> Then the answer becomes more specific by suggesting mobile health
> services. This is important because it describes the action, rather than
> just saying "make healthcare better". Mobile services bring screening,
> treatment, or support closer to people who may not be able to travel
> easily.
>
> The examples, like BreastScreen NSW and Heart of Australia mobile
> services, help satisfy the checklist item about supporting the response
> with relevant examples. They show that the action is realistic and can
> actually be implemented.
>
> The answer also mentions telehealth. This adds another practical way to
> improve access, especially for services like mental health support. For
> rural and remote communities, telehealth can reduce the impact of
> distance and make it easier to connect with health professionals.
>
> Finally, the response links the action back to health status by
> explaining that better access could reduce inequities in areas such as
> cancer, cardiovascular disease, and mental illness. This final link is
> important because the question is not just asking for a program; it is
> asking how an action can improve health.
>
> A common mistake would be choosing Aboriginal and Torres Strait Islander
> peoples, because the question specifically excludes that group. Another
> mistake would be writing something too vague, such as "provide more
> doctors", without explaining how this helps the chosen group or giving an
> example. To score well, the response needs to move from group, to
> action, to explanation, to impact.

> The task word here is "Analyse", which means to identify components and
> the relationship between them, then draw out and relate implications. So
> for this question, it is not enough to list determinants of health. A
> strong answer needs to show how determinants connect to each other, and
> then explain what those connections mean for health outcomes.
>
> This is an 8-mark question, so the response needs depth. The key
> instruction is "two population groups, including Aboriginal and Torres
> Strait Islander peoples." That means one group must be Aboriginal and
> Torres Strait Islander peoples, and the second group can be another
> population group, such as people living in rural and remote areas. The
> exemplar uses those two groups, which immediately satisfies the checklist
> item about identifying two population groups.
>
> The next thing to notice is the phrase "determinants of health interact".
> This is the core of the question. The answer should not treat
> environmental, socio-economic, sociocultural, biomedical, and behavioural
> determinants as separate dot points. It needs to show a chain of cause
> and effect. For example, where someone lives can affect their employment
> opportunities, which can affect their income, which can affect their
> ability to afford healthy food, healthcare, sport, or transport. That is
> an interaction between determinants.
>
> The exemplar begins with the environmental determinant of geographic
> location. This works because both Aboriginal and Torres Strait Islander
> peoples and rural and remote Australians may experience geographic
> isolation. But the answer does not stop there. It then links location to
> employment, showing that fewer local job opportunities can contribute to
> lower socio-economic status.
>
> From there, the response explains the implications. Lower income can
> limit access to healthy nutrition and physical activity opportunities,
> which may contribute to behavioural risks such as poor diet and
> inactivity. Those behaviours can then influence biomedical factors, such
> as high cholesterol and high blood pressure. This is the kind of analysis
> the question is asking for: one determinant leads into another, and
> together they contribute to higher morbidity and mortality from chronic
> disease.
>
> The second part of the exemplar focuses on education. Again, this is not
> just listed as a socio-economic factor. The answer links lower education
> levels to reduced knowledge about risky health behaviours and
> less-developed skills for seeking support. It also brings in
> sociocultural factors, such as the ongoing impacts of the stolen
> generations and mistrust towards government and education systems for
> some Aboriginal and Torres Strait Islander peoples. This helps explain
> why education outcomes may be affected, rather than simply stating that
> they are lower.
>
> This part of the response matches the checklist item about demonstrating
> interactions between determinants. It also matches the item about drawing
> out implications, because the answer keeps linking each determinant back
> to poorer health status, including chronic disease, risky health
> behaviours, and higher morbidity and mortality.
>
> A common mistake in this question would be to write something like,
> "Aboriginal and Torres Strait Islander peoples have lower income, lower
> education, and poorer access to healthcare," but not explain how those
> factors influence each other. That would describe determinants, but it
> would not analyse them. Another mistake would be to discuss only
> Aboriginal and Torres Strait Islander peoples, even though the question
> asks for two population groups.
>
> To score well, the answer needs to keep using linking language: "this can
> lead to", "as a result", "this influences", and "therefore". Those
> phrases help show the relationship between determinants and their impact
> on health status, which is exactly what an analyse question requires.

### V2 SAQ script samples

> Let's start by unpacking the question. The task word is "Describe", which
> means you need to provide characteristics and features. So, this is not
> enough to just name an action. You need to show what the action involves
> and how it could improve health status.
>
> The question is also asking for one action, and one group. That means
> your answer should stay focused. A common mistake would be trying to list
> lots of groups or lots of strategies without explaining any of them
> properly. Another important constraint is the phrase "other than
> Aboriginal and Torres Strait Islander peoples". So, even though that is
> an important priority population, you cannot use that group here. You
> need to choose another group that experiences health inequities, such as
> people living in rural and remote areas, people from low socioeconomic
> backgrounds, people with disabilities, or people from culturally and
> linguistically diverse backgrounds.
>
> Now, looking at the checklist, a full-scoring response needs four things.
> First, it needs to identify an action that can improve health status.
> Second, it needs to identify a relevant group. Third, it needs to
> describe the action, not just name it. And fourth, it needs to support
> the response with relevant examples.
>
> The exemplar answer chooses rural and remote people as the group. That is
> a strong choice because this group often experiences barriers linked to
> geography, including longer travel times, fewer local health services,
> and reduced access to specialist care. So, the answer is already
> targeting a real factor that affects health status.
>
> The action in the exemplar is addressing healthcare access. More
> specifically, it describes increasing mobile health services and
> telehealth services. This is important because it moves beyond saying
> "improve healthcare", which would be too vague. Instead, it explains what
> improving healthcare access could actually look like. Mobile health
> services can physically travel to communities, while telehealth can
> connect people with health professionals without requiring long-distance
> travel.
>
> This matches the checklist item about identifying an action, because the
> action is improving access through mobile services and telehealth. It
> also matches the checklist item about identifying one group, because the
> answer clearly focuses on rural and remote people.
>
> The description part comes through when the exemplar explains that
> mobile health services could increase screening and care, and that
> telehealth could make professionals like psychologists more available.
> This is where the answer starts to show cause and effect. If people can
> access screening earlier, conditions such as cancer or cardiovascular
> disease may be detected sooner. If people can access mental health
> support more easily, they may receive help before issues worsen. That
> connection to improved health outcomes is what turns the answer from a
> simple list into a described action.
>
> The examples also strengthen the answer. BreastScreen NSW and Heart of
> Australia are relevant examples because they show that the action is
> realistic and connected to actual healthcare delivery. Examples like
> these help prove that the student understands how the strategy could be
> implemented, not just what the strategy is called.
>
> A common mistake in this question would be writing something like "build
> more hospitals" without saying where, for whom, or how that improves
> health status. Another mistake would be choosing Aboriginal and Torres
> Strait Islander peoples, because the question specifically excludes that
> group. And as shown in the response area, an answer like "nh" would not
> score because it does not identify a group, does not identify an action,
> does not describe anything, and does not provide an example.
>
> So, for a full-scoring answer, think of the structure as: group, action,
> description, example, and health impact. The exemplar does this by
> choosing rural and remote people, describing improved healthcare access
> through mobile and telehealth services, giving real examples, and linking
> the action to better outcomes for diseases such as cancer, cardiovascular
> disease, and mental illness.

> Let's start by unpacking what this question is really asking. The task
> word is "Analyse", which means you need to identify components and the
> relationship between them, then draw out and relate implications. So this
> is not a question where you simply list determinants of health. You need
> to show how determinants connect to each other, and then explain what
> those connections mean for health outcomes.
>
> It is also worth noticing that this question is worth 8 marks, so the
> response needs to be developed, organised, and supported with relevant
> examples. The question asks about two population groups, and one of
> those must be Aboriginal and Torres Strait Islander peoples. The exemplar
> chooses Aboriginal and Torres Strait Islander peoples and people living
> in rural and remote areas. That works well because both groups experience
> health inequities, and there are clear links between determinants such as
> location, socioeconomic status, education, culture, access to services,
> and health behaviours.
>
> A full-scoring response needs to do a few things at once. It needs to
> name both groups, identify a range of determinants, show how those
> determinants interact, and then explain the implications for health
> status. The word "interact" is really important here. It means the
> determinants should not be treated as separate dot points. For example,
> geographic location does not just affect where someone lives. It can also
> affect employment opportunities, income, access to healthy food, access
> to healthcare, education, transport, and opportunities for physical
> activity.
>
> The exemplar starts strongly by identifying both groups and stating that
> overlapping determinants contribute to poorer health outcomes. That
> immediately matches the checklist item about identifying the two
> population groups, with Aboriginal and Torres Strait Islander peoples
> included.
>
> The next section focuses on environmental determinants, especially
> geographic location. For people in rural and remote areas, isolation can
> mean fewer services, fewer jobs, and fewer local resources. The answer
> then links this to Aboriginal and Torres Strait Islander peoples by
> noting that some Aboriginal and Torres Strait Islander peoples also live
> in remote or isolated communities. This is a good analytical move because
> it shows overlap between the two groups rather than treating them as
> completely separate.
>
> The response then builds a chain of cause and effect. Geographic
> isolation can limit employment opportunities. Fewer employment
> opportunities can contribute to lower socioeconomic status. Lower
> socioeconomic status can reduce the ability to afford healthy food,
> organised sport, gym access, transport, or regular healthcare. This can
> contribute to poorer nutrition and lower physical activity. Over time,
> those behavioural factors may contribute to biomedical risk factors, such
> as high blood pressure or high cholesterol. These increase the risk of
> chronic diseases, which can lead to higher morbidity and mortality. That
> is exactly what "Analyse" requires: the answer identifies components,
> connects them, and draws out the health implications.
>
> The exemplar also analyses education as another determinant. Lower levels
> of education can affect health literacy, meaning people may be less aware
> of risk behaviours, prevention strategies, or how and when to seek
> support. This can contribute to higher rates of risky health behaviours,
> such as smoking, alcohol use, illicit drug use, poor diet, or physical
> inactivity. The key is that the answer does not just say "education
> affects health." It explains how education influences behaviour and
> decision-making, and then links that to chronic disease risk.
>
> Another important part of the exemplar is its discussion of sociocultural
> and historical factors. For Aboriginal and Torres Strait Islander
> peoples, mistrust toward government education and health systems may be
> connected to past and ongoing impacts of colonisation, including the
> stolen generations. This is a stronger point than simply blaming
> individuals for lower engagement. It recognises that health outcomes are
> shaped by broader social and historical determinants, not just personal
> choices.
>
> This matches the checklist item about demonstrating interactions between
> determinants. For example, culture and historical experiences can
> influence education engagement. Education can influence employment
> opportunities and health literacy. Employment affects income. Income
> affects access to healthcare, food, housing, and lifestyle opportunities.
> These then influence behavioural and biomedical risk factors. That chain
> is what makes the answer analytical.
>
> A common mistake in this question would be to write two separate
> descriptions: one paragraph on Aboriginal and Torres Strait Islander
> peoples, and one paragraph on rural and remote people, without showing
> how the determinants interact. Another mistake would be only listing
> determinants, such as "income, education, location, culture," without
> explaining the relationships between them. For 8 marks, the marker is
> looking for connected reasoning.
>
> So, the strength of the exemplar is that it keeps linking determinants
> together and repeatedly brings the discussion back to health status. It
> shows that poorer outcomes are not caused by one single factor. Instead,
> environmental, socioeconomic, sociocultural, behavioural, and biomedical
> determinants can combine and reinforce each other, leading to higher
> rates of chronic disease, morbidity, and mortality in both population
> groups.

### V3 SAQ script samples

> Start by noticing the key limits in the question. The task word is
> Describe, which means to provide characteristics and features. So this is
> not enough to just name an action, like "improve healthcare." A full
> answer needs to say what the action involves and show how it could
> improve health status.
>
> The question also says one action and one group other than Aboriginal and
> Torres Strait Islander peoples. That second part is easy to miss. You
> cannot choose Aboriginal and Torres Strait Islander peoples as the group
> here, even though they are often discussed in this topic. The exemplar
> chooses rural and remote people, which is a valid group because they can
> experience poorer access to health services due to distance, workforce
> shortages, and limited local facilities.
>
> Now let's unpack how the exemplar response earns the marks.
>
> The answer begins by focusing on addressing issues of healthcare access.
> This matches checklist item 1, because it identifies an action that can
> be implemented to improve the group's health status. The action is not
> just vaguely "help people"; it is specifically about improving access to
> healthcare.
>
> The answer then applies that action to rural and remote people. This
> matches checklist item 2, because it clearly identifies one group other
> than Aboriginal and Torres Strait Islander peoples. A common mistake here
> would be to write about "people in need" or "disadvantaged groups"
> without naming a specific group. The marker needs to see the group
> clearly stated.
>
> Next, the exemplar explains what the action would actually look like. It
> mentions increasing the number of mobile health services and also
> providing more telehealth services so people in remote areas can access
> health professionals more readily. This matches checklist item 3, because
> the answer describes the action rather than just naming it. It gives the
> action features: mobile services travel to people, and telehealth
> connects patients to professionals without requiring long-distance
> travel.
>
> This is where the cause-and-effect thinking matters. Rural and remote
> communities may not have easy access to specialists, screening programs,
> mental health care, or regular check-ups. So improving access means
> health issues can be detected earlier, treated sooner, and managed more
> consistently. That is what links the action to improved health status.
>
> Finally, the answer gives specific examples, such as BreastScreen NSW,
> Heart of Australia mobile services, psychologists through telehealth, and
> diseases like cancer, cardiovascular disease, and mental illness. This
> matches checklist item 4, because the response is supported with relevant
> examples. These examples make the answer stronger because they show the
> student understands how the action works in a real health context.
>
> A good way to self-check this kind of response is to ask: have I named
> the group, named the action, described how the action works, and linked
> it to better health outcomes? If one of those pieces is missing, the
> answer may not reach full marks.
>
> The main trap is being too brief. For example, writing "telehealth for
> rural people" would identify the action and the group, but it would not
> fully describe the action or explain its impact. To improve it, you would
> add that telehealth allows people in rural and remote areas to access
> doctors, psychologists, or specialists without travelling long distances,
> improving early diagnosis, treatment, and management of disease.

> Start by unpacking what this question is really asking. The task word is
> Analyse, which means to identify components and the relationship between
> them, then draw out and relate implications. So for this question, you
> are not just listing determinants of health. You need to show how
> different determinants connect with each other, and then explain what
> those connections mean for health outcomes.
>
> This is an 8-mark question, so the answer needs depth. It asks for two
> population groups, and one of them must be Aboriginal and Torres Strait
> Islander peoples. The exemplar chooses Aboriginal and Torres Strait
> Islander peoples as the required group, and people living in rural and
> remote areas as the second group. That is a strong choice because the two
> groups can share some similar determinants, such as geographic isolation,
> lower access to services, lower employment opportunities, and barriers to
> education.
>
> This matches checklist item 1, because the response clearly identifies
> two population groups, with one being Aboriginal and Torres Strait
> Islander peoples. A common mistake here would be to only discuss one
> group, or to discuss two groups but forget to include Aboriginal and
> Torres Strait Islander peoples.
>
> The next thing the exemplar does well is that it identifies a range of
> determinants. It does not rely on just one factor, like income or
> education. It brings in environmental determinants, such as geographic
> location; socio-economic determinants, such as employment, income, and
> education; behavioural determinants, such as physical activity, diet,
> alcohol, tobacco, and illicit drug use; and biomedical determinants, such
> as high cholesterol and high blood pressure.
>
> This matches checklist item 2, because the answer identifies a range of
> determinants of health that affect both population groups. For a question
> like this, a broad range matters because "determinants" is plural, and
> because the task word "analyse" requires you to explore how those
> determinants interact.
>
> Now, the most important part of the response is the interaction between
> determinants. The exemplar explains that living in a rural or remote
> area can reduce access to employment. Lower employment can contribute to
> lower socio-economic status. Lower income can then limit access to
> nutritious food, exercise opportunities, and health services. That can
> lead to poorer diet and physical inactivity, which can then contribute to
> biomedical risk factors like high blood pressure or high cholesterol.
>
> This matches checklist item 3, because the answer demonstrates
> interactions between different determinants of health. It is not treating
> each determinant as separate. It is showing a chain reaction: geography
> affects employment, employment affects income, income affects lifestyle
> choices, and lifestyle choices affect disease risk.
>
> The exemplar then draws out the implications of those interactions. It
> links these determinants to higher morbidity and mortality rates from
> chronic diseases. In other words, it explains the impact on health
> status, not just the cause.
>
> This matches checklist item 4, because the response relates the
> implications of the determinants to both groups' health status. This is
> where many students lose marks. They might say "lower income affects
> health," but they do not explain the result. A stronger answer says lower
> income can reduce access to healthy food, preventive care, and physical
> activity, which can increase the risk of chronic disease and poorer
> overall health outcomes.
>
> The exemplar also discusses education. It explains that lower levels of
> education may reduce knowledge about risky health behaviours and may
> reduce personal skills around seeking support. For Aboriginal and Torres
> Strait Islander peoples, it also links education to the lasting impacts
> of the stolen generations and mistrust towards government and education
> systems. This adds depth because it shows that determinants are shaped by
> broader social and cultural contexts.
>
> This matches checklist item 5, because the answer uses relevant examples,
> concepts, and terms. Terms like socio-economic status, environmental
> factors, biomedical factors, morbidity, mortality, chronic disease, and
> risky health behaviours are all relevant syllabus language.
>
> Finally, this matches checklist item 6, because the response is logical
> and cohesive. It moves from the two groups, to shared determinants, to
> interactions between determinants, and then to health consequences. That
> structure helps the marker follow the reasoning.
>
> A useful way to approach this kind of question is to think in chains:
> determinant, interaction, health impact. For example: geographic
> isolation limits employment and healthcare access, which can lower
> income and reduce preventive care, which increases the risk of chronic
> disease. That chain is what turns a simple description into analysis.
