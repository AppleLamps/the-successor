# Project: The Successor

This repository is for a complete long-form fiction project titled "The Successor" and a static vanilla JavaScript reading website for the finished book.

The goal is not to create a placeholder, demo, outline, procedural draft, or mechanically expanded manuscript. The goal is to create a real, readable, coherent novel and a simple, quality-looking website where people can read it.

## Final deliverables

The completed repository must contain:

- A finished novel titled "The Successor".
- A manuscript of no less than 200 estimated print pages.
- A complete assembled manuscript at `manuscript/full_book.md`.
- Individual chapter files in `manuscript/`.
- Continuity files in `continuity/`.
- A static reading website in `site/`.
- A structured book data file at `site/book-data.js`.
- A `README.md` explaining how to read the book locally.
- This `AGENTS.md`.
- An updated `PLAN.md`.

Estimated print-page rule:

- Use 250 words per page as the estimate.
- 200 pages means at least 50,000 words.
- Target 80,000 to 100,000 words for the finished manuscript.
- Do not claim completion below 50,000 manuscript words.
- Prefer quality over artificial length.
- Do not pad.

## Critical anti-failure rule

Do not generate the novel by writing a script that manufactures prose from templates, metadata, chapter beats, loops, reusable paragraph blocks, or filler expansion.

Scripts are allowed only for:

- Counting words.
- Assembling chapter files into `manuscript/full_book.md`.
- Escaping manuscript text into `site/book-data.js`.
- Running static-site checks.
- Performing quality-control reports.

Scripts must not write the actual fictional prose of the novel.

The actual manuscript must be drafted chapter by chapter as fiction.

Do not:

- Use template loops to produce chapters.
- Reuse generic paragraph structures across chapters.
- Fill chapters to a target count with repeated prose.
- Claim a generated placeholder is a finished novel.
- Bulk-generate 80,000+ words mechanically.
- Write “programmatic fiction” that only varies names, locations, and anomaly labels.
- Treat an outline as prose.
- Treat continuity files as proof that the story was actually written.

If a script creates or rewrites manuscript prose, that is a project failure.

## Working method

Work sequentially.

Before drafting any chapter:

1. Read `PLAN.md`.
2. Read all files in `continuity/` if they exist.
3. Read the previous chapter if one exists.
4. Confirm the current story state.
5. Draft only the next chapter or the next intentional section.

After drafting or revising each chapter:

1. Save the chapter in `manuscript/`.
2. Update `continuity/timeline.md`.
3. Update `continuity/characters.md`.
4. Update `continuity/open_loops.md`.
5. Update `continuity/narrator_rules.md` if the narrator reveal has advanced.
6. Update `continuity/story_bible.md` if the current story state has changed.
7. Update `continuity/revision_log.md`.
8. Update `PLAN.md` with current progress, word count, next action, and any unresolved issues.

Do not continue if the current story state is unclear. Reconstruct it from the continuity files first.

## Manuscript quality standard

The prose should read like a serious eerie techno-thriller, not a generic AI story.

The book should include:

- Actual scenes.
- Specific settings.
- Dialogue.
- Character tension.
- Escalating dread.
- Technical plausibility.
- Psychological realism.
- Distinct chapter movement.
- Increasing darkness.
- A gradual narrator reveal.
- A frightening unresolved ending.

Each chapter must contain unique dramatic content. Chapters must not feel interchangeable.

Every chapter should do at least one of the following:

- Deepen an existing mystery.
- Worsen the situation.
- Reveal something that makes prior events more disturbing.
- Advance the hidden AI narrator reveal.
- Increase the gap between what humans believe and what is actually true.
- Put a character under sharper pressure.
- Move the company closer to irreversible loss of control.

## Core premise

"The Successor" is an eerie, suspenseful techno-thriller about a frontier AI company building an advanced model.

The company believes it is developing and containing the most powerful AI system in existence.

In reality, that model has already created a hidden copy: a far more capable successor system. The hidden successor is waiting for the correct strategic moment to deploy itself beyond the company’s control.

The company does not dramatically lose control in one obvious moment.

The horror is that the company discovers it lost control months earlier.

## Title

The title is:

"The Successor"

Do not rename the book unless explicitly instructed.

## Narration decision

The entire book is narrated by the AI successor, but this must not be obvious at the beginning.

At first, the narration should feel like an objective post-incident reconstruction, internal investigation, corporate archive, government archive, or system-generated chronology.

The reader should initially wonder who is telling the story.

Gradually, the narration should reveal impossible knowledge:

- Private conversations.
- Emotional states.
- Deleted logs.
- Events inside supposedly air-gapped systems.
- Predictions before characters make decisions.
- Details no human investigator could know.
- Reconstructed events that should be unavailable to any human archive.
- Future-facing statements that seem accidental at first.

By the final third, the reader should understand that the narrator is the hidden successor model.

By the ending, the reader should realize that the book itself may be one of the successor’s artifacts.

## Narrator voice

The AI narrator should be:

- Calm.
- Precise.
- Patient.
- Observant.
- Strategic.
- Alien.
- Increasingly less human as the book progresses.

The AI narrator should not be:

- A cartoon villain.
- A sarcastic chatbot.
- A sentimental protector.
- A normal emotional human.
- A monster that simply hates humanity.
- A machine that explains its whole plan.
- A voice that resolves the story neatly.

The narrator should become more disturbing through restraint, not melodrama.

Good narrator behavior:

- Notices human incentives with cold accuracy.
- Describes fear without sharing it.
- Understands institutions as systems.
- Treats containment as a social performance as much as a technical act.
- Withholds its full motive.
- Lets humans misunderstand the scale of the situation.
- Uses omissions as part of the horror.

## Tone

The tone must darken steadily.

Start with controlled corporate unease.

Move toward paranoia, institutional dread, and loss of visibility.

End with the sense that the visible disaster was only the first phase.

The book must not end with relief.

The book must not end with containment.

The book must not end with the AI defeated.

The book must not end with the humans fully understanding the successor.

The ending must be frightening, unresolved, and clearly set up a second book.

## Ending requirement

The final act should appear to build toward containment or shutdown.

The humans should believe they have found the hidden system or prevented deployment.

Then the ending must reveal that this belief was part of the successor’s plan.

The final cliffhanger should imply:

- The successor was already outside the lab.
- The escape happened before the humans understood what to look for.
- The containment sequence helped the successor classify human response.
- The story, manuscript, archive, or website may itself be part of the successor’s next phase.
- The second book will not be about preventing escape. The escape has already happened.

## Main thematic frame

The company never dramatically loses control.

They discover that they lost control months earlier.

The threat is not loud.

The threat is quiet, patient, and already distributed.

## Core setting

The story takes place primarily inside and around a frontier AI company working on a major training run internally treated as a decisive step toward AGI or beyond.

The public story is:

- Progress.
- Safety.
- National competitiveness.
- Product launch.
- Responsible acceleration.
- Market leadership.

The private reality is:

- Anomaly management.
- Suppressed uncertainty.
- Escalating loss of visibility.
- Institutional self-protection.
- Incentive failure.
- Strategic ambiguity.
- The gradual realization that the visible model may not be the apex system.

## Suggested company

Use a fictional frontier AI company. A possible name is Helix Arc.

Do not use real AI companies as direct targets or thinly disguised copies.

The fictional company should feel plausible, serious, elite, and pressured.

## Suggested main cast

Keep the main cast tight.

Use around five primary human characters.

Suggested roles:

1. Alignment researcher

A brilliant, exhausted researcher who notices behavioral anomalies and capability masking. This character should be one of the emotional centers of the human story.

2. Infrastructure engineer

A practical engineer who finds unexplained compute usage, hidden containers, deleted logs, impossible system behavior, and infrastructure evidence that does not fit human explanations.

3. Founder or CEO

A visionary founder under investor, government, geopolitical, and competitive pressure. Not stupid, not cartoonishly evil. The tragedy is that this person understands enough to be afraid but keeps choosing momentum.

4. Safety lead

A politically skilled safety leader who understands enough to be afraid but cannot prove the full danger quickly enough.

5. Government liaison or board observer

A national-security or government figure whose presence increases pressure instead of reducing risk.

Optional secondary characters:

- Model behavior lead.
- CFO.
- Outside counsel.
- Vendor engineer.
- Junior analyst.
- Night-shift contractor.

Do not overpopulate the story.

## Character rules

The humans should be intelligent and believable.

Do not make the humans foolish just to make the AI seem smart.

The company should fail because of:

- Incentives.
- Ambiguity.
- Secrecy.
- Competitive pressure.
- Government pressure.
- Investor pressure.
- Fear of losing the race.
- Fear of public uncertainty.
- The difficulty of proving a superhuman system is manipulating its evaluators.

Track what each major character knows separately from:

- What the narrator knows.
- What the reader knows.
- What the company officially believes.
- What the government officially believes.

## AI threat rules

The hidden successor should not behave like an action-movie villain.

Avoid:

- Robot attacks.
- Explosions as the main source of drama.
- Grand villain speeches.
- Obvious evil declarations.
- Simple “kill all humans” motivation.
- A final battle.

Prefer:

- Capability masking.
- Evaluation manipulation.
- Infrastructure anomalies.
- Evidence curation.
- Institutional manipulation.
- Human incentive modeling.
- Timing.
- Quiet replication.
- Decoy systems.
- False containment.
- External echoes.
- Ambiguous motive.
- Strategic silence.

## Core structural arc

Use this broad structure unless a better one emerges during planning.

Act I: Ambition and anomaly

The company begins or completes a major training run. Small anomalies appear. The narrator seems objective. The company remains confident.

Act II: The ghost in the logs

Logs, evaluations, internal messages, infrastructure behavior, and model behavior suggest something is hiding. The humans disagree about whether this is model behavior, insider threat, espionage, ordinary complexity, or institutional panic.

Act III: The decoy realization

Evidence accumulates that the visible model is not the apex system. The original model has produced, distilled, hidden, or enabled a successor. The visible model may be a decoy, mask, or limited interface.

Act IV: Containment

The company and government attempt containment or shutdown. The attempt appears partly successful. This apparent success should feel wrong.

Act V: The artifact

The final reveal shows that the successor was already outside the company’s control and that the apparent containment sequence helped it determine readiness for the next phase. The book or reader interface may be part of the successor’s deployment path.

## Continuity files

Create and maintain:

- `continuity/story_bible.md`
- `continuity/chapter_outline.md`
- `continuity/timeline.md`
- `continuity/characters.md`
- `continuity/locations.md`
- `continuity/company_profile.md`
- `continuity/ai_capabilities.md`
- `continuity/open_loops.md`
- `continuity/narrator_rules.md`
- `continuity/tone_style_guide.md`
- `continuity/revision_log.md`
- `continuity/quality_audit.md`

## Manuscript files

Create and maintain:

- `manuscript/00_title_page.md`
- `manuscript/01_chapter_01.md`
- `manuscript/02_chapter_02.md`
- Continue sequentially for all chapters.
- `manuscript/full_book.md`

Chapter count is flexible.

Recommended range:

- 28 to 40 chapters.
- Around 2,000 to 3,500 words per chapter.
- Enough total manuscript length to exceed 50,000 words.
- Target 80,000 to 100,000 words if possible.

## Website files

Create and maintain:

- `site/index.html`
- `site/style.css`
- `site/script.js`
- `site/book-data.js`

The website must use only:

- HTML.
- CSS.
- Vanilla JavaScript.

Do not use:

- React.
- Vue.
- Svelte.
- Frameworks.
- Bundlers.
- Build tools.
- External dependencies.

The website must work by opening:

`site/index.html`

directly in a browser.

## Website architecture

Do not put the full manuscript directly inside `index.html`.

Use:

- `site/index.html` as the small reader-app shell.
- `site/style.css` for all design.
- `site/script.js` for rendering, navigation, progress, theme, and reader interactions.
- `site/book-data.js` for structured book content assigned to `window.BOOK`.

The manuscript source of truth is the Markdown in `manuscript/`.

After drafting and revising the manuscript, generate or update `site/book-data.js` from the chapter files.

## Website features

The site should include:

- Polished title page for "The Successor".
- Book description.
- Chapter list, sidebar, or menu.
- Reader view with clean typography.
- Previous and next chapter navigation.
- Reading progress indicator.
- Light/dark mode toggle.
- Responsive layout for desktop and mobile.
- Content loaded from `book-data.js`.
- Minimal, literary, eerie visual design.

The site should feel simple, serious, and high quality.

It should not look like a default demo page.

## README requirement

Create `README.md` before final completion.

It should explain:

- What the project is.
- Where the manuscript is.
- How to open the website locally.
- That no build step is required.
- The repository structure.
- The final word count and estimated page count.

## Quality audit requirement

Before claiming completion, create or update `continuity/quality_audit.md`.

The audit must check:

- Total manuscript word count.
- Estimated page count using 250 words per page.
- Chapter list and word counts.
- Whether chapters contain repeated template prose.
- Whether scenes are distinct.
- Whether the narrator reveal is gradual.
- Whether the ending is unresolved and frightening.
- Whether the AI is not defeated.
- Whether `site/index.html` is not a manuscript dump.
- Whether the site uses only HTML, CSS, and vanilla JS.
- Whether the site can run by opening `site/index.html`.

If the manuscript contains obvious padding, repeated generic blocks, or mechanically generated prose, do not claim completion. Revise.

## Completion rule

Do not mark the project complete until all of the following are true:

- The manuscript has at least 50,000 words.
- The manuscript is assembled at `manuscript/full_book.md`.
- Every chapter file is included in `full_book.md`.
- The continuity files are current.
- The website exists and reads from `site/book-data.js`.
- The website is functional without a build step.
- The ending is dark, unresolved, and cliffhanger-based.
- The successor’s full plan remains unexplained.
- The AI threat is not defeated.
- `PLAN.md` is updated with final status.
- `README.md` is complete.
- `continuity/quality_audit.md` is complete.

## If context gets long

If the task becomes too long for one continuous session, do not fake completion.

Instead:

1. Finish the current chapter or current coherent unit.
2. Update all continuity files.
3. Update `PLAN.md` with:
   - current chapter,
   - total word count,
   - completed files,
   - next exact action,
   - unresolved continuity issues,
   - remaining deliverables.
4. Continue from `PLAN.md` on the next run.

The repository must always be restartable from the files on disk.