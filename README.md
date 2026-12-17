# Unmerged

[Try the multilingual demo](https://abhijith6595.github.io/unmerged/)

**Who gets to say that a community agrees?**

“8 manikku oru bus koodi venam.” In Manglish, that asks for one more bus at 8. A summary that moves the 6 pm bus to 8 would take away the ride someone already depends on.

That small difference is the starting point for Unmerged. A summary can help people find common ground. The people whose words it represents should decide whether they agree with it.

Unmerged lets contributors check an exact statement against their own proposals, explain a condition, disagree, request separate treatment or withdraw. A facilitator can revise the statement. Every revised version starts with zero endorsements.

**Stage** · Working prototype with fictional data. Independent project by Abhijith K. No institutional deployment, affiliation or measured impact is claimed.

## Choose a language

The top menu offers English, Malayalam, Manglish, Hindi, Bahasa Indonesia and Basa Bali (beta). The proposal form accepts all six. Manglish uses Latin letters for Malayalam. Balinese wording is provisional and needs native-speaker review.

Open **One bus route, six languages**. Six fictional contributors discuss the same schedule. Change the language to see sample translations alongside originals. Switch participants to review the exact English statement. The practice room is separate from the market workspace and clears on reload. Translations do not carry voting rights or change the recorded wording. Newly submitted text stays in its original language. A few technical prompts, error messages and supplementary labels still use English or Indonesian.

## Try the demo in 90 seconds

Open **index.html** from the extracted folder in a modern browser. Keep the web folder alongside it. No build, account, API key or internet connection is needed.

1. In **Last bus**, read Anu’s original message and the proposed change. Choose a response. See exactly how the four-person report counts it.
2. Choose **See a revised draft**. The new wording keeps the earlier bus. All four reviews reopen. Decide again, compare the versions and withdraw either response independently.
3. Try **Market bags** for a financial condition or **Voice notes** for the difference between passing on a suggestion and publishing a recording. These are fictional situations. No audio is collected.
4. Select **Try your own wording**. Change a phrase in either box. A small dictionary flags possible conditions, restrictions, additions and alternatives. This check cannot verify meaning. Your practice answers are held only in the current page.

## Explore the editable workspace

**Open workspace** takes you to a separate fictional consultation with eight participants. Practice answers do not carry over.

1. Start as Ayu. The immediate ban has one confirmation, one condition and three people who have yet to review the wording. Read the source proposals below the chart. Even an apparent objection in a source is distinct from an explicit response.
2. Choose **Revise → Try Ayu’s condition → Send for review**. All five authors now appear as unreviewed. Open **History** to compare versions.
3. Switch to Ben in the top menu. Select **I disagree**, explain why and save. Withdraw the response to see the count change.
4. Open **Proposals** to explore related English and Indonesian contributions. Switch back to Ayu to draft another statement from a group.
5. Open **Report** to inspect sources, print a summary or download JSON. **Reset demo** clears local changes.

The language switch translates interface labels. It preserves the submitted words. Local keyword rules can place one submission under multiple themes. Proposals and Report flag any submissions missing from all current statements. The dictionary includes a few Manglish expressions. Keyword rules cannot interpret stance, translate text or reliably classify new subjects. The sample statements were written in advance.

## Put the demo on GitHub

Upload the **contents** of this folder so index.html and README.md are at the repository root. Include web, tests, docs, mediawiki and the hidden Git files. Keep all SQLite files and keys out of Git.

For a static demo, configure GitHub Pages to publish from the root of the branch containing index.html. Use the URL shown by Pages. Anyone with access to that site gets a separate fictional demo. Changes stay in that browser when local storage is available. Use a single tab to avoid overwriting changes. Static hosting cannot run the private server or AI.

## Run a shared test room

Use Node.js 24 with built-in SQLite. No npm dependencies. Run these commands from the project root.

~~~sh
node --test
node server.js invite Facilitator admin
node server.js invite Contributor
node server.js
~~~

Each invite prints a unique access key once. Store the two keys separately and keep them private. Open http://127.0.0.1:8080 in two windows, using one key in each. The room starts empty. Have Contributor add a proposal. In the facilitator window, refresh, open Proposals and draft a statement. Refresh as Contributor and review it.

- The server identifies the author using the key. A facilitator can link proposals and edit statements but can only respond for their own linked submissions.
- Refresh retrieves other participants’ work. Reloading the page requires signing in again. Exit clears the in-memory key.
- To revoke a key, run `node server.js revoke Contributor`. Revocation blocks future requests. It leaves contributions intact.
- PORT defaults to 8080. DB_PATH defaults to room.sqlite in this directory. Use the same DB_PATH for every invite, revoke and server command. Choose a new file for a fresh room.
- The server binds to loopback. Use fictional data for development. Read [pilot safeguards](docs/PILOT.md) before considering any deployment.

## Optional local AI drafting

With a trusted local Ollama service already running on 127.0.0.1 port 11434, set OLLAMA_MODEL to the name of a locally installed multilingual model before starting the server. Example if qwen2.5:7b is installed:

~~~sh
OLLAMA_MODEL=qwen2.5:7b node server.js
~~~

Windows PowerShell:

~~~powershell
$env:OLLAMA_MODEL = "qwen2.5:7b"
node server.js
~~~

A facilitator can select 1–20 proposals and choose **Draft with local AI**. The server sends only the selected texts and prompt to the configured local model. Use a local-only model and verify its data handling. The output replaces the draft field. Check every condition and source before sending for review. A model has no review privileges. Manual drafting works without a model.

## Architecture and verification

| Component | Responsibility |
| --- | --- |
| web/core.js | Shared validation, topic rules, sample consultation, revisions and counting |
| web/languages.js | Interface translations, reading aids and multilingual practice room |
| web/stories.js and web/guide.js | Scripted role play, translated examples, live counts and phrase comparison |
| web/app.js and web/style.css | Multilingual browser interface and aggregate export |
| server.js | Optional authenticated room, transactional SQLite storage and local model adapter |
| [UnmergedBridge](mediawiki/README.md) | MediaWiki extension that links a specific revision to a new proposal |
| tests | Rule, API, data persistence, rendered markup and mocked model tests |

Run `node --test`. The test suite uses a lightweight document stub for markup checks. It does not exercise a browser engine, installed model or live wiki. [Manual checks and pilot design](docs/PILOT.md) cover those boundaries.

## Contributing

Use fictional cases for issues and pull requests. For a new language, include native-speaker feedback, local examples, counterexamples and tests for ambiguous wording. Keep explicit author review independent of model output. Run the tests before submitting a change.

[MIT license](LICENSE)

## What has been checked

[Validation notes](docs/VALIDATION.md) describe tests and open risks. Run the following with Node.js 24 to make a standalone demo outside the repository.

~~~sh
node build-demo.js
~~~

Open the resulting Unmerged-Multilingual.html directly. It includes the guided cases and the editable fictional workspace. The shared room requires the repository and Node server.
