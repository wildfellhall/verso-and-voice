# Literary source evidence

The repository keeps bounded source evidence instead of complete downloaded books or catalog-page snapshots.

- `source-contexts.json`: 100 original catalog editions. Each entry contains a passage with surrounding text, its canonical Gutenberg edition link and location, original-file SHA-256 and byte count, recorded source boundary notices, and explicit normalization rules. Earlier quoted wording is retained when the current book preview superseded it. Contexts were extracted from the previously inspected source files, not generated from app quotations.
- `ideas-source-inspection.json`: metadata, hashes, and inspected passages for the 14 philosophy/politics/Gothic additions.
- `balanced-source-inspection.json`: metadata, hashes, headings, and bounded excerpts for the 36 later additions.
- `landing-udolpho-register.json`: exact source and neighboring context for the landing demonstration.
- The three `*verification.json` records retain earlier edition/rights checks. They record what was inspected, not a current availability guarantee.

Tests compare application quotations against these independent contexts. Browser UI tests use small deterministic section fixtures, and service tests verify segmentation and original-notice delivery with synthetic inputs. No test needs a full book or a network download. A checksum identifies the original inspected file; keeping that checksum alone does not revalidate the entire text. Recheck the canonical source when changing a quotation or assigning new reading.

The app continues to load books on demand from Gutenberg through the existing server. Original download files remain outside Git for local reference. Old repository versions retain the historical archive; this cleanup does not rewrite Git history.
