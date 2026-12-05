# MindForge — Revised Product Architecture & Implementation Plan

**Document status:** Planning recommendation; not a scientific validation report or implementation specification signed off by specialists. **No code, dependencies, database, credentials, hosting, or production data have been changed.**

## 1. Repository and constraints inspected

The checkout on `arena/2b019c77-mindforge` contains `README.md` only; the repository has no application source, package manifest, framework, tests, CI, schema, deployment configuration, or documented provider integration. The README says only `# MindForge`. There is therefore no existing stack to preserve, and no evidence that connected services are configured for this product. This plan does not inspect or change external projects or data.

### Recommendation
Build a **responsive, mobile-first web application** as a modular monolith: a web client, a small server/API boundary, and a relational store if persistence is approved. Prefer a TypeScript ecosystem and PostgreSQL for maintainability, but make framework, database, auth, hosting, and third-party services explicit approval decisions. Begin with one app and one database, not microservices, Kubernetes, event streaming, native apps, or an elaborate analytics stack. Use static content delivery for non-sensitive assets where viable. Keep scoring/progression APIs simple and server-validated; training interactions may render locally for responsiveness.

“Free-first” means no user charges, ads, subscriptions, paid upsells, or monetization of user/child data. It does **not** mean unlimited hosting, zero operating cost, or dependable free production capacity. Free tiers change, have quotas/sleep/egress/backup/support limits, and can impose vendor terms or data-region constraints. Do not promise free-tier suitability before checking current terms, child-data terms, residency, backup/export, uptime, quotas, and a migration path. Connected Figma, Google, Supabase, and Vercel availability is not evidence of configured integration or approval to send data there. Do not put sensitive cognitive records into general-purpose docs/sheets/design tools.

## 2. Product boundaries and reporting claims

- **Brain Training:** repeated task practice with explanations, feedback, and personal task history. Improvement means performance on that task under stated conditions; it does not establish improved general intelligence or transfer to school/work/life.
- **IQ Practice:** format familiarization and sample reasoning exercises, kept in a separate content bank. No conversion to IQ, percentile, diagnosis, or “test result.”
- **Cognitive Performance Profile (MVP):** descriptive task-level accuracy, completion/omission, response-time summaries only where meaningful and comparable, conditions, and personal progress. Show small-sample uncertainty and explain practice effects, device/motor/language factors, and limits. No single composite intelligence score, “brain age,” norms, rank, or diagnostic inference.
- **Standardized assessment:** not an MVP feature. Official IQ scores, percentiles, normative interpretations, diagnosis, and claims about standardized measurement remain disabled unless an instrument is authorized, intended use and administration are appropriate, and independent psychometric, legal, privacy, ethics, accessibility, and fairness approvals are documented. A game does not become an IQ test by being timed or scored.

## 3. Target audiences, rollout, and experience

**MVP audience:** self-directed users aged **13–17 and 18–59**, initially in explicitly selected jurisdiction(s) and language(s). Keep the product open in principle to everyone; this sequencing is a risk-managed rollout, not permanent exclusion. Do not infer age from behavior. Determine whether the initial minor experience can legally launch only after jurisdiction-specific counsel defines age gate, guardian consent/verification, assent, data rights, and safeguarding. If those controls are not ready, launch the first pilot to adults only and hold 13–17 behind a feature gate; this is a safety gate, not a change to the intended priority.

- **13–17:** youth-readable consent/assent; guardian involvement as local law requires; default private progress; no public profiles, messaging, leaderboards, behavioral ads, or unnecessary open text. Explain data use to both youth and guardian and define which can see what before collection.
- **18–59:** independent account or anonymous use, configurable goals and accessible presentation; non-clinical, non-shaming language.
- **5–12 (later expansion, not excluded):** specialist developmental and child-privacy/legal review; age-appropriate guardian-led onboarding/consent and assent; co-designed instructions, short sessions, no social/public features; child-specific threat/privacy review and validation before release.
- **60+ (later expansion, not excluded):** co-design with older adults; accessibility/motor/sensory review; adjustable text, contrast, audio, and pace; avoid ageist assumptions. Assessment comparisons, if ever contemplated, need suitable evidence and norms, not an age-themed UI.

Proposed bands 5–7, 8–12, 13–17, 18–59, 60+ are planning cohorts only—not established developmental boundaries or norm groups. Collect no exact birth date unless counsel establishes necessity. Age accommodations and accessibility settings may alter comparability; disclose that rather than treating different conditions as equivalent.

## 4. MVP scope and progression

### MVP features
1. Responsive accessible web shell, onboarding, clear activity labels and privacy notice.
2. Anonymous session use with local-only progress by default; optional account creation for cross-device persistence, after jurisdiction/privacy approval.
3. 16 polished training games (two per domain, list below); each includes instructions, accessible tutorial, practice round, versioned task scoring, immediate feedback, and saved personal progress (local or account-backed as selected).
4. Separate small IQ-practice library and explanatory feedback; no relation or score conversion to assessment.
5. Cognitive Performance Profile showing task-specific history and meaningful accuracy/response-time summaries with uncertainty and limitations. Personal comparison only across comparable versions/conditions; no population comparisons.
6. Lightweight curriculum progression: learn → guided practice → independent practice → optional repeated task-specific mastery check. “Mastery” means a defined task rule only, not an ability label.
7. Data controls: account creation and safe anonymous-progress migration, export/deletion path for persistent records, consent versions, retention controls, support/contact and incident process.
8. First-party operational telemetry only, minimized and scrubbed; no advertising trackers, chatbot/AI tutor, social features, or gamification economy.

### Deferred
Remaining 32 catalog types; ages 5–12 and 60+ until their review gates; offline sync; adaptive testing; social/competitive features; clinician/teacher portals; external integrations; AI-generated content; standardized assessment; norms, IQ scores, percentiles, diagnosis, and general-intelligence claims. No feature should be deferred into a hidden paid tier.

## 5. Complete 48-game catalog (long-term target, not launch blocker)

Each entry is a proposed task concept, not a validated measure. Difficulty steps should adjust stimulus/response complexity, set size, rule count, distractor load, or sequence length **within a reviewed age-appropriate version**, not just make items obscure or faster. “Score” below is a proposed descriptive training score; every score needs task-specific pilot review. Speed scores are only meaningful under controlled, comparable device/input/condition and should not penalize accommodations. Training utility is not evidence of intelligence measurement.

| # | Domain / game | Objective and core interaction | Difficulty progression and training score | Evidence limitation / catalog action |
|---:|---|---|---|---|
| 1 | Fluid — Matrix completion (MVP) | Select the missing tile completing a visual relation. | More elements/rules; accuracy and omissions, optional time context. | Novel pattern practice only; not an IQ item absent validation. |
| 2 | Fluid — Visual rule induction | Infer a visual transformation from examples, apply to new case. | More examples/rules; correct applications. | Rule learning and item familiarity confound; distinct from matrix format. |
| 3 | Fluid — Sequence-rule discovery | Choose next figure in a changing sequence. | Longer sequences and compound rules; accuracy. | Overlaps #1/#2; retain only if item bank tests genuinely temporal rules. |
| 4 | Fluid — Relational odd-one-out | Find stimulus violating the shared relation. | More candidates/subtle relations; accuracy and rationale optional, rationale not scored initially. | Can become vocabulary/culture dependent; review stimuli. |
| 5 | Fluid — Analogy transformation | Map a relation/transformation from one pair to another. | Single to compound transformation; accuracy. | Overlaps #2; retain as explicit relational mapping task, not duplicate rule puzzles. |
| 6 | Fluid — Multi-rule puzzle transfer | Solve a novel puzzle after discovering two rules. | Add rule interactions; completion/accuracy and hint use. | “Transfer” is not a claim of transfer beyond task; rename as compound-rule puzzle in UI. |
| 7 | Speed — Symbol search (MVP) | Mark target symbols among distractors. | More items/similar distractors; accuracy plus median correct response latency. | Vision, motor, screen and device effects; no raw speed ranking. |
| 8 | Speed — Target cancellation | Tap all target forms in a field. | Larger fields/distractors; hits, misses, false selections and time. | Overlaps #7; preserve as continuous scan/tap interaction, do not report as a distinct construct without evidence. |
| 9 | Speed — Visual comparison | Decide whether two arrays match. | More elements/smaller differences; accuracy and latency distribution. | Perceptual acuity/device scaling confounds. |
| 10 | Speed — Choice reaction | Respond to one of several mapped visual cues. | More cue-response mappings; accuracy and valid response-time distribution. | Device/input latency dominates small differences; descriptive only. |
| 11 | Speed — Same/different rapid matching | Classify paired shapes/strings as same or different. | Greater similarity/set size; accuracy and median correct latency. | Overlaps #9; merge into Visual comparison (#9) as a mode, not separate launch game. |
| 12 | Speed — Symbol coding | Apply a symbol-digit key to targets. | More key mappings/set size; accuracy and completion time. | Motor, numeracy, and mapping-learning confounds; keep distinct from search, with age-specific suitability. |
| 13 | Working memory — Forward span (MVP) | Repeat visual/auditory sequence in same order. | Increase span; longest correct span and trial accuracy. | Modality/language/hearing confounds; offer visual mode, no cross-mode equivalence assumed. |
| 14 | Working memory — Backward span | Repeat sequence in reverse. | Longer spans; accuracy by span length. | Combines storage/manipulation; not a pure working-memory index. |
| 15 | Working memory — Spatial grid span (MVP) | Reproduce highlighted cell sequence. | Longer sequence/larger grid; sequence accuracy/span. | Spatial learning and touch precision confounds. |
| 16 | Working memory — Spatial updating | Track tokens moving under rules, report current locations. | More tokens/moves; correct locations. | Overlaps spatial span; retain if updating operations are explicit. |
| 17 | Working memory — Running update | Remember latest item(s) in a stream and report at cue. | Faster/longer stream, larger target set; accuracy/omissions. | Attention, strategy, modality confounds; not a clinical measure. |
| 18 | Working memory — Dual-task maintenance | Retain sequence while making simple intervening responses. | Longer retention/more interruptions; memory accuracy and secondary-task accuracy separately. | Heavy task impurity; research/prototype only pending feasibility evidence. |
| 19 | Visual-spatial — Mental rotation (MVP) | Select rotated match among foils. | Greater angular disparity/more foils; accuracy, latency context. | Rotation strategy, display and motor effects; no intelligence claim. |
| 20 | Visual-spatial — Paper-fold prediction | Predict hole/pattern after virtual fold/unfold. | More folds/transformations; correct prediction. | Familiarity and schooling confounds; original culturally neutral stimuli. |
| 21 | Visual-spatial — Block-pattern assembly | Recreate target arrangement using pieces. | More pieces/constraints; placement accuracy/moves. | Touch precision and planning overlap; report task completion, not ability. |
| 22 | Visual-spatial — Figure completion | Choose missing visual part from alternatives. | More complex figures/foils; accuracy. | Overlaps #1; merge into Matrix completion unless content/construct review supports separate form. |
| 23 | Visual-spatial — Perspective transformation | Choose view of a simple object from a new viewpoint. | More rotations/occlusion; accuracy. | Spatial experience and diagram literacy confounds. |
| 24 | Visual-spatial — Path planning | Trace route through spatial constraints without blocked cells. | More constraints/steps; valid completion and moves. | Executive planning overlap; keep as spatial navigation task, not separate EF score. |
| 25 | Verbal — Word relationships (MVP) | Select word sharing the stated relation. | Less explicit relation/more plausible foils; accuracy. | Language proficiency and schooling dominate; locale-specific content. |
| 26 | Verbal — Verbal analogies | Complete a word-pair relation. | More abstract/compound relations; accuracy. | Overlaps #25; merge under Word relationships as a separately tagged item format. |
| 27 | Verbal — Semantic category inference | Infer category/relation from short word set. | Less familiar/smaller clues; accuracy. | Culture, dialect, vocabulary confounds; localization essential. |
| 28 | Verbal — Sentence logic | Judge conclusion from explicitly stated premises. | More premises/negation; accuracy. | Reading comprehension and language confounds; do not infer general reasoning from language alone. |
| 29 | Verbal — Vocabulary in context | Choose meaning supported by short context. | Less contextual support; accuracy. | Measures language exposure/education strongly; optional language-learning practice, not intelligence indicator. |
| 30 | Verbal — Explain a rule | Give a short explanation of a discovered rule. | Single to compound rules; rubric-coded correctness only after human rubric validation. | Open response adds privacy, language and scoring risks; exclude from MVP and defer pending rubric study. |
| 31 | Numerical — Number sequences (MVP) | Select next number from a sequence. | More operations/compound patterns; accuracy. | Math curriculum and schooling confounds; no broad intelligence inference. |
| 32 | Numerical — Quantitative analogy | Complete relation between quantities. | More operations/less direct relation; accuracy. | Numeracy/symbol familiarity confounds. |
| 33 | Numerical — Arithmetic word problem | Solve short quantitative scenario. | More steps/irrelevant details; accuracy and completion. | Reading, curriculum and language confounds; keep explicitly educational practice. |
| 34 | Numerical — Estimation/magnitude | Compare quantities or choose plausible estimate. | Larger range/closer alternatives; accuracy. | Numeracy and cultural familiarity; no norm comparison. |
| 35 | Numerical — Numeric pattern induction | Infer a numeric rule from examples. | Compound rules; accuracy. | Overlaps #31; merge as a sequence item family unless separate operation evidence supports it. |
| 36 | Numerical — Table/data interpretation | Answer a question from a small table/plot. | More rows/relations; accuracy. | Graph literacy/schooling confounds; accessible table alternative may alter condition. |
| 37 | Attention — Sustained target detection (MVP) | Respond to rare targets in a simple stream. | Longer duration/lower target frequency; hit/false-alarm/omission rates. | Vigilance is state-, fatigue-, and device-sensitive; short game is not an attention diagnosis. |
| 38 | Attention — Selective visual search | Locate designated target among distractors. | Set size/similarity; accuracy and latency. | Overlaps speed search #7; retain in catalog only as attention-focused visual search, avoid double-counting. |
| 39 | Attention — Distractor resistance | Respond to central target while ignoring flankers. | Distractor similarity/congruency; accuracy and interference difference. | Task-specific effect with reliability concerns; pilot before profile display. |
| 40 | Attention — Go/no-go inhibition (MVP) | Respond to go cues, withhold on no-go cue. | Lower no-go frequency/more cue variants; hits, false alarms, omissions. | Inhibition and sustained attention overlap; not ADHD/clinical screening. |
| 41 | Attention — Alternating target rules | Switch between two cue rules when instructed. | More switches/less explicit cues; accuracy and switch cost only if adequately sampled. | Overlaps executive switching #43; merge as shared task engine variant, retain one content version. |
| 42 | Attention — Auditory/visual vigilance | Detect targets in audio or visual stream. | Duration/target rate; modality-specific hit/false alarm rates. | Modality, hearing/vision, environment confounds; later accessibility-reviewed modality variants, not equivalent scores. |
| 43 | Executive — Task switching | Alternate response rule after explicit switch cue. | More frequent switches/compound rules; accuracy and cautiously summarized switch cost. | Overlaps #41; merge mechanics and keep a single canonical Switch task with attention context tags. |
| 44 | Executive — Planning/move sequencing (MVP) | Plan legal moves to reach a goal with few steps. | More obstacles/steps; completion, legal moves, optional solution efficiency. | Puzzle familiarity and motor interaction; not everyday executive function. |
| 45 | Executive — Rule maintenance/change | Maintain rule then adapt when a cue changes it. | More rule changes/less frequent cues; accuracy by rule phase. | Overlaps #41/#43; implement as the canonical switch/rule-change task, not a duplicate game. |
| 46 | Executive — Response inhibition | Withhold or change a prepotent response. | More cue variants/response conflict; accuracy/false alarms. | Overlaps #40; consolidate as one Go/No-go task and avoid duplicate scores. |
| 47 | Executive — Multistep goal scheduling | Order tasks under simple time/resource constraints. | More tasks/constraints; goal completion and constraint violations. | Planning and numeracy confounds; no broad EF claim. |
| 48 | Executive — Error monitoring/strategy adjustment | Detect a rule shift/error and select a changed strategy. | Subtler shifts/more stages; adaptation accuracy and recovery trials. | Hard to distinguish from learning/feedback effects; research prototype, defer until validated. |

### Catalog reconciliation
The 48 are retained as a traceable idea inventory, not 48 independent validated constructs. Merge/revise overlaps: #9/#11 one visual-comparison game with modes; #1/#22 one matrix/figure-completion family unless substantiated; #25/#26 one verbal relationship family; #31/#35 one number-sequence family; #40/#46 one inhibition game; #41/#43/#45 one switch/rule-change engine with task variants, not three scores; #7/#38 share search mechanics but retain distinct training presentations only if their objectives and content are differentiated. #30, #42, #48 and #18 are deferred pending rubric, accessibility, feasibility or evidence review. This reconciliation means the long-term catalog may have 48 named concepts but fewer canonical engines; do not inflate game counts to imply coverage or validation.

### Final MVP game list (16; two per domain)
1 Matrix completion; 2 Visual rule induction; 7 Symbol search; 9 Visual comparison; 13 Forward span; 15 Spatial grid span; 19 Mental rotation; 20 Paper-fold prediction; 25 Word relationships (includes analogy format); 28 Sentence logic; 31 Number sequences; 34 Estimation/magnitude; 37 Sustained target detection; 40 Go/no-go inhibition; 44 Planning/move sequencing; 47 Multistep goal scheduling.

Selection is provisional: content review may replace an item if localization, accessibility, pilot, or rights review fails. MVP scores are descriptive training metrics only. Every MVP game must ship with instructions, tutorial, practice round, scoring feedback, and task-specific progress history.

## 6. Game engine, content, and assessment separation

### Training and practice runtime
Use a small reusable web interaction library (choice, sequence, grid, search, timer, feedback, pause) plus versioned game definitions. No plug-in code fetched from content records. Content declares stimuli, response constraints and scoring version; implementation validates bounds and renders safely. Store task/content/scoring version for reproducibility. Client-side interaction preserves responsiveness, but server validates session ownership, event shape, plausible timestamps and derived summaries for persisted profiles. Do not treat client-reported speed as authoritative evidence. If offline capability is later approved, identify sessions as locally recorded/unverified until synchronized; no silent score reconciliation.

Training and IQ-practice banks are separate in authoring, storage permissions, identifiers, routes and analytics. Practice has explanations and no IQ conversion. Do not expose future assessment items or answer keys in bundles, APIs, source maps, logs, or client storage.

### Content quality lifecycle
Each item version records stable ID, domain/skill hypothesis, age/language suitability, objective, difficulty parameters, scoring rule reference, source/license, author/reviewers, accessibility/bias checks, evidence status, exposure count and lifecycle state (draft/review/pilot/approved-training/research-only/retired). Workflow: content author → independent subject review → language/cultural/accessibility and IP review → automated answer/render/property tests → usability/cognitive interviews → pilot → publication approval. Immutable published versions; retire, do not silently edit. Check ambiguity, duplicate items, key leakage, cultural assumptions, translation drift and exposure. Original or explicitly licensed content only.

### Standardized assessment boundary
No assessment module is needed to deliver MVP. If considered later, isolate it behind separate API, database permissions and release gate; qualified reviewers specify instrument, administration, rights, eligible population, norm sample, reliability/validity, uncertainty, fairness, accommodations and intended use. Start with a fixed form only under approved research protocol; no adaptive test without calibrated item bank/model, simulation and fairness analysis. Assessment output remains unavailable to clients until independent approvals and a separately approved release. No arbitrary game score can be relabelled as IQ.

## 7. Accounts, data model, privacy and security

### Anonymous use, accounts, migration
- Anonymous mode: progress stays in browser local storage (or IndexedDB if needed), with no server account or cross-site tracking. Tell users clearly that clearing browser storage/device loss may erase it. Store only necessary game/version, date bucket, score summaries and settings; avoid raw answers unless a documented research need is separately approved.
- Account: optional and only after jurisdiction, age/consent, provider and privacy decisions. Use minimal identifier; keep email/contact in an identity store separate from cognitive records. Prefer pseudonymous internal user IDs and no public handles. Authentication provider must support required age/guardian model and account deletion/export; evaluate lock-in and data residency.
- Safe migration: user explicitly chooses to merge local progress into an authenticated account after confirming the account. Server issues a short-lived, single-use, CSRF-protected migration nonce bound to the authenticated principal; client submits only allowlisted, versioned summaries; server validates schema/ranges, assigns ownership transactionally, rejects replay, and returns completion. No raw browser identifier or anonymous token becomes an account credential. Offer review/undo before merge where feasible, audit migration metadata without answers, and clear local copy only after confirmed success. Never merge automatically on shared devices.

### Proposed schema boundaries
Identity schema/store: `account`, `contact`, `auth_subject`; consent/guardian schema: `consent_record`, `guardian_link`, `age_band`, `assent_record`; product schema: `game_version`, `content_item`, `session`, `response_summary`, `progress_record`, `recommendation`; restricted content schema: answer/scoring keys and assessment material if ever approved; operations: `audit_event`, `data_request`, `retention_job`. Link cognitive records to a random internal subject ID, not email. Avoid raw answer retention in MVP; explicitly decide whether event-level data is truly needed before collecting it.

### Retention, deletion, export
Proposed **policy for approval**, not a legal assertion: anonymous local progress persists until user clears it; account progress retained while account is active, with inactivity expiry proposed at 24 months; deletion request removes active identity and linked cognitive records within 30 days, except specifically documented legal/security holds; operational logs retain no direct identifiers and expire within 30 days; consent/audit evidence retention period set with counsel. Backups rotate on a defined schedule (proposed maximum 35 days) and are not instantly editable: deleted data may remain in encrypted backups until expiry, must not be restored to active use, and any restore must reapply deletion tombstones. Set actual periods after legal, security, research, recovery, and provider review. Export a human-readable JSON/CSV summary after identity verification; do not export private item keys. Provide status and completion confirmation for export/deletion requests.

### Child/guardian future permissions
For minors, guardian relationship and verified permission are purpose- and jurisdiction-specific, not a boolean supplied by the child. Define roles and allowed views before collection: guardian may manage consent/account and see only the expressly approved child progress; child gets age-appropriate assent, privacy explanation and controls; guardians never receive hidden item keys or unrestricted raw response data by default. Re-consent at applicable age transition; revoke access and handle data under local law. No public sharing or messaging in initial child scope. Specialist counsel must define verification, contested guardianship, custody, withdrawal and child-access rights.

### Access/security controls
Deny-by-default server-side authorization on every read/write; derive subject ownership from authenticated server session, never trust client-supplied owner IDs. Database row-level controls are defense-in-depth, not a replacement for server checks. Separate roles/schemas for identity, product records and keys; least privilege, audited admin access/MFA, TLS, encryption at rest, secrets manager, key rotation, rate limits, CSRF/session protection, input/output validation, dependency review, PII-scrubbed logs, security incident and breach response, tested backup restore. Avoid collecting IP/device fingerprint, precise location, contacts, microphone/camera, or analytics identifiers unless a documented necessary purpose is approved. Do not log raw responses, tokens, emails, or assessment keys.

## 8. Cognitive Performance Profile and measurement limits

For MVP show per-game: date, version, number of attempts, accuracy/correct/omitted counts, response-time median/range only where task is time-based and conditions are comparable, and personal trend with uncertainty. Do not collapse domains into a global score. Annotate practice exposure, device/input differences and incomplete sessions. Explain that repeated play can improve familiarity/strategy and scores; results can vary with sleep, attention, language, vision, motor access, environment, and chance. A better game score does not establish increased general intelligence. Recommendations remain transparent prompts to try a related exercise, not diagnosis or individualized clinical advice; users can dismiss them. Avoid percentages implying population ranking.

## 9. UI, accessibility, performance and technical decision framework

Mobile-first responsive UI designed and tested on low-end Android phones, small screens, touch and intermittent/slow connections. Keep initial JS/assets small, avoid unnecessary animations, lazy-load nonessential content, cache safe static assets, and provide resilient loading/error states. Core games should not require constant connectivity after session setup unless scoring/security requires it; any offline mode is a later decision. Test real low-spec devices, not only desktop emulation. Use keyboard operation, screen-reader semantics, visible focus, adjustable text/contrast, reduced motion, non-color signals, captions/audio alternatives and generous targets. Aim at WCAG 2.2 AA as a baseline; human assistive-technology testing is required and conformance is not established by automated scans. Alternatives that alter a timed task should disclose comparability limits.

### Provider review (approval required)
- **Framework:** compare a mainstream TypeScript web framework with minimal server/API layer against a simpler static client + API. Select based on team skill, bundle performance, accessibility, security updates and maintainability; no framework is currently installed or selected.
- **Database:** PostgreSQL is a practical default for ownership, retention and export workflows, but provider and region are undecided. A local-first MVP can avoid a hosted database until account sync is approved.
- **Authentication:** optional accounts only if needed; compare a provider and self-managed identity based on age/guardian support, deletion, export, region, security and free quota. Do not collect child accounts before legal design.
- **Hosting:** static/client and API hosting may have free tiers, but quotas, sleep, bandwidth, request limits, build minutes, retention/backup, support, and acceptable-use terms change. Free tiers can fail under growth or be unsuitable for sensitive/minor data. Evaluate a no-cost pilot only with documented limits, data-processing terms, region, security controls, alerts and migration/exit plan. Budget must cover costs if free quotas are exceeded; no user billing/ads/data monetization.
- **Third parties:** default to none for analytics, ads, chat, session replay and error recording that captures interaction. First-party aggregate telemetry only after review. No credentials or provider setup in this planning task.

## 10. QA, scientific evidence, release and maintenance

### Engineering and content tests
Unit and property tests for each deterministic scoring rule, bounds, timing, pause/resume, version compatibility and migration replay. Contract/integration tests for ownership, consent gates, rate limiting, export/deletion and retention. E2E on Android/mobile viewport, slow network, interrupted sessions, account migration, keyboard and screen-reader paths. Verify no answer key/sensitive record appears in client bundle, unauthorized endpoint, source map, logs, or wrong DB role. Content tests cover answer uniqueness, rendering, translations, exposure and immutable version history. Security review includes threat model, dependency/secret scanning, authorization tests, abuse cases, backup restore and independent penetration testing before accounts/minor data launch. Performance budget and supported-device matrix approved in Phase 1.

### Scientific review (not yet demonstrated)
A qualified cognitive/psychometric lead should map task hypotheses and claims, review relevant literature and instrument rights, and design preregistered studies before any measurement claim. Use cognitive interviews/usability tests first; later powered samples sized by statistician, representative of each intended age/language/accessibility group. Evaluate item properties, test-retest and appropriate reliability, construct/convergent/discriminant evidence, practice effects, floor/ceiling, missingness, measurement invariance and differential item functioning where relevant. Report uncertainty and adverse subgroup findings; reliability alone is not validity. Research recruitment involving minors requires ethics and legal review/approval as applicable. No validation is asserted in this plan.

### Operations
Use dev/staging/prod separation only when persistence/public pilot exists; reviewed schema changes, reproducible build, rollback, minimal telemetry, incident and support owner, retention jobs, deletion-tombstone-aware backups, dependency patch cadence and periodic accessibility/security review. Define service objectives based on approved traffic/budget; do not promise production-grade availability from a free tier. Public launch requires a free operating/support budget and no user-data monetization.

## 11. Final six-phase roadmap

Each phase has a gate; later work does not bypass it. Approximate durations should be estimated only after team capacity, jurisdiction, and provider choices; no calendar commitment is supportable from this repository.

### Phase 1 — Scope, research, safety and technical spike
**Objective:** resolve decisions needed before building. **Scope/deliverables:** launch jurisdiction/language, audience and claims; legal/privacy data map and child-safeguarding plan; psychometric/content advisor; rights review; threat model; MVP game selection; framework/provider comparison and small-device performance prototype; free operations estimate. **Risks:** unresolvable youth legal requirements, unsupported IQ branding, cost assumptions. **Tests:** clickable/technical spike on low-end Android and slow network; review threat/data-flow diagrams and claims. **Acceptance:** owner signs launch scope and claims policy; jurisdiction counsel identifies minor requirements; provider terms/free-tier limits and exit path documented; target device/performance budget set; assessment remains off; reviewers and operational budget have owners. No production project created.

### Phase 2 — Foundation and privacy-safe persistence choice
**Depends on:** Phase 1 approvals. **Objective:** secure shell and data-control foundation. **Scope/deliverables:** responsive design system, game contracts, local anonymous progress, optional-account architecture only if approved, consent/age model, server ownership model, export/deletion/retention plan, CI and threat controls. **Risks:** collecting more than necessary; identity-performance linkage; provider mismatch. **Tests:** accessibility baseline, data-flow/security review, ownership/consent tests, migration replay and deletion/backup restore exercises using test data. **Acceptance:** anonymous mode demonstrably works without account; account flow disabled until approved; if enabled, safe single-use migration passes replay/shared-device tests; data inventory and retention configured; no secrets or keys in client; deletion and backup limitations are communicated.

### Phase 3 — Training engine and 16-game MVP
**Depends on:** Phase 2, approved content and rights. **Objective:** polished learning/training vertical slice across all domains. **Scope/deliverables:** reusable engine, versioned content workflow and all 16 selected MVP games; each has instruction/tutorial/practice/scoring/feedback/progress; plain-language limitations; mobile resilience. **Risks:** scope creep, weak content, speed/device bias, inaccessible mechanics. **Tests:** per-game scoring/property tests, content review, E2E, keyboard/screen reader, low-end Android, slow/interrupted network, usability and cognitive interviews. **Acceptance:** all 16 pass checklist; no game produces IQ/diagnosis/norm claims; task scores are reproducible by version; critical accessibility/security defects closed; content provenance and reviewer sign-off recorded. If content fails review, substitute or reduce scope rather than lower quality.

### Phase 4 — Separate IQ Practice and Cognitive Performance Profile
**Depends on:** Phase 3 and privacy/account decisions. **Objective:** deliver responsible practice and personal progress. **Scope/deliverables:** separate IQ-practice sample bank, explanations, task-level personal trends, accuracy and appropriate response-time summaries, caveats/practice effect explanations, dismissible transparent recommendations, export/deletion UI. **Risks:** practice confused with testing; false precision; cross-condition comparison. **Tests:** copy/claims review, bank isolation and leakage tests, report data minimization, small-sample/speed-condition checks, user comprehension tests. **Acceptance:** zero IQ conversions/percentiles/composite scores; all reports state limits; no recommendation implies diagnosis or general-intelligence gain; comparable-version rules tested; deletion/export and retention pass end-to-end.

### Phase 5 — Controlled pilot, validation research and expansion readiness
**Depends on:** Phases 1–4 and applicable ethics/privacy approval. **Objective:** evaluate usability, safety, fairness and task properties; decide whether to expand. **Scope/deliverables:** consented pilot in approved population/language, preregistered analysis, specialist review, remediation; design review for 5–12 and 60+ expansion, not automatic release. Assessment remains off unless a separate protocol authorizes research. **Risks:** biased samples, practice effects, privacy harm, overinterpreted pilot statistics. **Tests:** independent methods review, subgroup/accessibility analyses where appropriately powered, security/privacy audit, incident/deletion drill. **Acceptance:** study limits and adverse results documented; critical/high issues resolved; no unsupported claims published; explicit go/no-go by product/privacy/science reviewers. No normative reporting unless separate evidence and authorization gate is met.

### Phase 6 — Free controlled launch and staged full-catalog expansion
**Depends on:** Phase 5 gate and operating readiness. **Objective:** responsibly launch approved training/practice, then expand to complete platform. **Scope/deliverables:** staged rollout; monitor only minimized first-party operations; maintain content, security and privacy; add remaining catalog candidates in reviewed batches; later specialist-led 5–12/60+ pilots; separately consider validated authorized assessment only after independent gate. **Risks:** quota/cost exhaustion, content exposure, support/incident gaps, expansion treated as validation. **Tests:** staged load/restore/rollback, periodic security/accessibility checks, post-launch user comprehension, content regression and retention audits. **Acceptance:** approved jurisdiction/language/age controls and support live; free operating budget and quota alerts/exit plan; deletion and incident response tested; no assessment claims/features unless separate signed authorization; each added game passes Phase 3 quality gates. Completion of 48 concepts is not a launch or validation criterion.

## 12. Risks and blockers

| Category | Risk/blocker | Required action before relevant release |
|---|---|---|
| Scientific | 48 game labels may imply constructs not measured; no evidence exists in repository. | Treat as hypotheses and training tasks; expert review and appropriate study before stronger claims. |
| Scientific | Practice effects, device/input differences and uncontrolled conditions distort trends. | Explain limitations; compare only compatible versions/conditions; do not infer general intelligence change. |
| Scientific | IQ, percentile, diagnosis and norm-referenced reporting could be misused. | Disabled; rights, representative norms, reliability/validity, uncertainty, intended-use and independent approval required. |
| Privacy/legal | Initial 13–17 audience and intended global “everyone” scope lack jurisdiction decisions. | Counsel establishes launch countries, consent/assent/verification, age rights, data residency and disclosures before minors' data. Adult-only pilot fallback if unresolved. |
| Privacy | Anonymous progress can be lost or accidentally merged on shared devices. | Local-only disclosure, explicit single-use migration, no auto-merge, clear-after-confirmation. |
| Privacy/security | Identity linked to cognitive profiles; keys or raw data leaked. | Separation, minimization, server ownership checks, restricted roles, no keys client-side, threat/security tests. |
| Privacy/operations | Deletion cannot instantly erase immutable backups. | Publish bounded backup expiry, deletion tombstones and restore procedure; set actual retention with counsel/provider. |
| Accessibility/fairness | Timed tasks and language-dependent content exclude or misrepresent users. | Co-design, alternatives, disclose non-comparability; specialist and subgroup review before age/language expansion. |
| Technical | Free tiers can change, sleep, cap bandwidth/requests, omit backups/support or violate data needs. | Current provider/terms review, quota alerts, exit plan and budget approval; do not assume free production scale. |
| Content/IP | Item ambiguity, cultural bias, copied copyrighted content or exposed keys. | Provenance/licensing and review workflow; immutable versions, exposure monitoring, server-side key separation. |
| Product | 48 games exceed realistic launch scope. | MVP fixed at 16, two per domain; expand only through quality gates. |
| Operations | Free product still incurs hosting, support, security and research costs. | Approve sustainable non-monetizing budget; no ads/subscriptions/data monetization. |

**Launch blockers:** jurisdiction/language and minor-consent design; privacy notice/data retention and deletion/backup policy; approval of whether MVP supports minors at first launch; provider/security review if accounts/server persistence are used; content rights and age/language review; accessibility and low-end Android acceptance; clear non-IQ claims; support/incident ownership and free operating budget. Standardized assessment is blocked independently and remains outside MVP.

## 13. Decisions requiring your approval before implementation

1. **MVP audience/jurisdiction:** confirm 13–17 and 18–59 priority; select initial countries and language(s). If minor legal safeguards are unresolved, approve adult-only pilot fallback rather than unsafe minor collection.
2. **Product claim/name:** approve training + IQ Practice and task-specific Cognitive Performance Profile only; keep official IQ, percentile, diagnosis and norm-referenced output disabled. Confirm whether “IQ Testing” branding must be qualified to avoid implying an actual test.
3. **MVP games:** approve the proposed 16 or choose replacements after reviewing catalog and language suitability. Confirm long-term 48 concepts are a target, not a release gate.
4. **Account persistence:** approve anonymous local-only MVP, whether optional accounts are needed, account provider and safe migration behavior; set retention after counsel/provider review.
5. **Technical stack/providers:** approve TypeScript modular-monolith direction and separately select framework, PostgreSQL/provider or local-only first release, auth, hosting, region, and any telemetry. No connected service is assumed configured.
6. **Age/guardian policy:** define minor consent/assent, verification, guardian permissions/visibility, age transitions and child-data rights with qualified local counsel.
7. **Research governance:** appoint psychometric, cognitive/developmental, language/cultural fairness, accessibility, privacy/security, legal and ethics reviewers; approve pilot protocol, sampling and publication policy.
8. **Retention and operations:** approve inactivity/deletion/backups/log periods, support/incident owners, free hosting/support budget, quota thresholds and provider exit plan.
9. **Expansion:** approve specialist review criteria for 5–12 and 60+; neither age group is permanently excluded, but neither launches without its own safety/accessibility/evidence gate.
10. **Future assessment:** decide only later whether to remain practice-only, license an authorized instrument, or fund original research; no present approval is assumed.

## 14. Final deliverables and readiness verdict

### Final MVP feature list
- Mobile-first responsive training + IQ Practice web experience, accessible design and clear scope/limitations.
- Anonymous local progress; optional account/cross-device sync only after approval; explicit safe migration, export and deletion controls.
- 16 polished games across all eight domains, each with instructions, tutorial, practice, score, feedback and progress.
- Separate practice content and training content; no assessment bank in MVP.
- Cognitive Performance Profile limited to task-specific accuracy, appropriate response-time summaries, personal progress and uncertainty/limitations.
- No AI tutor/chatbot, paid feature, ads, social feature, gamification economy, official IQ, percentiles, norms, diagnosis or unsupported transfer claim.

### Final MVP game list
Fluid intelligence: Matrix completion; Visual rule induction. Processing speed: Symbol search; Visual comparison. Working memory: Forward span; Spatial grid span. Visual-spatial reasoning: Mental rotation; Paper-fold prediction. Verbal reasoning: Word relationships; Sentence logic. Numerical reasoning: Number sequences; Estimation/magnitude. Attention: Sustained target detection; Go/no-go inhibition. Executive functions: Planning/move sequencing; Multistep goal scheduling.

### Complete 48-game catalog
All 48 concepts with objectives/interactions, progression/scoring, evidence limitations and merge/revision notes are enumerated in Section 5. Long-term concepts #1–48 are not all independent mechanics or validated measures; overlaps are consolidated as explicitly described there.

### Final six-phase roadmap
1. Scope, research, safety and technical spike.
2. Foundation and privacy-safe persistence choice.
3. Training engine and 16-game MVP.
4. Separate IQ Practice and Cognitive Performance Profile.
5. Controlled pilot, validation research and expansion readiness.
6. Free controlled launch and staged full-catalog expansion.

### Provider decisions awaiting approval
Framework, database/provider and region, authentication, hosting, local-only vs server persistence, telemetry, current free-tier suitability and exit plan. Connected apps are not considered configured. No project, credential, database, migration or hosting configuration was created.

### Scientific, privacy, security and launch blockers
No scientific validation is demonstrated. Official IQ/norm/diagnostic reporting is blocked. Jurisdictional minor privacy/consent, retention and guardian policy are unresolved. Account/persistence requires server-side ownership, access, deletion/export and backup handling. Content rights, accessibility, language fairness, support/incident ownership, provider terms and sustainable free operations need approval before public release.

### Readiness verdict: **NOT READY**
The plan is ready for stakeholder review, but implementation and launch are not ready: target jurisdiction, minor safeguards, providers, retention, operating budget, reviewers and content approvals are unresolved. The MVP can proceed to implementation planning only after the blocking decisions in Section 13 are approved; no assessment feature should be enabled without its separate independent evidence and authorization gate.
