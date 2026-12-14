# Course redesign — December 13, 2026

## Decisions made before authoring

The user rejected the superficial starter courses and adult-dependent Primer. They selected short daily Primer lessons with optional extensions, both multi-lesson units and workshops attached to ongoing book projects, and automatically selected focused review with an available challenge path. Earlier choices remain: secular US English; Gutenberg literature; self-review and model comparison before AI feedback; participation XP separate from readiness.

## Evidence consulted first

| Primary source | What informed this revision | Scope of the inference |
| --- | --- | --- |
| [IES foundational reading, K–3](https://ies.ed.gov/ncee/wwc/PracticeGuide/21) | Explicit sound–letter connections, decoding and word writing, and daily connected text. | Strong evidence for sound–letter/word instruction and moderate for connected reading. The app’s sequence and self-directed delivery have not been evaluated. |
| [University of Florida Literacy Institute, Foundations](https://ufli.education.ufl.edu/foundations/) | Repeated practice combining phonemic awareness, visual/auditory work, decoding, encoding, and connected text. | An institutional example of systematic instruction, not a license to reproduce its lessons or claim UFLI fidelity. No UFLI scripts, decodables, audio, or proprietary sequence were copied. |
| [Florida Center for Reading Research activities](https://fcrr.org/student-center-activities/kindergarten-and-first-grade) | Distinguishing sound segmentation, blending, and word work. | Consulted as instructional reference. FCRR’s reproduction restrictions were respected; no worksheet was adapted or embedded. |
| [IES elementary writing](https://ies.ed.gov/ncee/wwc/PracticeGuide/17) | Purposeful composition, planning and revision, spelling, and sentence construction. | Writing process has strong support; transcription and sentence instruction moderate. This is enrichment, not a validated substitute for a complete school program. |
| [IES secondary writing](https://ies.ed.gov/ncee/wwc/PracticeGuide/22) | Model–practice–reflect and reading/writing integration in substantial pieces. | Strong/moderate evidence respectively. The guide rates writing assessment to inform instruction as minimal; our self-review branching is an editorial design. |
| [IES reading intervention, grades 4–9](https://ies.ed.gov/ncee/wwc/PracticeGuide/29) | Word analysis, purposeful fluency, gist, monitoring, and challenging text. | Intervention findings inform components; applying them in enrichment and self-directed software is an inference. |
| [IES organizing instruction](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) | Retrieval, delayed return, explanatory questions, and comparison with examples. | Review intervals of 1, 3, 6, 7, and up to 14 days are transparent engineering choices, not experimentally optimized intervals. |
| [MDN SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) | Available voices, explicit playback, cancellation, rate, and error handling. | Technical reference only; browser speech is not evidence of reading-instruction efficacy. |

## Implemented scope

- **Primer: 40 lessons**, grouped into sounds/short words, letter teams/blends, and vowels/word parts. Each lesson has oral sound work, a model/word-change sequence, two dictated practice words, two reserved transfer spellings, connected text, an original composition, and a review. The first sounds appear one at a time. Later reading explicitly lists supported words, rather than claiming that every word is independently decodable from the current pattern. Early spelling uses a cumulative letter bank. Letter names and phonemes are not conflated: synthetic speech supplies whole-word anchors and mouth directions, not purported isolated-phoneme recordings.
- **Reader: 8 units / 48 lessons**. Cause and effect/fable; character inference; sentence roles; paragraph development; poetic movement; comparison; creative adaptation; a small cross-text inquiry.
- **Cultivator: 8 units / 48 lessons**. Gothic atmosphere/uncertain evidence; satire; perspective/authority; claims/warrants; conceptual boundaries; cross-text synthesis; creative-critical adaptation; sustained inquiry. Literary and political interpretation is judged by evidence and reasoning, never agreement.
- **Vocabulary: 7 units / 35 lessons**. Context; associations and boundaries; morphology; register; senses; rare-word usage; a personal lexicon. Three words are selected from placement/review history and pinned once work begins. Students can choose other words from the existing 104-entry source-linked bank. Existing spaced word practice remains available.
- Total: **171 newly structured lessons**, in addition to preserved earlier stage checkpoints, the six historical starter sessions, and 300 book-specific unit/passage project plans. Counts describe authored activities, not instructional effectiveness or complete K–12 coverage.

The course unit generator supplies a shared six-part workshop sequence, while each Reader/Cultivator unit supplies distinct text-specific tasks, instruction, a worked approach, criteria, support, and challenge. The worked approach is a recurring illustration, not a model answer to every later draft. Students read assigned full chapters/fables/poems through Gutenberg; the displayed excerpt is an opening reference, not a claim that the entire unit can be completed from it. Each workshop can show the learner’s actual selected project, current reading, and curated project question alongside its work.

All new lesson language and Primer passages are original. Literary quotations and editions are reused from the already verified Gutenberg registers and `src/books.ts`; this revision adds no full-book files. Sources include Aesop, Peter Rabbit, Alice, The Wind in the Willows, Oz, A Child’s Garden of Verses, Udolpho, Gulliver, Flatland, Common Sense, On Liberty, and A Vindication of the Rights of Woman. Full reading assignments retain their titles and chapter divisions. Source excerpts were re-inspected before unit authoring.

## Adaptation and evidence

`src/course-engine.ts` contains inspectable rules:

1. Resume an unfinished draft before recommending a new activity. Revisit a due skill, then an unresolved self-review, and continue a started unit before selecting a new unit.
2. Initial unit recommendations weight missed diagnostic items in the relevant strand, with book-interest matches as a secondary signal. Developmental suitability filters the mature collections separately. These are provisional recommendations, not measured grade-equivalent abilities.
3. Two misses in the last three relevant diagnostic items suggest a focused support task. A rubric marked supported or needing practice also exposes the unit’s support and the learner’s particular criterion. Challenges and other lessons remain available.
4. Primer saves every spelling attempt. Exact spelling ignores case and surrounding whitespace but does not accept missing/extra letters. Showing the answer persists a support flag through reload. Only the first attempt at each reserved word in a round contributes to the independent-transfer signal; later corrections cannot erase a miss. Audio for directions or dictated words is expected; hearing the connected passage is recorded as supported reading.
5. Primer’s next-day review uses missed/supported words at the front of the next round. A successful spelling transfer plus independent reading self-review and checked original writing returns after a longer pause. The earlier attempt history remains intact. This signal is not an automatic assessment of pronunciation, comprehension, or composition quality.
6. Workshop completion requires first work, developed/revised work, transfer, a revision explanation, and every rubric response. All-independent reviews schedule a later return; other reviews schedule tomorrow and focused practice. Participation XP is awarded once per lesson. Later return work has its own response and review.
7. No essay scoring, speech recognition, microphone recording, validated mastery claim, or fabricated Lexile is introduced. Adult involvement is optional; the new Primer directions and dictation do not require a partner. Browser/device audio availability remains a dependency. Explicit replay, stop, voice/rate choices, and recoverable errors are provided.

## Persistence and compatibility

`primerWork`, `courseWork`, `courseCursor`, `audioRate`, and `audioVoice` are optional additions to the existing state. The storage key remains `literacy-garden-v1`. Old stage reviews, six-session drafts, diagnostic history, vocabulary reviews, project snapshots, dates, book notes, and XP are preserved. The notebook displays new composition and workshop drafts. Earlier checkpoints are available in a clearly labeled course disclosure; earlier introductory work appears when it exists. Dashboard next activity uses the new program.

## Review limits

This is a substantial original program expansion, not a certified phonics curriculum, validated adaptive assessment, full K–12 scope-and-sequence, or replacement for specialist instruction. Pronunciation and instructional effectiveness need learner piloting and expert review; audio playback tests do not establish pedagogical sound quality. Oral performance and interpretation remain self-reviewed. These limits are documented without making an adult a required step in the child’s flow.

## Verification

The production build passes. All 56 logic/content/service checks pass, including held-out transfer words, preservation of incorrect first attempts, supported-answer flags, spaced review, saved-draft priority, focused-review insertion, source references, and an appropriate inquiry option for younger advanced readers. All 28 browser scenarios pass; the three new scenarios were rerun after the final eligibility/rule refinements. Earlier six-session and stage tests now explicitly exercise the retained legacy paths rather than assuming they are the default curriculum.

The new browser coverage completes a Primer lesson with an error and a supported correction, retains the earlier attempt and writing, completes and revisits a workshop, and verifies dashboard resumption. Automated accessibility and horizontal-overflow checks cover five new workspace states at 1440, 390, and 320 pixels. Desktop and phone screenshots were inspected, with capture repeated after fonts settled. A separate, unstubbed local Chrome check found available English voices, entered the speech playing state, and reported no speech error. The end-to-end test’s deterministic speech stub verifies controls/state rather than voice quality. Build, browser, screenshot, and runtime records are in ignored `artifacts/course-*` files. The existing prepared-data bundle advisory remains (about 1.11 MB minified, 344 kB gzip).
