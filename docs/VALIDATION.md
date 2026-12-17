# Prototype validation · v0.3

## What changed after reviewing the first demo

| Observation | Revision | Remaining question |
| --- | --- | --- |
| The first answer had already been entered | The visitor answers as Anu before seeing the revision | Can a new visitor explain who is allowed to answer? |
| The key phrase in Ayu’s original was inaccessible to English readers | Guided examples show original text and a sample translation | Do local speakers agree with the gloss and tone? |
| A topic match could hide other topics | A proposal can appear in several groups | Which themes does the dictionary miss? |
| A report could omit an unlinked proposal silently | The coverage check lists unlinked proposals with a path to a new draft | Is each linked proposal actually represented accurately? |
| Changed wording could be hard to follow | The guided revision shows the replaced wording and a previous count | Do people understand the need to respond again? |

## Evidence available

24 automated Node tests exercise the rules, simulated user interactions, local text comparison, source coverage, API permissions, SQLite persistence and a mocked model service. View tests call the JavaScript handlers with a small substitute document. They cannot verify visual layout or actual browser behavior. No deployment, interviews, comprehension scores or accuracy improvements are claimed.

## Limitations before a public pilot

- The guided summaries, translations and other participants’ replies are scripted. The live comparison uses phrase lists. A match can be misleading and an omitted cue can go undetected. Only explicit responses count.
- The language switch changes interface text and examples. It does not translate arbitrary contributions. Review Indonesian wording with local speakers. Manglish is Latin-script Malayalam and has varied spellings. Balinese is a beta translation. All localisations need native-speaker verification, particularly for approval, withdrawal and conditional wording.
- The editable demo allows role switching. It is unsuitable for real consent. The private server checks access keys, without verifying the identity behind a wiki revision.
- The screen named Report describes linked contributors. It cannot represent all residents. Conditions and requests for separate treatment require human follow-up.
- Visual and accessibility checks, real model inference and live MediaWiki staging tests are pending. See PILOT.md for safeguards.

## Suggested first user test

Without explaining the interface, ask a volunteer to try one case and tell you what changed, whose agreement is confirmed, and what happens to the earlier reviews. Ask them to withdraw and then find a proposal that is missing from a report after adding one. Record confusion, completion and time with consent. Ask separately whether the translation preserved the speaker’s intended condition. Do not use real consultations or sensitive information in the demo.
