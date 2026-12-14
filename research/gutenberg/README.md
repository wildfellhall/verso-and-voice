# Literary source evidence

The repository keeps bounded source evidence instead of complete downloaded books or catalog-page snapshots.

- `source-contexts.json`: 100 original catalog editions. Each entry contains a passage with surrounding text, its canonical Gutenberg edition link and location, original-file SHA-256 and byte count, recorded source boundary notices, and explicit normalization rules. Earlier quoted wording is retained when the current book preview superseded it. Contexts were extracted from the previously inspected source files, not generated from app quotations.
- `ideas-source-inspection.json`: metadata, hashes, and inspected passages for the 14 philosophy/politics/Gothic additions.
- `balanced-source-inspection.json`: metadata, hashes, headings, and bounded excerpts for the 36 later additions.
- `landing-udolpho-register.json`: exact source and neighboring context for the landing demonstration.
- The three `*verification.json` records retain earlier edition/rights checks. They record what was inspected, not a current availability guarantee.

Tests compare application quotations against these independent contexts. Browser UI tests use small deterministic section fixtures, and service tests verify segmentation and original-notice delivery with synthetic inputs. No test needs a full book or a network download. A checksum identifies the original inspected file; keeping that checksum alone does not revalidate the entire text. Recheck the canonical source when changing a quotation or assigning new reading.

The app continues to load books on demand from Gutenberg through the existing server. Original download files remain outside Git for local reference. Old repository versions retain the historical archive; this cleanup does not rewrite Git history.

## Project directions, December 14, 2026

Thirty-six original project directions in `src/project-options.json` now name a role or artifact and an intended audience. Preparation notes in the corresponding `book-studies.json` reading stages connect evidence gathering to the chosen final piece. All reading scopes, source quotations, and saved plan snapshots remain unchanged. The other 138 works retain their existing editorial plans; the simpler direction-first planner serves all 150.

Before authoring, the learner-experience choices were confirmed and the following Gutenberg editions and selected scenes were rechecked. The preparation notes follow the existing chapter divisions; an isolated scene check is not a new validation of every chapter or age recommendation.

| Edition | Scenes and interpretive limits used in the new directions |
| --- | --- |
| [Peter Rabbit, 14838](https://www.gutenberg.org/ebooks/14838) | The warning, net, sparrows, escape, and return; a sparrow retelling must distinguish observed events from invented access to Peter’s thoughts. |
| [The Aesop for Children, 19994](https://www.gutenberg.org/ebooks/19994) | The Crow and the Pitcher, The Hare and the Tortoise, and The Lion and the Mouse; advice must be tested against different causes and outcomes. |
| [Alice, 11](https://www.gutenberg.org/ebooks/11) | Named chapter divisions, tea-party rules, and the trial’s order of sentence and verdict; character logic and the novel’s satire are distinguished. |
| [The Secret Garden, 113](https://www.gutenberg.org/ebooks/113) | Access to the garden, Mary and Colin, and the Magic chapter; literary symbolism and historical beliefs about recovery are not medical evidence. |
| [Anne of Green Gables, 45](https://www.gutenberg.org/ebooks/45) | Barry’s pond and Anne’s naming, misunderstandings, and changing relationships; competing accounts retain their evidence available at the time. |
| [Gulliver, 829](https://www.gutenberg.org/ebooks/829) | Rope-dancing appointments, the four-voyage structure, political comparison across scale, and the return; narrator and author are not treated as interchangeable. |
| [Udolpho, 3268](https://www.gutenberg.org/ebooks/3268) | Four-volume structure, Emily’s uncertain observations, restricted access, and the later explanation of the veiled figure; eventual explanation does not erase material threats. |
| [Frankenstein, 84](https://www.gutenberg.org/ebooks/84) | Nested narrators and the letters offered as corroboration; reports, firsthand observation, and gaps remain distinguishable. |
| [Pride and Prejudice, 1342](https://www.gutenberg.org/ebooks/1342) | Darcy’s letter and Elizabeth’s reconsideration in Chapter 36, contrasted with later conduct; a letter’s claims are not all independently established by its existence. |
| [The Souls of Black Folk, 408](https://www.gutenberg.org/ebooks/408) | Selected Chapters I, III, IV, VI, XIII, XIV, the two Johns, and discussion of song; Du Bois’s report of a position is distinct from an independently sourced statement by Washington. |
| [The Republic, 1497](https://www.gutenberg.org/ebooks/1497) | Selected Books I, II, IV, VII, VIII–IX in Jowett’s translation; the actual Book VII cave passage was distinguished from the translator’s preceding analysis. |
| [Hamlet, 1524](https://www.gutenberg.org/ebooks/1524) | The play within the play and Claudius’s departure, competing observers, and Horatio’s account; staging choices must not manufacture certainty. |

The directions are original teaching material, not quotations, validated assessments, or requirements to publish student work. An intended audience can be imagined; writing, scripts, captions, and diagrams described in words are sufficient. Any invented speech or staging must be labeled. Source-based alternatives and revision remain central. The [IES secondary-writing guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/22) informs reading/writing integration and model–practice–reflect work; it does not validate these individual projects or their use at every age. [W3C cognitive-accessibility guidance](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o5p03-manageable-quantity/) informs limited primary choices and disclosure of secondary controls, not a claim that a three-item queue improves learning outcomes.
