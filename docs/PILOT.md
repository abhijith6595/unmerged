# Verification and pilot plan

## Manual acceptance checks

- On desktop and a 360 px phone, open index.html. Exercise the guided cases first, then select Open workspace. Verify all three tabs, horizontal statement cards on mobile, dialog scrolling, focus visibility, keyboard selection and Indonesian labels.
- Follow the README walkthrough. Check the original five responses sum to five after each change, including withdrawal on an older version. Confirm a separate response does not increase opposition.
- Export JSON and verify each statement includes the version, exact wording, proposal IDs, distinct author count and five counts. A report is a snapshot. Already downloaded copies cannot reflect later withdrawals.
- Use two shared-room accounts. Submit two proposals from the same account and link both. Verify only one review is counted. Revise while a second window still displays the old version. Saving the stale review must fail. Refresh and try again.
- With a local model installed, submit opposed examples and multilingual conditions. Check the draft for omitted conditions. Turn the model off and confirm a manual draft remains possible. Test the bridge separately using mediawiki/README.md.

## Boundaries

Each statement has its own denominator of linked authors. One person may appear on multiple statements. Never sum those counts as unique residents or describe them as a representative poll. Facilitators choose which proposals to link. Compare the full proposals list against the report to identify omitted or misgrouped views. Separate treatment leaves the original text visible and counts the request separately. Respondents can change their own current review or withdraw an older one. Withdrawals remove that response from the stored version. Previous edits within one version are not retained.

All room members can read names, proposals, source links and review notes, including historical versions. Reports omit names and notes but wording, small counts and source IDs may still identify people. Local browser storage and the database are unencrypted. The database stores a single room as JSON and rewrites it on each update. This is designed for small tests. There is no automated participant deletion, key recovery, moderation or independent identity verification.

## Before any real consultation

Obtain host agreement. Co-design wording with contributors and language reviewers. Test accessibility and translations. Define consent, age safeguards, confidential objections, retention, deletion, abuse reporting, who can see drafts and who can publish results. Add verified account linking, access expiry, HTTPS, rate limiting, secure backups and an independent security review. Use separate test and deployment data. Do not collect sensitive information or real youth submissions in this prototype.

## A proposed evaluation

Start with paired fictional cases in two community-selected languages. Ask authors independently which exact statements they endorse before showing the summary. Compare a summary-only baseline against the reviewed report using the same author-statement pairs and independently checked labels.

Track false endorsements, missed endorsements, unresolved responses, completion by language, time to review and successful withdrawal. Count conditional support separately. Report results for all eligible pairs and for completed responses, with denominators. A reduction in false endorsements accompanied by lower participation is inconclusive. Any target, including a 30% relative reduction, is a hypothesis until measured. If the baseline is zero, report absolute counts instead.
