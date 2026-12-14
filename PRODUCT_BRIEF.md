# Verso & Voice — living product and brand brief

Updated: 2026-12-13. The user explicitly selected **Verso & Voice** and **Literary Deco: book-cover geometry, stepped rules, restrained ornament**. This supersedes Chapter & Pencil.


Repository cleanup note: paths named in earlier revision records may refer to retired authoring files. Current source evidence is in `research/gutenberg/`; runtime curriculum data is in `src/`. Full-book downloads, catalog snapshots, and retired scripts are excluded from Git.

## Purpose

Create a K–12 literacy enrichment website for all learners. Develop reading comprehension, creative production, independent interpretation, writing, and synthesis through substantial texts and original student responses. Multiple-choice practice must not dominate the learning experience; the diagnostic is the principal exception.

Students should explain, support interpretations, revise, and make something of their own. Different interpretations are welcome when supported by the text. Literary difficulty, developmental appropriateness, foundational skills, and interests must be considered separately.

## Confirmed decisions

| Question                | User decision                                                                                                                                                             | Date                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Primary audience        | Enrichment for all learners                                                                                                                                               | 2026-12-13                                 |
| First developed sample  | Primer, with careful early-reading progression                                                                                                                            | 2026-12-13                                 |
| Feedback                | Self-reflection and model comparisons first; AI feedback later                                                                                                            | 2026-12-13                                 |
| Language and corpus     | US English, secular, public-domain classics respected in the literary canon                                                                                               | 2026-12-13                                 |
| Visual direction        | Literary Deco within the experimental editorial system: staggered serif lettering, one headline ink, stepped color fields, varied rules, restrained bookplate ornament, generous margins, and direct functional language.                     | 2026-12-13, revised after visual feedback  |
| Landing-page refinement | Remove the AI-generated hero illustration and replace the rejected display font with literary-engraving typography: fine, sculpted serifs and strong thick–thin contrast. | 2026-12-13                                 |
| Palette and copy        | Cobalt, lilac, paper white, ice blue, deep plum, periwinkle, violet, and a single dark headline ink. The earlier muted-sage palette and alternating word colors are superseded.                                             | 2026-12-13                                 |
| Preview and hosting     | Local ports only; never Sites or its skill/workflow                                                                                                                       | Standing preference, reiterated 2026-12-13 |
| GitHub                  | Wait for approval to contribute to a new repository; use GitHub CLI when authorized                                                                                       | 2026-12-13                                 |

## Research and authoring process

Research and web search precede curriculum generation. Prefer primary sources and examine actual literary texts rather than trusting automated catalog summaries. Offer meaningful choices or ask questions before generating new content. Distinguish source quotations, adaptations, and original instructional material. Preserve author, title, edition, source URL, passage location, and review status. A historical source's existence is not evidence of instructional effectiveness.

The initial content questions have been answered. A Primer sample and the initial product implementation can proceed within those answers. Broader curricula will require further selection and review. See `RESEARCH.md` for evidence and limitations.

## Latest refinement: expressive wordmark lettering, 2026-12-13

The user asked for lettering that better fits the theme and stands apart from the background. When offered directions, they specified **“Expressive ligature with sculpted serifs and extremely slight cursive influences.”**

The name now uses a customized title-case wordmark: sculpted Cormorant Garamond outlines at a stronger weight, original curved **er** and **ce** joins, and lightly swept **V** terminals. The lettering stays upright, uses one dark ink, and keeps the calligraphic influence confined to these small details. The lowercase curves add distinction while the established Deco geometry remains in the surroundings. The navigation uses the same lettering at a smaller scale; phone navigation retains the bookplate mark.

The outline that crossed the second word and the internal vertical rule have been removed. A very narrow paper-colored clearance around the hero contours prevents the remaining background divisions from cutting into letter edges. This is flat separation, without a shadow, bevel, colored accent word, or extra frame. The two lines have revised widths and spacing at phone, tablet, and desktop sizes.

`src/Wordmark.tsx` renders the scalable artwork. `scripts/build-wordmark.py` records the licensed font source, optical positions, and original joins; `src/wordmark-data.ts` contains the resulting contours. An ordinary accessible heading and home-link label preserve the full name, while the decorative vectors are hidden from assistive technology. No additional font dependency or raster artwork was introduced. Curriculum, learner progress, and the Udolpho demonstration are unchanged.

Verification: the production build and both existing dashboard-navigation and Udolpho-to-notebook browser scenarios passed. The three landing exercise steps were reviewed at six widths from 320 to 1920 pixels, and shared navigation at five widths including the 601-pixel breakpoint. Reviewed states had no automated accessibility violations, page errors, or horizontal overflow. A manual screenshot inspection also found and corrected clipped dashboard tool text just above the phone breakpoint. The full brand name remains available as the heading and home-link accessible name. Reports use the `lettering-` prefix in `artifacts/`; the pre-existing prepared-data bundle-size advisory remains.

### Lettering smoothing refinement

The user requested smoother strokes and less choppy ligatures. The V now has a single redrawn outline with continuous curved terminals. The original e/c exit tips are replaced by longer, smoothly tapered connections into r/e; the old tips no longer protrude beneath an added connector. Overlapping contours are merged before export, so the narrow paper clearance follows the finished silhouette without internal seams. The same artwork is used at hero and navigation sizes.

The production build passed. Enlarged, high-density wordmark and navigation captures were inspected; review at 1440, 768, 390, and 320 pixels found no automated accessibility findings, page errors, or horizontal overflow. The accessible heading and home-link names remain intact. Evidence is in `artifacts/smooth-wordmark-review.json` and the corresponding `smooth-` screenshots. Build-only geometry dependencies are recorded in `scripts/wordmark-requirements.txt`; no browser dependency was added.

## Previous revision: Verso & Voice / Literary Deco, 2026-12-13

The user requested Art Deco influence for both the decorative language and the name. They selected **Literary Deco: book-cover geometry, stepped rules, restrained ornament**, then **a distinctive literary name with a subtle Deco connection**, and finally **Verso & Voice — reading paired with independent expression**.

- **Name:** Verso & Voice is applied to the hero, accessible home link, navigation, page titles, footer, and new notebook export filenames. The original browser-storage key and all learner work remain compatible. The name's literary meaning leads; its subtle Deco association is expressed through the book-cover composition rather than a claim that the phrase is historical.
- **Cover:** a two-line, single-ink wordmark in sculpted serif capitals. Original SVG color sections have stepped profiles, paired rules, and deliberately varied plum, violet, cobalt, and paper line weights. The fields are filled and cropped; there is no independent empty frame. The introductory label has clear space above the ornament. The two-section landing and substantial Udolpho interaction remain.
- **Shared system:** a small bookplate mark identifies the home link, including on phones; stepped rules and pale heading tabs carry the identity into workspace pages. The dashboard keeps its connected tools, open activity sheet, and restrained progress. No extra landing copy, decorative images, or card-within-card borders are introduced.
- **Spacing and motion:** the second wordmark line is offset, with separate mobile spacing. The introductory paragraph and action remain clear of the artwork. Color fields settle once on entry; reduced motion disables this. Reading text and controls do not move.
- **References:** primary institutional accounts of Deco and Pierre Legrain's bookbinding albums informed the geometry and asymmetry. See `RESEARCH.md`. These are original code-native ornaments, not copied historical designs, and no educational-benefit claim is made for the visual style.

The earlier names and rejected frame treatments recorded below are historical. `NAMING.md` records the selected name, alternatives, and limited name-use screening.

Verification: the production build and the two existing browser scenarios for dashboard navigation and Udolpho evidence-to-notebook continuity passed. Automated accessibility, overflow, and page-error review found no unresolved issues across 104 workspace state/viewport combinations (1440, 768, 390, and 320 pixels), plus the landing demonstration at six widths from 320 to 1920 pixels. Representative desktop, tablet, and phone screenshots were inspected. Sampled dashboard/control text contrast remains at least 5.08:1; visible cobalt focus rings measure 7.64:1 against paper. Reduced motion disables the decorative entry animation. These are implementation checks, not a complete accessibility audit or evidence of educational effectiveness. Reports are `artifacts/deco-workspace-review.json`, `artifacts/deco-landing-review.log`, and `artifacts/deco-contrast.json`. The existing prepared-data bundle-size advisory remains.

## Previous revision: extensive diagnostics and modular print composition, 2026-12-13

The user requested a more extensive and demanding reading diagnostic, vocabulary placement reaching rare words, modular divisions within the landing colors, and restoration of the dashboard's editorial character. They then rejected uniformly colored, uniformly weighted decorative borders.

Confirmed choices before authoring: **25–35 reading questions with an optional harder extension**, and **both context recognition and short explanations for vocabulary**.

- Reading: 144 original questions, seven provisional challenge bands, and six strands. Sessions have 30 questions, an optional six-question extension, and saved unscored writing. Difficulty adapts within each strand. New upper-level material addresses ambiguity, unreliable narration, syntax, qualifications, causal reasoning, warrants, counterevidence, and synthesis. Earlier results remain available, and retakes preserve earlier writing and ongoing coursework.
- Vocabulary: a separate course diagnostic uses 6–24 adaptive context questions and three explanations/examples with model comparison, self-review, dictation, and an optional adult note. Its 104-word bank spans seven collections, from everyday language through rare words such as anfractuous, catachresis, and quiddity. Placement sets the starting practice collection, includes missed words, and preserves previous reviews. Grade seeds the start without limiting the ceiling. Learners may browse every collection. The diagnostic is accessible near the beginning of the Vocabulary course page and from its word-practice page.
- Assessment claims: these are original research-informed editorial checks, not validated measures. Recognition and self-reviewed use remain distinct. No automatic evaluation of prose, vocabulary-size estimate, official Lexile, or grade-equivalent score is introduced. Research and the exact branching rules are recorded in [the diagnostic source map](research/diagnostics/README.md).
- Landing: the standalone outline is removed. Filled color fields are internally divided with differing weights, ink colors, paper gaps, and open joins. Plum hairlines, cobalt rules, violet divisions, and ice-blue breaks form a deliberate hierarchy; the letters remain a single dark ink. No new illustration or landing section is added.
- Dashboard: repeated double frames are removed. The three main tools form a connected color strip; the next activity becomes an open pale working sheet with an offset lilac tab. Strong text contrast, visible focus, and quieter progress remain.

The earlier independent-frame and repeated-inset-frame directions below are historical and are superseded by this revision.

Verification: production build and all 46 logic/source/service/routing checks passed. All 20 existing browser scenarios passed, along with three new scenarios for the expanded reading check, rare-word placement, and the young-learner floor; the affected diagnostic and course flows were rerun after refinements. Visual/accessibility checks covered 36 dashboard/check-in/word-practice state–viewport combinations, 24 new placement/course combinations, and the landing demonstration at six widths through 320 pixels. No unresolved page errors, horizontal overflow, or automated accessibility violations were found in those reviewed states. Sampled text contrast remains at least 5.08:1, with visible three-pixel cobalt focus rings. Reduced motion disables decorative animation. Reports use the `modular-`, `placement-`, and `diagnostic-` prefixes in `artifacts/`. The prepared-data JavaScript bundle still produces Vite's size advisory; no full book files were added.


## Previous revision: stronger dashboard contrast and an editorial cover, 2026-12-13

The user requested more deliberate dashboard contrast/borderwork and a more distinctive editorial landing page. This continues the approved print identity without introducing new content or top-level destinations.

- **Dashboard:** the three primary tool entries use stronger ice-blue, periwinkle, and lilac papers, with dark plum outer rules and a fine inset frame. The next activity uses a paper-white working surface (pale ice for Primer), an outer/inset border, and the existing offset lilac tab. Darker separators, framed notebook/reading links, and a compact ruled strip for Projects, Notebook, and Preferences clarify the hierarchy. The main reading text stays in dark ink.
- **Landing:** the wordmark is larger, with a smaller sculpted ampersand and a more pronounced offset between its two lines. A fine independent frame crosses the existing cropped color planes, producing a layered cover composition. The metadata label and primary action receive matching border treatments; the substantive reading demonstration retains its two-column editorial spread and gains a framed source passage.
- **Motion:** only the decorative independent frame subtly changes registration on hover for fine-pointer devices. Reduced motion disables transitions and keeps the frame stationary. No reading text moves.
- **Responsive behavior:** typography and fields resize through phone and tablet widths; the introductory paragraph is separated from the decorative artwork. The narrow dashboard work strip omits redundant arrows to preserve readable labels and avoid overflow.
- **Contrast and focus:** the measured dashboard text/control samples exceed 5:1; primary card borders exceed 7:1 against their internal surfaces. Three-pixel cobalt keyboard focus rings remain distinct on both dashboard controls and the landing action. Inset rules are decoration and do not replace the focus indicator.

No new fonts, dependencies, images, student materials, or learner-data changes were introduced. Home and Dashboard remain the only top-level navigation choices.

Verification: production build and the two existing browser scenarios for dashboard onboarding/navigation and the full Udolpho evidence-to-notebook flow passed. The landing demonstration was visually reviewed through all three steps at 1920, 1440, 1024, 768, 390, and 320 pixels; final-state accessibility, overflow, page-error, and focus checks passed. Dashboard review covered 25 learner-state/viewport combinations through 320 pixels, with no unresolved accessibility violations, page errors, or horizontal overflow. The final tablet spacing was rechecked separately. Contrast, focus, and reduced-motion records are in `artifacts/print-contrast.json`; screenshots and review logs use the `print-`, `editorial-`, and `theme-` prefixes. The existing prepared-data build-size advisory remains.

## Previous revision: landing borderwork and a dashboard hub, 2026-12-13

The user requested restrained borderwork on the landing page's decorative squares and **only two top-level destinations: the landing page and dashboard**. Diagnostics, libraries, courses, and other student tools are now accessed through the dashboard.

- Fine inset rules follow the existing lilac, cobalt, and ice-blue decorative fields. The rules remain inside the abstract shapes, without shadows, bevels, or new illustration assets. The staggered wordmark, existing palette, and Udolpho demonstration remain intact.
- Global navigation contains only **Home** and **Dashboard**, both visible on mobile without a menu. The main landing action opens the dashboard. The small-screen wordmark uses C&P to leave room for the two destinations.
- The dashboard has explicit **Diagnostics**, **Courses**, and **Library** entries. **Projects**, **Notebook**, and **Preferences** are accessible there, alongside the existing next activity, current projects, vocabulary, reading, and participation XP.
- New learners see their actual starting state and begin the grade/interest survey and diagnostic from the dashboard. An unfinished check-in can be resumed; a completed diagnostic opens its results for review. No fictional preview profile or assigned course is created. Stage progress is shown after the check-in.
- Tools and activities are dashboard workspaces at `#dashboard/<workspace>`, with one visible **Back to dashboard** link. Saved older links such as `#library/garden` still open the same content and normalize to the dashboard route. Book filters, chapter links, catalog queries, draft responses, and saved project plans remain compatible.
- The routing change preserves normal browser Back/Forward and root-entry behavior: a returning learner entering the root opens the dashboard, while explicitly opening Home remains on the landing page. No learner storage migration or curriculum change is required.

Verification: production build, all 35 logic/source/service/routing checks, and all 20 browser scenarios passed. The dashboard onboarding scenario also passed after the final starting-state refinement. Visual and automated review covered 36 route/state combinations at 1440, 390, and 320 pixels with no page errors, horizontal overflow, or accessibility violations in those states. Existing book filters, saved projects, source reading, and browser return navigation remain covered. Artifacts: `artifacts/hub-review.json`, `artifacts/hub-final-layout.json`, and `artifacts/hub-browser-final.log`. Preview remains local at `http://127.0.0.1:43127/`.

## Previous revision: the editorial identity throughout the application, 2026-12-13

The user requested the new theme in **all sections and portions** of the website, with continued refinement of spacing and placement. They selected **ice blue, deep plum, periwinkle, and violet** as additional colors. These are additions to cobalt, lilac, paper white, and dark ink; they do not reintroduce the earlier warm or sage identity.

| Color | Value | Role |
| --- | --- | --- |
| Paper white | `#FDFDFF` | Page and writing surfaces |
| Dark ink | `#1C2036` | All headlines, wordmarks, and primary reading text |
| Cobalt | `#2D42C6` | Primary actions and source links |
| Lilac | `#D6C5FF` | Offset fields, saved topics, selected project scope |
| Ice blue | `#DCEEF7` | Source passages and Primer surfaces |
| Deep plum | `#482C55` | Active navigation, chosen interests, selected book covers |
| Periwinkle | `#BEC9F3` | Desk sheet, stage numbers, book covers |
| Violet | `#7450BD` | Selected activity steps and participation progress |

Lighter stocks support longer reading and notes: ice `#EEF7FB`, lilac `#EEE7FA`, and periwinkle `#EDF0FF`. Small secondary text uses `#484D65`; control outlines use `#757F9C`. Strong color is carried by surfaces rather than alternating headline words. Existing Cormorant Garamond and Source Serif 4 remain the only font families.

- One shared palette replaces the earlier independent green/gray/rounded-card treatments throughout the CSS. `src/palette.css` owns color values; `src/theme.css` owns the shared page grid, controls, panels, and responsive adjustments.
- The two-section landing retains its staggered wordmark and cropped fields, with one ice-blue layer added and the passage set on ice blue. Desk, course, and collection pages now use corresponding offset paper shapes, larger serif headings, flat panels, and consistent margins.
- Onboarding, diagnostics/results, all four learning tracks, Primer activities, vocabulary practice, rubric review, and preferences use the same controls and surface colors. Selected states retain semantic attributes, borders, and text labels alongside color.
- The library heading and wider-catalog link share a desktop row so books begin higher on the page. Book covers use four palette combinations, with restrained vertical offsets on wide screens. Book previews, curated plans, project schedules, writing workspaces, online search, full-book controls, and reader notes follow the same system.
- Notebook entries and project panels use quieter ice/lilac stocks. Full books retain plain reading surfaces; a redundant reader heading was removed to leave more room for the text. Learning text stays horizontal, with no decorative shapes inside passages or response fields.
- Mobile menus expand within the header, rather than overlapping content. Narrow forms, vocabulary grids, lesson tabs, and project controls reflow; reduced-motion and larger-text preferences are preserved.

No new curriculum, prompts, book recommendations, dependencies, image assets, or learner-data formats were introduced. All source-linked materials and saved-work behavior remain in place.

Verification: production build and all 20 existing browser scenarios passed. The route/state audit covered 130 combinations at 1440, 1024, 768, 390, and 320 pixels, with no unresolved automated accessibility violations, horizontal overflow, or page errors in the reviewed states. Coverage includes mobile menus, larger reading text, rubric review, project timelines, reader notes/settings, vocabulary responses, and empty projects. Screenshots were inspected across representative desktop and mobile pages. Review records are in `artifacts/theme-review-complete.json`; the local preview remains `http://127.0.0.1:43127/`. The existing prepared-data bundle size advisory remains.

## Previous revision: an experimental editorial composition, 2026-12-13

The user asked to push the emerging identity through editorial spacing and abstracted color. They selected **“Offset print layers: cropped color fields, misaligned blocks, generous margins.”** The single dark headline ink, cobalt/lilac/paper palette, serif fonts, two-section landing, and Udolpho demonstration remain the foundation.

- The wordmark now occupies two staggered lines at a larger scale. A tilted lilac plane passes behind it and extends beyond the page edge; a separate cobalt block balances the opposite margin. The source of emphasis is composition and spacing, while all headline letters retain one ink color.
- The introductory description and actions sit beneath the indented second line, with a larger interval before the demonstration. The existing concise copy is retained. Decorative fields settle into position once and honor reduced motion; type does not fade or move across the reading passage.
- The demonstration becomes an asymmetric spread. On desktop, numbered steps occupy a left margin, the source passage forms a lightly colored column, and the writing column begins lower. The second interpretation example is offset within the writing column. Reading text and controls remain horizontal.
- On tablets, steps return to a horizontal row. On phones, the reading and writing panels stack, the passage can collapse during writing, and the color crop adjusts to the viewport. Cropping applies to abstract fields rather than words or controls. The exercise, evidence selection, revision, saved work, and earlier Alice notebook entry are preserved.
- Implementation lives in `src/editorial.css` with a small semantic wordmark/decorative-layer change in `src/Landing.tsx`. No new fonts, image assets, dependencies, or instructional material were added.

Verification: production build passed. Three existing browser scenarios passed, covering landing/learning accessibility, desk navigation, and the complete Udolpho evidence-to-notebook flow. Visual and automated checks covered widths 1920, 1440, 1024, 768, 390, and 320 pixels, with no horizontal overflow, page errors, or accessibility violations in the reviewed states. Keyboard focus and reduced-motion behavior remain covered. Review artifacts use `artifacts/editorial-`; preview remains `http://127.0.0.1:43127/#home`.

## Previous revision: stronger color and substantive close reading, 2026-12-13

The user rejected the subdued colors, alternating headline colors, and elementary Alice demonstration. After being offered options before new material was authored, they chose **cobalt, lilac, and paper white** and **The Mysteries of Udolpho: atmosphere, inference, and uncertain evidence**. These choices supersede the older landing treatment and muted-sage palette below.

- **Identity:** one dark ink across the whole Chapter & Pencil wordmark, heavier display typography, a full-width lilac field, and cobalt controls. The public header uses the C&P monogram while the opening introduces the full name. Color, scale, and spacing supply emphasis; the colored ampersand, accent word, and drawn underline are removed. The opening has one concise description and the existing check-in/desk actions.
- **Exactly two main sections:** the opening and a close-reading workspace. The library remains separate. No illustrations, gradients, extra promotional panels, or decorative slogans were introduced.
- **Substantive demonstration:** a verified 113-word passage from Udolpho, Volume II, Chapter V, at Emily’s arrival. The study asks how description, personification, obscurity, and expectation influence judgment before she knows what is inside the castle.
- **Evidence → interpretation → reconsideration:** learners freely select words from the original passage, or type a quotation using a keyboard-accessible field. Up to five source phrases can be saved and highlighted. A first response connects textual details and distinguishes observation from inference. Two clearly labeled original interpretive examples then invite a revision or defense of the learner’s claim. The response is not graded or restricted to a prescribed interpretation.
- **Continuity:** selected quotations, the first interpretation, revision, and current step save locally under `udolphoStudy`. They survive check-in, appear in the notebook, and are included in existing exports. Earlier Alice responses remain in the notebook under their original label; they are not relabeled as Udolpho writing.
- **Interaction and access:** native text selection, a typed-quotation alternative, removable evidence, collapsible passage and word notes, keyboard focus on step changes, and reduced-motion support. On phones, advancing to writing collapses the passage, which can be reopened. The sample is labeled Cultivator; the full platform remains K–12 enrichment.

Source and research records are in `research/gutenberg/landing-udolpho-register.json` and `RESEARCH.md`. The chapter was checked against actual text; only the selected passage and adjacent context were retained, not a new complete book file. The activity is an original research-informed editorial example, not a validated assessment.

Verification: the production build and all 33 logic/source/service checks pass. Nineteen existing browser scenarios pass, and the revised Udolpho scenario passes after targeted rechecks of contrast, keyboard focus, and notebook continuity. Visual and automated accessibility review at 1440, 390, and 320 pixels found no horizontal overflow, page errors, or accessibility violations in the tested views. Both text selection and keyboard quotation entry were exercised. Earlier Alice writing remains accessible alongside the new first interpretation and revision. The prepared-data bundle retains its existing Vite size advisory (about 768 KB before gzip); no complete book text was added. Preview remains local at `http://127.0.0.1:43127/#home`.

## Previous revision: expressive landing and a wider world of ideas, 2026-12-13

The user requested fewer landing sections, a less static identity, and more philosophy, political writing, and satire, explicitly naming *The Mysteries of Udolpho* and *Gulliver’s Travels*. Before new materials were authored, they selected **contrasting perspectives, mostly older learners** and **expressive typography with one interactive reading-to-writing demonstration**. These decisions supersede earlier landing layouts and catalog counts below.

- **Two landing sections:** a typographic introduction with a brief arrival animation and drawn underline, followed by one reading/writing demonstration. The existing cool palette and serif fonts remain. Course showcases, sample-day panels, and research marketing panels have been removed from the landing page. The library and learning path retain their dedicated pages; returning learners still open their desk.
- **An actual interaction:** two attributed questions from Alice invite students to notice what changes when cats and bats exchange places. A highlight control draws attention to word order, and an open response saves locally, survives check-in, and appears in the notebook. No answer is automatically scored. Motion is disabled when reduced motion is requested.
- **54 specific interests in nine groups:** new choices address justice, knowledge, identity, authority, liberty, education, empire, irony, unreliable narrators, class, persuasion, and change. These are reading interests, not inferred beliefs. Prior preferences remain compatible.
- **114 prepared Gutenberg works across 13 genres:** 14 additions include *Udolpho*, *Candide*, *A Modest Proposal*, *Erewhon*, *Flatland*, *A Connecticut Yankee in King Arthur’s Court*, *The Prince*, *The Republic*, *On Liberty*, *A Vindication of the Rights of Woman*, *Common Sense*, *The Social Contract*, *Leviathan*, and *The Souls of Black Folk*. The existing *Gulliver’s Travels* now has a political-satire preview and revised unit while retaining its identifier and saved-project compatibility.
- **Discovery:** Philosophy, Politics & power, Satire & irony, and Gothic & suspense offer direct topic entry points. Existing age/content eligibility, saved shelves, genre/skill filters, and return-state restoration remain. Mature additions are placed in older-learner collections with contextual notes.
- **228 work-specific plans, with 494 reading milestones:** every work has a chapter/section unit and a shorter passage project. Udolpho covers all four volumes in eight reading groups, followed by creation and revision, over an editable suggested 80 days. Gulliver covers all four voyages. Selected scopes for longer philosophical works are stated explicitly. Prompts ask for textual evidence, distinctions, objections, and interpretation; agreement with an author is not a criterion.
- **Source handling:** official Gutenberg metadata, actual passages, and relevant chapter contexts were inspected before authoring. Fourteen new whole texts were read into memory for verification; only selected research evidence and metadata were retained. On-demand reading still creates no complete book files. Existing source archives and student work remain intact.

The 16 starter advancement stages remain unchanged. The expanded literary plans and suggested grade/pacing judgments are original editorial drafts requiring educator review and learner piloting, not a validated complete K–12 curriculum.

Verification: production build passed; 30 logic/source/service checks and 20 browser scenarios passed. New browser coverage includes the two-section landing, reduced motion, saved response continuity, interest persistence, theme filters, Udolpho’s plan, and younger-learner restrictions. Desktop and mobile visual review covered the landing, satire shelf, and Udolpho project. Landing checks at 1440, 390, and 320 pixels found no horizontal overflow, page errors, or automated accessibility violations. A live Udolpho reading request returned HTTP 200 with `Cache-Control: no-store`. The build still reports a catalog bundle-size advisory (about 760 KB before gzip); no complete books are bundled. Local preview: `http://127.0.0.1:43127/#home`.

## Required experience

### Onboarding and diagnostic

Select grade and interests. Assess relevant foundational skills, vocabulary, grammar, sentence composition, comprehension, and argumentation. Begin near a student's selected grade and offer harder questions when performance warrants it; provide easier probes when appropriate. A younger advanced learner must not be capped by grade alone.

The diagnostic is primarily multiple choice. Proposed implementation includes an independent writing or adult-transcribed oral sample so recognition and composition are not conflated. Results are provisional starting recommendations, not clinical findings, standardized scores, or validated grade-equivalent estimates. A small pilot item bank cannot establish mastery of all K–12 skills. Support assessment and instruction must distinguish listening from independent reading.

### Primer

Primarily for beginning readers, often kindergarten, and students needing foundational review. Teach sound awareness, sound–letter relationships, blending, spelling, word relationships, and sentence construction. Take literary and visual inspiration from historical primers such as McGuffey while using an explicit, cumulative instructional sequence.

Require students to compose and explain rather than merely copy. Progress toward short written responses about reading. Access to historical children's books near the transition to Reader depends on demonstrated skills and the amount of adult/read-aloud support; it is not a universal kindergarten benchmark.

The first sample unit develops short-a words and simple original sentences. Adult support is available for nonreaders. Oral demonstration, paper writing, and adult transcription must be distinguished from independent keyboard work. Do not represent synthesized speech as a validated pronunciation assessment.

### Reader

Generally lower elementary, often through grades 3–4, with placement guided by evidence. Read worthwhile multi-paragraph texts and write connected paragraphs. Develop sentence variety, grammar, and individual style. Include stories, essays, and multistep creative projects about suitable historical children's books. Offer activity choices based on interests.

### Vocabulary

Available across grades. Connect words through meaning, context, morphology, and prior knowledge. Older learners record initial inferences, known synonyms, roots or meaningful parts, and original usage. Confirm meanings and word parts with reliable references; roots do not always determine current meaning. Younger learners may explain or dictate answers. Use spaced retrieval and adjust review intervals from practice evidence; avoid claiming one prototype schedule is scientifically optimal.

### Cultivator

For middle and higher grades according to readiness. Emphasize creative work, personal taste, sustained writing, essays, synthesis, and book projects. Students choose a classic and activities for phases of a unit. The dashboard makes their chosen commitments, next actions, and completion visible. Choices should change expressive form and topic while preserving the instructional goal.

### Adaptation

Adapt reading difficulty, scaffolding, pace, practice, and project recommendations to evidence and interests. Keep skill estimates separate instead of treating the student as one number. Interest-based recommendations should offer exploration as well as familiar subjects. A difficulty increase must not automatically expose a young learner to older subject matter.

### Dashboard and motivation

Show a modest XP progress bar, current courses, upcoming work, and meaningful progress. Award XP for completed learning actions; keep it distinct from mastery. Avoid leaderboards, punitive streaks, extraneous statistics, and distracting displays. The main action should be obvious.

## Brand and interface

Calm, literary, spacious, and cool in color. The user rejected the original botanical decoration, then the Young Serif landing-page font and AI-generated hero illustration. They chose a literary-engraving display style. Their latest feedback rejects dull colors and alternating headline colors. They selected cobalt, lilac, and paper white with a single dark headline ink. Earlier objections to warm colors, excessive slogans, and sans-serif text still apply. Use serif typography throughout, an illustration-free opening, direct functional headings, and concise explanations. Remove redundant taglines, decorative slogans, and repeated calls to action. Preserve useful instructions and necessary feedback. Pastel accents are a design preference, not an established developmental requirement.

Use dark text on light surfaces, visible keyboard focus, readable line lengths, responsive layouts, comfortable touch targets, and reduced-motion support. The landing page may have expressive typography, animation, and interactive demonstrations; its opening remains illustration-free. Learning screens should focus on the activity.

Avoid excessive subheadings or catchphrases, one-sided bevels, excessive gradients, partially italicized headings, gratuitous icons/favicons, and routine drop shadows. Avoid small text clutter. Use plain labels and concise instructions. Do not bury the learning task inside navigation.

### Current visual system

- Cormorant Garamond for display headings and the wordmark. Source Serif 4 for body text, navigation, controls, instructions, and reading passages. Both are served locally with their licenses. Sources: [Cormorant](https://github.com/CatharsisFonts/Cormorant), [Source Serif](https://github.com/adobe-fonts/source-serif).
- Paper white `#fdfdff`, dark ink `#1c2036`, muted text `#555c75`, cobalt `#2d42c6`, lilac field `#d6c5ff`, and pale lilac `#f3efff`. Keep headings and wordmarks in one ink. No cream, peach, yellow, or terracotta surfaces.
- The landing page introduces the brand and an Udolpho close reading, with a desk preview available through its main actions. The library remains on its own page. Returning learners open their dashboard by default. Public browsing and curriculum previews remain available.
- The opening remains typographic. Warm generated illustrations have been removed from the interface and archived outside public assets; provenance remains in `public/art/manifest.json`.
- The Udolpho demonstration supports free evidence selection, independent writing, and revision. Offset color fields settle into place without moving or fading the wordmark. Subtle interaction motion respects reduced-motion settings. Learning screens retain spacious reading and writing areas.


## Current student experience and on-demand books, 2026-12-13

The user selected **“Personal desk: focused, welcoming, one clear next step”** and **“Yes: simpler for Primer, more independent for Reader and Cultivator.”** These earlier decisions refined the student workspace. The later cobalt/lilac decision above now governs the palette; the illustration-free and concise-copy constraints remain.

- **Personal desk:** one prominent next learning activity, up to two active projects, vocabulary, notebook access, and a small shelf of current/saved reading. XP stays modest. Stage progress is available in a disclosure instead of occupying the main workspace.
- **Stage-aware work:** Primer separates Read & try, Your turn, and Look back. Its later instruction shows one teaching step at a time with reading-partner guidance. Reader and Cultivator use Learn, Practice, and Checkpoint; passages sit beside the writing area on larger screens. Checkpoint responses and rubric review occupy separate steps. Existing drafts, models, support modes, revisions, and advancement requirements remain intact.
- **Navigation:** My desk, Learning path, Projects, Library, Notebook; Preferences separate. Keep library search/filter state and online catalog searches when returning from reading. The landing page continues to introduce learning rather than lead with the library.
- **Wider Gutenberg access:** search the official catalog by title, author, number, or Gutenberg book-page URL. Open supported plain-text editions on demand, beyond the 150 prepared works. Save minimal book metadata, places, reading settings, and student notes. New catalog results are independent reading; do not imply they have curated projects, age/content review, or a measured reading level.
- **Delivery:** no new complete book files are saved for reading. The local app server retrieves an edition into bounded memory and returns one reading section to the browser. Responses prohibit persistent browser caching; book bodies are not stored in localStorage or the build. This still transfers text to the device and uses memory; it is not zero-byte access or an offline reader. The earlier research archive is retained separately for provenance. The redundant served copies were removed.
- **Availability:** US-public-domain metadata and a plain-text format are required for the in-app reader. Unsupported, missing, or temporarily unavailable editions link to the original Gutenberg page. Original notices remain available. Known curated age restrictions remain enforced; wider catalog results have no automated suitability judgment, and Primer is directed to choose with a reading partner.

The official catalog and mirror choices, future catalog migration, and verification are recorded in `RESEARCH.md`. The server runs with the local preview; static files alone would not provide the reading API if the project is hosted later.

## Learning and library curriculum revision, 2026-12-13

The latest user direction prioritizes a dedicated dashboard, a larger library on its own page, and research-informed advancement. The user selected **rubric self-review with an optional adult check** and requested **all proposed library improvements, especially more selections**, plus more specific survey interests. These answers authorize this revision’s original instructional drafts within the existing secular, US-English, Gutenberg-based boundaries.

- **Dashboard:** current lesson, upcoming project sessions, vocabulary review, course links, and skill-stage progress. XP remains a modest participation indicator. Returning learners land here; public visitors can inspect a clearly labeled dashboard preview without receiving fictitious progress.
- **Navigation:** My desk, Learning path, Projects, Library, Notebook; Preferences separate. The wordmark returns learners to their dashboard. Book readers link back to the originating project.
- **Curriculum:** 16 starter stages: six Primer, four Reader, four Cultivator, two Vocabulary. Each includes explicit instruction, an original worked example, practice, two application tasks, stage-specific criteria, support, extension, and research references. The existing six-session Primer unit connects to the first stage.
- **Advancement:** save both tasks, evidence reflection, response/support mode, and a rubric choice for every criterion. Independent evidence (including independently produced paper work recorded by someone else) supports trying the next stage. Supported work remains practice. Optional adult notes supplement the student’s review. Earlier prerequisites must be reviewed before progress is counted; XP cannot unlock a stage. This is self-reported readiness, not a standardized score or automatic grading. Students may explore later material and revise their reviews.
- **Interests:** 36 specific topics in six expandable groups, including birds, gardens, inventions, theater, history, puzzles, poetry, and ethical questions. Choices can be changed in Preferences. Existing broad interests are retained; exact topic matches receive greater recommendation weight. Age/content filtering remains separate.
- **Library:** 100 Gutenberg works across nine genres, adding nature writing and essays. All books have both a curated reading unit and a four-session passage project: 200 plans, with 423 named reading milestones across the units before creation/revision sessions. Dates remain editable suggestions.
- **Reading tools:** the 100 prepared editions and supported books from the wider catalog load online on demand. The earlier local-file reader has been replaced; full text is no longer copied into public assets or the build. The reader supports text size, spacing, text search, saved reading sections, and book notes. Prose line wrapping adapts to the screen; poetry and drama preserve line breaks. Original illustrated editions remain linked. Reader section numbers are not print page numbers.
- **Library organization:** All books, For you, Saved books; title/author/topic search, course, genre, specific-interest and reading-focus filters, sorting, and curriculum connections. Query state survives opening a book and returning.
- **Notebook:** book notes, curriculum drafts/reflections, saved-review status, Primer work, vocabulary, and projects. Progress and work remain browser-local and exportable; no accounts or cloud sync are implied.

The curriculum is a researched starter sequence, not a complete K–12 course. Its exact sequencing, tasks, rubric thresholds, age suggestions, interest mappings, and pacing are editorial choices requiring educator review and learner piloting. Full-book suitability still needs contextual review; source verification alone does not establish it.

## Initial implementation boundary

Build a functioning local prototype with browser-local persistence: onboarding, a provisional branching diagnostic, dashboard, a complete introductory Primer unit, vocabulary practice and scheduled review, a source-linked library, and configurable Reader/Cultivator project phases. Reading and writing responses should save and remain revisable. No live AI grading is included.

This is not yet a complete, calibrated K–12 curriculum or a production multiuser service. Production accounts, educator administration, a validated assessment bank, full course coverage, licensed measurement integrations, and AI feedback remain future work. State these limits honestly rather than presenting sample content as full coverage.

## Library and naming decisions, 2026-12-13

- The user asked for an expanded library and a more inviting website, then explicitly directed: “Use Project Gutenberg.”
- Approved broadening genres within the existing secular, public-domain, canonical boundaries. The first expansion brought the library to 22 works across novels, stories, poetry, fables, myths, plays, and memoir, each with a selected passage, original open-response question, source link, and reading context.
- Added genre filtering alongside course and title/author/interest search. Logged-in learners see an age-filtered collection, ordered by course and interests. Direct preview links respect that age filter. Public browsing offers all selections for exploration before a profile exists.
- Make the site more welcoming through real book choices, comfortable reading space, and a clear path to browsing. Preserve the cool palette, serif typography, and illustration-free hero.
- Naming direction selected: “Literary and familiar: a name drawn from books, pages, or reading rooms.” The user declined to choose The Page Room or Page & Margin and asked to keep exploring before changing the wordmark. That earlier request was superseded by the later instruction to pick one name. Chapter & Pencil was applied at that stage; it has since been replaced by the user-selected Verso & Voice. See `NAMING.md` for the current decision and earlier exploration.

## Earlier book-project expansion and navigation decisions

This section records the earlier 64-work revision; the current learning revision above supersedes its catalog size and navigation. The user requested a substantially larger library, delegated choosing one name, required prompts and timelines to be specific to each book, and asked for more intuitive navigation. When offered a scope choice before authoring, they selected **chapter-based units plus shorter passage projects**.

- **Chapter & Pencil** connects reading with the learner’s own writing. It replaces the temporary wordmark in navigation, page titles, footer, and notebook exports. The cool palette, local serif fonts, and illustration-free opening remain.
- **64 Project Gutenberg works**, expanded from 22: 38 novels, 11 story collections or stories, five poetry collections, five plays, three myth/epic works, one fable collection, and one memoir. Each has a real excerpt, source link, reading context, and original interpretation question. Search, genre/course filters, age-aware recommendations, and progressive display support browsing.
- **128 project plans:** one reading unit and one four-session passage study for each work. Reading units use named chapters, acts, books, stories, poems, or letters as appropriate. Collections identify their selected scope. Across the units, 266 reading milestones each have an interpretation prompt and a creative alternative; every unit also has a book-specific final project and revision task. Units have four to nine sessions.
- Dates follow the reading load of the particular unit. Students can change the start date, edit each session date before creating the project, and reschedule after starting. Milestones may span multiple days. The dashboard and Projects page show the next unfinished session and actual completion count.
- Primary learner navigation is **My learning · Library · Projects · Courses · My notebook**, with Preferences separate. The wordmark returns home. Mobile uses an explicit Menu disclosure. Book pages have **Read a sample** and **Plan a project** tabs; breadcrumbs and return links preserve library filters.
- A guest’s chosen scope, activities, and dates survive the starting check-in. New projects save a copy of their plan, so later editorial changes cannot rewrite an active assignment. Existing four-session projects keep their prompts, creative formats, responses, reflections, dates, and XP.
- Young-reader plans allow telling or dictating ideas and use simpler reflection language. Book-project feedback is self-reflection guidance rather than automated judgment or a single prescribed interpretation. Primer retains its existing model comparisons.

Source editions, selected divisions, and quotations were checked against Gutenberg. Reading schedules and readiness thresholds are editorial suggestions, not measured reading levels or validated pacing. Whole-book suitability and instructional effectiveness still need educator review and learner piloting.

## Open decisions

- Full course scope, sequence, and successive book selections.
- Whether a particular US state or standards framework should guide a formal crosswalk.
- Adult/educator account model and any future hosted infrastructure.
- Validation and piloting of assessment and adaptive progression.
- AI feedback policy, model, and evaluation when that phase begins.

## Change log

- 2026-12-13: Smoothed the wordmark by replacing overlapping terminal patches and original exit tips with continuous curved outlines, then merging the contours before export. Reviewed enlarged lettering and responsive layouts.

- 2026-12-13: Refined the wordmark following the user’s expressive-ligature choice: title-case lettering, curved er/ce joins, lightly swept V terminals, stronger strokes, and quieter background divisions. Applied matching lettering to navigation and preserved the accessible name.

- 2026-12-13: Applied the user-selected Verso & Voice name and Literary Deco direction across the landing and student workspace, using original stepped geometry, paired rules, serif capitals, and a small bookplate mark. Preserved the existing learning flows and saved work.

- 2026-12-13: Adopted the user’s offset-print choice: staggered typography, cropped color planes, generous margins, a desktop step rail, and an asymmetric Udolpho spread. Preserved the two-section structure, instructional content, and saved work. Verified desktop, tablet, and mobile behavior.

- 2026-12-13: User selected cobalt/lilac/paper white and an Udolpho example after rejecting the muted colors, multicolored headline, and simple Alice exercise. Rebuilt the opening around a single-ink wordmark and replaced the example with free evidence selection, interpretation, contrasting readings, and revision. Preserved Alice drafts and all existing library/project data.

- 2026-12-13: Applied the user’s expressive-typography and contrasting-perspectives choices. Reduced the landing to two sections with an interactive, saved Alice response; expanded to 54 interests, 114 Gutenberg works, 13 genres, and 228 book-specific plans. Added philosophy, politics, satire, and Gothic discovery, including Udolpho and revised Gulliver materials. Preserved existing student work and on-demand reading.

- 2026-12-13: Adopted the user’s personal-desk and stage-aware-interface choices. Simplified the dashboard and separated activity steps; retained the researched curriculum and all saved work. Added official Gutenberg catalog search, on-demand memory-only book delivery, independent-reading shelves, and notebook continuity. Removed 100 duplicate served book files while retaining the source research archive.

- 2026-12-13: Moved the landing page’s focus to learning and introduced a dedicated returning-learner dashboard. Expanded the library to 100 works with complete texts, 36 specific interests, saved shelves, reading tools, and notes. Added 16 source-mapped starter stages, rubric self-review, optional adult observations, and prerequisite-aware advancement. Kept XP separate from readiness and updated navigation to Dashboard, Curriculum, Projects, Library, and My notebook.

- 2026-12-13: Chose Chapter & Pencil under the user’s delegated instruction. Expanded 22 works to 64; authored book-specific reading units and passage projects after the user selected that scope. Added rescheduling, a Projects page, persistent browse filters, a consistent mobile menu, and saved-plan continuity through onboarding.

- 2026-12-13: Expanded the Gutenberg library from six to 22 works after genre approval and source inspection. Added public passage previews, seven genre filters, an opening book shelf, and original interpretation questions. Kept existing saved-project IDs and the wordmark. Continued naming exploration at the user's request.

- 2026-12-13: User rejected the warm colors, excessive random phrases, and non-serif font; selected “Paper white, soft lavender, muted sage, charcoal.” Applied the cooler palette throughout, switched body and UI text to Source Serif 4, unified display headings in Cormorant Garamond, removed slogans and redundant landing sections, and simplified learner-page labels.

- 2026-12-13: User requested removal of the generic landing-page font and AI-generated hero illustration, then selected “Literary engraving: fine, sculpted serifs and strong thick–thin contrast.” Replaced landing-page display type with Cormorant Garamond and reflowed the opening around the headline, introduction, and actions.

- 2026-12-13: Captured the original project requirements and five onboarding decisions. Established research-first authoring, local-only previews, and a Primer-first implementation.
- 2026-12-13: User rejected the initial botanical artwork and generic visual identity. After reviewing options, explicitly selected “Modern storybook: bold editorial type, warm flat illustrations, expressive layouts.” Rework the identity across the landing page and learning screens; retain the established functionality and content scope.
- 2026-12-13: Built the first local React/TypeScript version. Included 40 original diagnostic items across five provisional difficulty bands, 12-question adaptive sessions, a saved writing/dictation sample, six Primer sessions, eight vocabulary entries, six source-linked classical selections, and four-phase projects with individual session choices. The dashboard, notebook, completion-based XP, review dates, local drafts, export, larger reading text, and reduced-motion support are implemented. Working palette: cream `#f8f7f0`, sage `#e5ecd9`, lavender `#e9e3f0`, with restrained peach and pale yellow accents. Typography: Fraunces and DM Sans, served locally with their licenses.

## Current preview and handoff

The local development preview uses `http://127.0.0.1:43127`. No GitHub repository has been created and nothing has been published. `README.md` remains feature-only as requested.

The prototype uses transparent branching rules rather than calibrated adaptive testing. Writing and oral/dictated responses are preserved but not automatically scored. Vocabulary reviews use self-rated recall. Book recommendations prioritize the selected course and interests within the available age-filtered collection. Reader and Cultivator now offer book-specific reading units and shorter passage projects for all 150 works. These are original editorial plans, not a complete validated K–12 course sequence. Further content review and learner piloting remain necessary.

### Verification, 2026-12-13

- Production TypeScript/Vite build passed.
- Seven logic tests passed, including upward/downward diagnostic branching across every starting grade, domain coverage, nonrepeating items, duplicate-XP prevention, and review-date calculations.
- Five browser tests passed, covering onboarding, writing/dictation, all six Primer sessions, saved revisions, vocabulary review, project choices and dates, notebook persistence, and mobile layouts.
- Automated WCAG A/AA checks passed on the landing page, onboarding, diagnostic, dashboard, courses, Primer overview, first lesson, vocabulary, library, notebook, and preferences. These automated checks do not replace accessibility testing with learners and assistive-technology users.
- Desktop and 390-pixel mobile screenshots were inspected. Diagnostic arrow-key selection and reduced-motion rendering were checked. Local preview returned HTTP 200.

### Storybook redesign verification, 2026-12-13

The modern-storybook revision preserves the existing curriculum, diagnostic rules, local drafts, and progress. The production build and all five existing browser scenarios passed across the redesign checks. Automated accessibility checks were repeated on the revised landing page and learning views; a low-contrast lesson numeral was corrected. Desktop and mobile screenshots were reviewed, with final compositions saved in `artifacts/`. The preview remains local on port 43127.

The subsequent typography and hero-removal revision passed the production build and the existing landing/onboarding/diagnostic browser scenario, including automated accessibility and mobile overflow checks. Desktop and mobile landing screenshots were visually reviewed. The rejected hero image is archived outside the public assets directory.

### Cool palette and copy revision verification, 2026-12-13

Production build and all five existing browser scenarios passed, including the learner-view automated accessibility checks. Desktop, tablet, and mobile layouts were visually reviewed. The revised landing page retains the sentence interaction and onboarding links. No curriculum tasks, assessment rules, or saved progress were changed.

### Gutenberg library verification, 2026-12-13

All 16 added Gutenberg reading links returned HTTP 200, and their catalog entries identify US public-domain status. Eight unit checks, including source integrity, and seven browser scenarios passed. The new browser coverage verifies public previews, genre/author filtering, empty-state recovery, age restrictions on direct links, and a saved project using an added selection. Automated accessibility includes the new excerpt-preview layout. Desktop and mobile landing/library screenshots were reviewed. Full-book suitability and the broader curriculum still require separate review.

### Chapter & Pencil expansion verification, 2026-12-13

- Production TypeScript/Vite build passed. Thirteen logic/source checks and nine browser scenarios passed.
- Source checks compare the 58 added previews across both expansions with their downloaded Gutenberg editions. All 64 books have two complete plans with valid suggested schedules. All 48 links checked in this expansion returned HTTP 200; the preceding 16 additions had already passed.
- Browser checks cover a seven-session book unit, editable dates before and after creation, persistence across reloads, accurate progress after the fourth session, final completion, revisiting without duplicate XP, and notebook access. They also cover a guest’s passage plan through onboarding and return, legacy saved writing/creative formats, age filtering, and retained search/genre filters.
- Automated WCAG A/AA checks include the planning, workspace, and Projects screens, alongside the existing learner views. Mobile keyboard navigation, tab arrows, menu Escape focus, and layout bounds were checked. Visual review caught and corrected a menu/header overlap that the automated accessibility scanner did not report.
- Desktop and mobile landing, library, plan, workspace, and project-list layouts were inspected. Review images are in `artifacts/`; the local preview remains at port 43127. No site has been published and no repository created.
- Software/source verification does not establish instructional effectiveness or complete whole-book suitability. The original units remain editorial drafts for educator review and learner piloting.

### Learning, library, and advancement verification, 2026-12-13

- Production build passed; 19 logic/source tests and 13 browser scenarios passed. The build reports a bundle-size advisory for the catalog and plan data; complete books are fetched separately on demand.
- All 100 works have both project modes and valid suggested schedules. The 36 latest previews match retained Gutenberg wording after documented formatting normalization; all 36 new reading links returned HTTP 200. All 100 served text files match the retained originals and include Gutenberg notices.
- Advancement tests distinguish supported work from independent self-review, require evidence from both tasks and a reflection, preserve review snapshots, count prerequisite-aware progress, and prevent repeat XP. Browser coverage follows Primer completion into Reader and checks the dashboard’s chosen path.
- Browser coverage includes all 36 interest choices, preference persistence, topic/skill filtering, personalized shelves, saved books, full-text search, text size/spacing, saved reading sections, notebook notes, and links between assigned reading and projects. Existing diagnostic, Primer, vocabulary, legacy-project, schedule, and age-filter behavior remains covered.
- Automated accessibility checks cover the new public dashboard preview, learner dashboard, curriculum overview, stage instruction, rubric review, and complete-book reader, alongside existing views. Desktop/mobile screenshots were inspected for the landing page, dashboard, library, curriculum, stage, checkpoint, and reader.
- Checks found and fixed missing query restoration, a recommendation-shelf URL omission, and a brief button contrast issue. The notebook now includes reading notes and curriculum drafts/reviews. Long mobile select labels were shortened for readability.
- These tests establish software behavior and source integrity, not instructional effectiveness or validated assessment. Educator review and learner piloting remain necessary. Preview remains local at `http://127.0.0.1:43127/`.


### Student desk and online reading verification, 2026-12-13

- Production TypeScript/Vite build passed; 27 logic/source/service tests and 17 browser scenarios passed. The catalog bundle still produces a size advisory; it contains prepared project data, not complete books.
- Live official OPDS search for Verne returned 25 records. Ebook 164 (*Twenty Thousand Leagues under the Sea*), outside the prepared library, opened through RDF metadata and the listed mirror, returning one section with `Cache-Control: no-store`. Alice's edition was also checked. This verifies these live requests, not every Gutenberg edition or future provider availability.
- Service checks cover section-only responses, shared concurrent fetches, bounded memory, original notices, fixed provider URLs, metadata rights/format checks, mirror fallback, XML declarations, catalog paging, and rejection of write requests.
- Browser scenarios cover catalog paging and return-state restoration, saved independent reading, note/place persistence, notebook return links, absence of reading bodies in localStorage, unavailable editions, original-source fallback, known age restrictions, and one-step Primer instruction. Existing diagnostic, six-session Primer, vocabulary, curated project, scheduling, rubric, advancement, interest, and filter flows continue to pass.
- Automated accessibility checks pass for the tested flows. Desktop/mobile review covered all three desks, the Reader checkpoint, Primer writing/review, online catalog, and real book reading. Fixed a low-contrast decorative numeral and a cramped mobile section control; verified no horizontal overflow at the tested widths. Review artifacts are in `artifacts/`.
- The built output is about 2.7 MB, with no complete book files in `public/` or `dist/`. The retained source archive remains about 41 MB. No books were newly saved for runtime reading. No site was published and no repository created; preview remains local at `http://127.0.0.1:43127/`.

## Balanced library and project expansion — 2026-12-13

The user selected **even expansion across ages and genres** and **a balanced mix of literary arguments, creative adaptations, and comparisons** before materials were authored. Preserve the Verso & Voice identity and current two-destination navigation.

- **150 prepared Gutenberg works across 13 genres**, adding 36 selections from early shared reading through older-learner philosophy and political argument. Examples include *The Little Red Hen*, *Winnie-the-Pooh*, *My Father’s Dragon*, *The Children of Odin*, *The Story of My Life*, *Pygmalion*, *Dracula*, *Apology*, and *The Federalist Papers*. Public-domain status here refers to the checked US Gutenberg catalog. Introductory read-aloud literature is not labeled decodable Primer practice.
- **300 book-specific plans and 592 assigned reading milestones.** Every addition has a section/chapter unit and a four-session passage study. Selected scopes, editions, reading divisions, and suggested dates are explicit. Final creation and revision sessions are additional to the 592 reading milestones. Existing project snapshots, dates, choices, writing, and progress remain intact.
- **48 units offer three curated final choices**: 36 new units and 12 existing favorites. These are work-specific arguments, adaptations, and comparisons; early readers can explain orally or dictate. New options on an existing book apply to a new project, not a silent replacement of saved work.
- **104 vocabulary words**, adding 48 demanding, literary, rhetorical, and rare entries. Examples include *pellucid*, *ekphrasis*, *aposiopesis*, *concinnity*, *quidnunc*, and *floccinaucinihilipilification*. Seven editorial bands remain; the diagnostic can reach every band regardless of starting grade. Dictionary-linked meanings are paraphrased, contexts and distractors are original, and review dates are retained. These are not validated frequency levels or vocabulary-size estimates.
- New book text was fetched only in memory. Metadata, hashes, headings, and bounded research excerpts were retained; complete new book files were not saved. The reader continues to request sections online. The source registers distinguish editorial curation from empirical developmental review.

New content and provenance are in `src/balanced-books.json`, `src/balanced-studies.json`, `src/project-options.json`, `src/rare-vocabulary.ts`, and the corresponding `research/` registers. These counts supersede earlier snapshot counts in the project history.

Verification: production build, 49 logic/source/service/routing checks, and 25 browser scenarios passed across full and focused runs. Reviewed new-book and rare-word layouts retain the shared cool Literary Deco styling. Long-word wrapping and flexible preview-cover height were adjusted to preserve readable text. Sources, methods, and the existing bundle-size advisory are recorded in `RESEARCH.md`.

## Dashboard priorities and GitHub — 2026-12-13

The user requested XP and activities to continue at the top, with destination pages below, and explicitly authorized committing the project to GitHub. The dashboard now presents a prominent participation XP panel, the next learning activity, current projects and word practice, and saved reading before the navigation area. Diagnostics, Courses, and Library form the lower color strip; Projects, Notebook, and Preferences follow it. Redundant notebook and empty-library invitations were removed. The DOM order follows the visual order on phones and desktop. Existing XP calculations, learning progression, saved work, and route names are unchanged.

GitHub contribution is authorized for this project. Use the GitHub CLI, keep the README concise and feature-only, and retain local previews. With no existing Git repository or matching account repository, create a private `wildfellhall/verso-and-voice` repository. This does not authorize deploying a hosted website.

## Course redesign after instructional-depth feedback — December 13

The user rejected the surface-level courses and the assumption that a grown-up supplies Primer instruction. Before authoring they chose **short daily lessons with optional extensions**, **both multi-lesson units and ongoing-book workshops**, and **automatic targeted review with a challenge path still available**.

The default courses now comprise 40 Primer lessons, 48 Reader lessons in eight units, 48 Cultivator lessons in eight units, and 35 Vocabulary lessons in seven units. Primer combines audio-supported instruction, oral segmentation/manipulation, cumulative word reading, hidden-word dictation with letter tiles, reserved transfer spellings, connected reading, and original writing. The opening sounds are taught individually. Supported reading words are explicit. Directions, words, passage reading, feedback, and the learner’s writing have replay controls, with rate/voice choices and cancellation. No adult is a required operator.

Reader/Cultivator units build a substantial piece through investigation, competing interpretations, sentence/structure work, drafting, revision, and transfer. A linked book project supplies its real current reading and curated question in the workspace. Vocabulary units retain placement-selected words and scheduled retrieval, with access to all 104 entries for deliberate selection. New drafts, revisions, return tasks, and self-reviews persist and appear in the notebook.

The dashboard continues to lead with XP and resumable activities, now using the expanded program. Missed diagnostic strands, interests, saved work, spelling errors, review dates, and rubric responses influence recommended work. Model-supported spellings and reading are retained as supported evidence. Challenges remain available. XP remains participation only; interpretation and oral reading are not automatically graded.

Earlier stage checkpoints and saved introductory work remain accessible without becoming the main program. All existing library, project, word-review, and notebook records are preserved. The theme, two global destinations, local preview, and GitHub CLI preferences are unchanged. See [the redesign evidence and rules](research/course-redesign/README.md). This is original research-informed instruction with explicit scope, not a validated comprehensive K–12 curriculum.

Verification for this redesign: production build; 56 logic/content/service checks; all 28 browser scenarios; targeted rechecks after the last recommendation refinement. New workspace states passed automated accessibility and overflow review through 320 pixels. Real local Chrome speech entered playback with available English voices and no reported error. Existing learner data and the previous six-session/checkpoint workflows remain covered. Browser playback is not a pronunciation or learning-outcome evaluation; the prepared-data bundle-size advisory remains.

## Repository cleanup — December 13

The user requested removal of extraneous GitHub files. Removed full-book research downloads, cached catalog HTML, redundant copies of runtime data, retired content-generation scripts, the rejected-art manifest, and the now-unused archive-only Git attribute. Existing local research files remain untracked for reference. Compact source contexts with edition links, original hashes, boundary markers, and normalization notes replace full-book dependencies in tests. Current app code/data, tests, source provenance, font licenses, the wordmark builder, and the living brand/product record remain tracked. No student experience or saved-data format changes.

Cleanup verification: a separate snapshot containing only the 121 remaining tracked files passed the production build, all 56 automated logic/source/service checks, and all 28 browser scenarios. It contained no full-book archive, cached catalog HTML, or retired scripts. Runtime code and curriculum data were unchanged. The cleanup removes 225 files and adds two compact source-documentation files; earlier commits remain intact.


## Focused learning and wider vocabulary — December 13

The user requested more words and a course format that makes the current activity the main focus, reducing clutter and overstimulation. Before authoring, they specified **a heavier emphasis on literary adjectives**, alongside everyday vernacular, academia, philosophy, and rhetoric, with the eventual ambition of elementary-through-postgraduate coverage. They selected **source and response side by side on desktop, stacked on phones**.

The bank now contains 272 words, with 168 additions distributed across all seven editorial bands. The expansion contains 84 literary-description entries and 84 everyday, academic, philosophical, and rhetorical entries. New terms range from bright, damp, and puzzled through wistful, evocative, diaphanous, and lapidary to defeasible, haecceity, and supervenience. Dictionary and specialist sources were inspected before original contexts, sense paraphrases, examples, usage notes, and diagnostic contrasts were written. This gives a broader range, not comprehensive coverage or a validated postgraduate level.

Active lessons, checkpoints, projects, diagnostics, and individual word work use a compact header with one dashboard return and the existing custom wordmark. The full global navigation and footer remain on overview pages. Unit navigation, linked-project controls, audio settings, and project timelines are available in closed tools disclosures. Primer shows its current step with earlier steps available on demand. Workshop excerpts remain available through drafting, revision, and transfer. Required task instructions and replay controls remain prominent. The student’s writing, audio support evidence, first attempts, adaptive practice, and XP rules are preserved.

Workshop phase and word-practice phase now survive reload. Word work separates inference from meaning comparison and original usage. The dashboard resumes unfinished word work directly. Search and combined subject/collection filters cover the full word bank; collections initially show 24 cards with more available on request. Existing reviews, diagnostic histories, book-project snapshots, and notebook entries remain under the same storage key. No full books, local artifacts, or retired files are added to Git.


Verification: production build and 57 automated logic/content/service checks passed. The full 31-scenario browser suite passed, followed by seven focused checks after the final vocabulary-history refinement; these include one added scenario, for 32 distinct passing browser scenarios. Checks cover saved workshop phases, word inference/use/review, diagnostic back/forward navigation, dashboard resume, and source/response geometry. Automated accessibility and overflow checks cover desktop and phones through 320 pixels; local Chrome viewport screenshots were inspected. The existing prepared-content bundle warning remains (about 1.19 MB minified / 365 kB gzip). Tests used isolated storage. These are implementation checks, not a complete accessibility audit or curriculum validation.

A final seven-scenario course/focus recheck also passed after adding a visible shortcut to selected practice. Course outlines stay collapsed; recommended support remains discoverable.
