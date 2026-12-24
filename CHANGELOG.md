# Changelog

All notable changes to **rebricked**, grouped by day.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/); dates are `YYYY-MM-DD`.

**How entries are written.** Each entry is a bold one-line summary, then **`Why:`** (the problem
being solved), then **`What:`** (what changed). The why comes first, because the diff already
shows the what. Plain, simple English: short sentences, common words, no jargon beyond the field
and product names themselves. Some older entries have no `Why:` line - the reason was never
recorded, and a made-up reason is worse than none.

## 2026-12-24

### Added
- **Two new cards from the news of December 23 to 24: the Adobe Analytics connector and
  notification recipient controls.**

  **Why:** a refresh of the release-notes mirror brought in five new December platform notes (dated
  December 18 and 21) and one new blog post. Two named things with their own doc pages had no
  card. The notification controls matter beyond the Beta: the docs say they go GA and apply to
  every account on February 1, 2027. The rest changed no name and has no card to move: Cribl text
  logs in Lakewatch, and the System Managed tab in Jobs & Pipelines going GA. The AI/BI, Lakebase,
  and Unity Gateway notes had nothing new.

  **What:** new `active` cards `adobe-analytics-connector` (Beta, December 2026) and
  `notification-recipient-controls` (Beta, December 2026, with GA announced), both wired into
  `NAV`. The second takes its name from the What's coming page; the preview's own label,
  Notification Recipient Admin Controls, is an alias.

### Changed
- **The Google Ads connector is GA, and it now keeps history.**

  **Why:** the connector went GA on December 21. The card still said Beta and API-only, and one
  fact said resource tables keep no history. The docs now list UI authoring as supported, and
  resource tables are the only ones that support SCD type 2.

  **What:** `google-ads-connector` gains a `ga` stage, a new status link, and rewritten
  limitations. The wrong fact is replaced with one about how removed campaigns show up.

### Fixed
- **Compromised credential protection says what happens to which credential.**

  **Why:** Databricks reworded the doc page and the release note. They now split the two cases:
  a publicly leaked credential is revoked, a compromised one loses its high-risk scopes. The card
  blurred them, and one of its quotes was no longer on the page.

  **What:** `compromised-credential-protection` has a new description and a repaired citation.

## 2026-12-23

### Added
- **Three new cards from the news of December 19 to 23: Deployment jobs, the Oracle integrated CDC
  connector, and Lakewatch's Event Recovery Queue.**

  **Why:** a refresh of the release-notes mirror brought in 25 new December platform notes (some
  backfilled to December 11), one backfilled Lakebase note, three Unity Gateway notes, and four new
  blog posts. Three named things with their own doc pages had no card. Everything else either
  updates a card (below) or changed no name: the account-level `RestrictWorkspaceAdmins` setting,
  Lakewatch alerts to Teams and PagerDuty, its no-data check, run stats and run-as picker, serving
  metrics to Datadog and New Relic, Java regular expressions in Lakehouse//RT, skip tags in Data
  Classification (Beta), word boxes in `ai_parse_document`, the `BIN BY` clause, K-FSI on
  Lakebase, new models on Unity Gateway, and the DeepSeek and Llama retirements.

  **What:** new `active` cards `deployment-jobs` (Public Preview June 2025, GA December 2026),
  `oracle-integrated-cdc-connector` (GA December 2026), and `event-recovery-queue` (Beta, December
  2026), all wired into `NAV`. The Oracle card starts at its GA note because no release note in
  the mirror dates an earlier preview.

### Changed
- **Five cards follow the same news.**

  **Why:** the TikTok Ads connector went GA on December 21. Zerobus Ingest gained persistent
  streams (Beta, December 23), so "delivery is at-least-once" is no longer the whole story. Iceberg
  tables can now be registered into and out of Unity Catalog without a copy (Beta). The AI
  Functions Asynchronous API went GA on December 22. A blog post named the insurance context engine.

  **What:** `tiktok-ads-connector` gains a `ga` stage and new limitations. `zerobus-ingest`,
  `unity-catalog-managed-iceberg-tables`, `ai-functions`, and `genie-for-industries` gain aliases
  and links, and the Zerobus limitations are rewritten from the current page.

### Fixed
- **Three cards said things the docs no longer say.**

  **Why:** `partner-powered-ai-features` said the setting would leave the UI and the API on
  November 1, 2026 and that the API could still turn it off. The page has dropped that date, the
  setting is still there, and the API now rejects turning it off. The page also says the setting is
  on by default in compliance security profile workspaces, where two cards said off.
  `genie-migrate` linked a November 24 note calling the Lakeflow pipelines target GA. That note is
  gone from the page and the docs say Beta.

  **What:** `partner-powered-ai-features` has two facts, its status link, and its limitations
  rewritten. It stays `deprecated`, because the September note still says "until the setting is
  removed", though the current page gives no removal date. `compliance-security-profile` drops the
  off-by-default claim. `genie-migrate` now links the November 13 Beta note, and its limitations
  say the Notebooks target and migration groups are GA (December 11).

## 2026-12-19

### Added
- **Seven new cards from the news of December 16 to 19: search optimization goes GA and retires
  full-text search indexes, and Ontology Manager gets a dated GA.**

  **Why:** a refresh of the release-notes mirror brought in 32 new December platform notes, one
  backfilled November note, five new blocks on the AI/BI notes, three on the Unity Gateway notes,
  two on the Lakebase notes, and 11 new blog posts. On December 17 search optimization went GA
  and the same note deprecated `CREATE SEARCH INDEX` and the `search` and `isearch` functions,
  so the dataset had neither the new thing nor the thing it replaced. Ontology Manager was held
  back last time as an alias because no release note dated it; a December 16 note now does, and
  it has its own doc page. Three notes that were dated after the last sweep have now arrived
  (Appfigures connector, Dashboards in Genie One, live data in artifacts). Everything else in
  the window changed no name and stays with its card or has no card to move: the Lakewatch
  SentinelOne and Anthropic log sources (Beta, and not the Lakeflow Connect connectors of the
  same names), suspend and resume for Unity Gateway services, the `system.ai_gateway.cost` table
  (Beta), MCP Apps in Genie One, the Genie Agents API GA, the Power BI task GA, external access
  to views through the Iceberg REST catalog GA, immutable bundle deployments (Public Preview),
  zero-downtime app deployments by default, ServiceNow and Asana notification destinations GA,
  the Git sidebar preview, the `all-apis` scope leaving the UI, and the GPT-5 and DeepSeek model
  retirements.

  **What:** new `active` cards `search-optimization` (GA, December 2026),
  `compromised-credential-protection` (December 2026, on by default),
  `code-execution-in-genie-one` (Beta October 2026, GA December 2026),
  `dashboards-in-genie-one` (Beta), `appfigures-connector` (Beta), and `ontology-manager` (GA).
  New `deprecated` card `full-text-search-indexes` (December 2026), with `successorId` at
  `search-optimization`: a different syntax took over, so it is a deprecation and not a rename.
  All seven are wired into `NAV`.

### Changed
- **Six cards follow the same news.**

  **Why:** the rename note for Genie Ontology and Genie Search moved from December 15 to
  December 17, so four link labels carried the old day. Live data in Genie One artifacts made
  one fact on `artifacts-in-genie-one` wrong: it said an artifact's data never updates, which is
  now true only of snapshot data. Ontology Manager having its own card means `unity-ontology`
  should no longer own that name. Inbound Private Link for account-level resources went GA on
  December 14, and a December 17 blog post gave `ai_decide` a product name, the Databricks
  Decisions API.

  **What:** `unity-ontology`, `genie-ontology`, `unity-search` and `genie-search` now label the
  rename note with both days, first published under December 15 and now reading December 17,
  because the cards were confirmed on December 16, a day before the date the note now shows
  (the month, and so every date field, is unchanged). Each also links other
  proof the rename is older than the 17th: the December 16 Ontology Manager GA note, which already
  says Unity Ontology, the December 16 launch post, and the Unity Ontology doc page, last
  updated December 15. The rename date itself (`to` on the old cards, `from` on the new) now cites the
  launch post, published December 16, because a blog post keeps its date and the release note
  did not. `unity-ontology`
  gives up its `Ontology Manager` alias and that blog link to the new card.
  `artifacts-in-genie-one` has its snapshot fact and limitations reworded for live data, plus
  links to the dashboards page and the live data note. `private-link` links the account-level
  GA note. `ai-functions` gains the `Databricks Decisions API` aliases and the launch post.

## 2026-12-16

### Added
- **Two renames and six new cards from the news of December 4 to 16: Genie Ontology is now Unity
  Ontology, Genie Search is now Unity Search.**

  **Why:** a refresh of the release-notes mirror brought in 36 new December platform notes, two
  backfilled November notes, new blocks on the AI/BI and Unity Gateway notes, and 17 new blog
  posts. On December 15 Databricks renamed Genie Ontology to Unity Ontology and Genie Search to
  Unity Search and moved the docs to `/unity-ontology/`, so both cards named something that no
  longer exists and most of their quotes had gone dead. Six named things with their own doc pages
  had no card. Everything else in the window changed no name and stays with its card: Flash in
  Genie Agents GA, the Genie One Memory page, Lakewatch alerts to Slack and email, Serverless
  Private Git GA, the `pipeline_events` system table GA, account-level ingress policies GA,
  scoped OAuth secrets GA, multiple job triggers GA, a dozen Lakeflow Designer notes, and the
  new models on Unity Gateway.

  **What:** new `active` tips `unity-ontology` and `unity-search` (both `from` December 2026,
  carrying the earlier maturity stages); `genie-ontology` and `genie-search` are now `renamed`
  and chained to them, with their citations moved to the release notes that still say the old
  names. Both old cards had guessed the new name in `prediction`; a real name cannot stay
  labelled as invented, so those two guesses are removed. New `active` cards:
  `lakewatch-explorations` (December 2026, replaces the Lakewatch query page that retires on
  January 1, 2027), `genie-for-industries` (GA), `opensharing-global-distribution` (Beta),
  `twilio-connector` (Beta), `teamdesk-connector` (Beta), and
  `sentinelone-activity-logs-connector` (Private Preview). All eight are wired into `NAV`.
  Looked at and left out on purpose: Ontology Manager (called GA in a December 16 blog post,
  but no release note dates it, so it is an alias on `unity-ontology` for now); Serverless
  Private Git (GA, but the mirror holds no note for its preview, so its start date is not
  sourced yet); and the Appfigures connector, Dashboards in Genie One, and live data in Genie
  One artifacts, whose notes are dated December 17 and 18, after today.

### Changed
- **Five cards moved a maturity stage or a date.**

  **Why:** the same refresh showed Lakehouse Real-Time going to Public Preview on December 16,
  Managed warehouse for MLflow going to Public Preview on December 14, AWS Secrets Manager
  secrets in Unity Catalog going GA on December 7, and `ai_top_drivers` going GA on December 11.
  It also showed the OPTIMIZE EXTENDED note re-dated: it sat under November 16 at the last
  check and now sits under December 7, so the card's Beta date was a month early.

  **What:** `lakehouse-real-time` and `managed-warehouse-for-mlflow` gain a `public-preview`
  stage for December 2026 and limitations rewritten from the current pages (Lakehouse//RT is
  now a per-workspace toggle, reads system tables, and no longer bans spatial types).
  `external-secrets-in-unity-catalog` gains a `ga` stage and the new page title as an alias.
  `ai-functions` gains the `ai_top_drivers` alias and a link to its GA note. `optimize-extended`
  now says Beta in December 2026 and cites the December note.

### Fixed
- **Eleven citations on five cards pointed at text that is no longer on the page, and two of
  them hid a claim that had stopped being true.**

  **Why:** `check_anchors.py` on the cards this news touched found the external secrets page
  rewritten for GA (six dead quotes, and the old fact that Databricks never keeps a value is
  now softened by "retrieved values may be cached on the compute"). The ODBC migration page
  dropped its promise that Simba driver versions stay supported for two years: the driver is
  now deprecated, with support ending in March 2027. The Lakewatch investigations page dropped
  its Experimental wording.

  **What:** `external-secrets-in-unity-catalog` has its description, three facts, status link,
  and limitations re-quoted from the current page. `databricks-odbc-driver` swaps the two-year
  fact for the side-by-side migration one, and `simba-spark-odbc-driver` gains a fact and a
  link for the March 2027 end of support. `lakewatch-investigations` cites the page's opening
  line and no longer calls itself Experimental. `external-knowledge-sources` now points at
  its `/unity-ontology/` URLs. A full-dataset run still reports 123 dead quotes on about 70
  other cards and one guide; they predate this change and are not fixed here.

## 2026-12-04

### Changed
- **The "REbricked certified" quiz badge moved from the Home heading to the foot of the rail.**

  **Why:** the badge card took the right third of the Home heading, squeezing the intro and
  the filters, and it only showed on Home. The foot of the rail was empty.

  **What:** the `#quiz-banner` button now sits in a `.side-foot` in `index.html`, restyled as a
  compact card (`.sidebar .quiz-banner` in `styles.css`): small emblem, "Take the quiz, get
  your badge", "Test yourself, it's free". The long note is dropped. `.page-head` is one column. The
  banner no longer hides during a search, closes the mobile rail on click, and its `quiz-open`
  event reports `source: "rail"` instead of `home-banner`.

- **The app's footer is three short lines instead of five paragraphs.**

  **Why:** the footer had grown to five paragraphs of prose under the results, most of it
  restating what the linked pages already say.

  **What:** `index.html` keeps the accuracy line, a one-line "not affiliated" notice linking to
  the legal page, and one row of links: full list, guides, email, GitHub. Nothing was removed
  that a reader could reach before; the long trademark wording lives on `/disclaimer/`.

- **A "Sponsored by FinOpsWay" banner replaces "On this month" at the top of Home.**

  **Why:** the sponsor needed a visible slot. The first try, a card at the foot of the rail,
  sat below the fold on most screens. The "On this month" strip held the best position on the
  page for a line few readers acted on.

  **What:** in the app, `renderSpotlight()` in `app.js` now fills the `#spotlight` slot with the
  sponsor banner: label, FinOpsWay logo (`www/assets/finopsway.png`, the white wordmark on its own dark chip so it
  reads the same in both themes), one line saying what it is, linking to finopsway.com with UTM
  tags and `rel="sponsored"`. The rail foot in `index.html` is gone. The generated Databricks
  pages have no Home slot, so `render_rail()` in `build_badges.py` shows a `.sponsor` card at
  the rail foot instead of the old dot legend. Both fire a new `sponsor-click` event. The
  Snowflake rail keeps its legend, since FinOpsWay is a Databricks tool.

- **The rail's groups, order, and spacing now match the current Databricks console.**

  **Why:** the console regrouped its sidebar. It now has Analytics, Lakehouse, Data Engineering,
  and AI/ML, with sentence-case group labels and a wider break above each one. Our rail still
  showed the old SQL group, uppercase labels, and tighter gaps, so the homage named a console
  that no longer exists.

  **What:** `NAV` in `app.js` replaces the SQL group with Analytics (Dashboards, Genie Agents,
  Alerts, Visual Data Prep) and Lakehouse (SQL Editor, Queries, Query History, SQL Warehouses);
  Data Engineering keeps Runs and Data Ingestion. The "Unity Gateway" section is labelled
  "AI Gateway", as the console labels it; its ids are unchanged. Apps and Training stay, though
  the console rail does not show them, because their entries need a section to be reachable
  from. `.nav-group-label` in `styles.css` is now sentence case at 12px, and `.nav-item` rows are 28px on a 29px pitch at 13px (the icon wrapper was adding about 5px to every row), with the console's
  gaps. No ids moved between sections, so nothing changes for anyone adding an entry.

- **The About page now reaches the authors sooner.**

  **Why:** seven stacked text sections made the author cards feel buried below a long
  introductory page.

  **What:** the About page now uses one short lead plus compact sections for the catalog,
  sourcing, and corrections. The guides, quiz, RSS, Snowflake edition, and other links remain
  available through the existing site navigation.

### Added
- **Two new cards and one GA from the news of November 26 to December 4: OPTIMIZE EXTENDED,
  Lakewatch investigations, and External knowledge sources leaving Beta.**

  **Why:** a refresh of the release-notes mirror brought in the first December platform notes,
  19 November notes that were backfilled after our last check (dated November 7 to 30), one new
  block each on the AI/BI and Unity Gateway notes, and 18 new blog posts. Two named things with
  their own doc pages had no card: `OPTIMIZE table_name EXTENDED` (Beta, November 16), which
  picks clustering keys on demand, and Lakewatch investigations (Experimental, December 1),
  which replaced the "Triage with Genie" button on alerts. External knowledge sources went GA on
  December 3 and its setup changed (no Power BI job task, a per-connection switch instead of the
  Previews page), but the card still said Beta. `ai_decide` went GA on November 24 and searching
  for it found nothing. Everything else in the window changed no name and stays with its card:
  REPLACE USING flows GA, files in volumes for Genie Agents GA, subagents in Genie Agents (Beta),
  publishing metric views to Power BI (Beta), Data Storage in Governance Hub (Beta), GitHub
  Copilot subscriptions in Unity Gateway, device-code login in the CLI (Beta), Excel Add-in
  templates, a dozen Lakeflow Designer notes, and the Claude Sonnet 4.5 retirement notice.

  **What:** new `active` cards `optimize-extended` (Beta, November 2026) and
  `lakewatch-investigations` (introduced December 2026; no `releases`, because Experimental is
  not one of the four maturity stages, and the limitation says so). Both are wired into `NAV`
  under Catalog. `external-knowledge-sources` now has a `ga` stage for December 2026, a status
  link to the GA note, and limitations rewritten from the current page. `ai-functions` gains the
  `ai_decide` alias and a link to its GA note. Three things were looked at and left out on
  purpose. The Unity Gateway docs now title the service-policy pages "Guardrails for AI
  services", but the same pages say a service policy is how you enforce a guardrail and the
  preview is still called Unity Gateway Service Policies, so this is not recorded as a rename.
  Query Performance Insights is called GA in a November 30 blog post, but no release note dates
  its launch, so it has no card yet. Marketplace skills, incremental rewind for pipelines, and
  query-time joins for metric views are blog-only features of things that already have cards.

### Fixed
- **35 citations on 23 cards pointed at text that is no longer on the page, and several of
  them hid a claim that had stopped being true.**

  **Why:** `check_anchors.py` on the 80 cards that cite a page the refresh changed found 35 dead
  quotes. Most were rewording, but some were real changes. The AI Functions runtime cutoff moved
  from January 2027 to February 1, 2027. Discover subdomains now nest five levels deep, not one.
  Genie Migrate now has four stages and covers three of them, with data validation in Beta. The
  Agent Runtime page no longer states the 1 to 5 instance range itself and points to Databricks
  Apps horizontal scaling. AI Runtime added the RTX PRO 6000 accelerator. Unity Catalog wikis
  now cover views, materialized views, and metric views as well as tables. The Genie Agent MCP
  server can now continue a conversation if you pass back the `conversation_id`. The Unity
  Catalog secrets page dropped its SQL warehouse rules and now states UDF requirements
  (environment version 6, Databricks Runtime 19). The MySQL gateway-based connector is closed
  to new customers. The September note "Shared Serverless for Git Folders is in Beta" was
  reworded to "Shared Serverless is in Beta".

  **What:** new quotes, and where needed new wording, on `agent-mode`, `agent-runtime`,
  `ai-function-tasks-for-jobs`, `ai-functions`, `ai-runtime`, `declarative-feature-engineering`,
  `discover`, `external-knowledge-sources`, `files-api-3-0`, `genie-agent-mcp-server`,
  `genie-migrate`, `genie-one`, `genie-search`, `git-folder-serverless`, `shared-serverless`,
  `model-services`, `unity-gateway`, `mysql-connector`, `secrets-in-unity-catalog`,
  `unity-ai-gateway`, `unity-catalog-skills`, `unity-gateway-skills`, and `unity-catalog-wikis`.
  Each has `verified` set to today, and the `status` or `limitations` date moved where that
  field was rechecked. The model service limits and the GovCloud note moved to the
  `create-model-services` page, and the Genie One compliance note moved to `enable-genie-one`,
  so those links changed page as well as quote. All 82 cards now pass `check_anchors.py`. A full
  sweep of every card still reports 96 dead quotes on about 50 cards outside this window and on
  one guide. They are not fixed here and need their own pass.

## 2026-11-26

### Added
- **The agentic code converter became Genie Migrate and nothing here said so: one rename and
  ten new cards from November 13-26.**

  **Why:** a refresh of the release-notes mirror brought in about 60 new platform notes, new
  blocks on the AI/BI, Lakebase, and Unity Gateway notes, and 34 new blog posts. The biggest
  miss was a rename. Databricks reworded its October 15 note to "Genie Migrate, formerly the
  agentic code converter", moved the doc to `/migration/genie-migrate/`, and published a GA
  launch blog on November 12. The card still called the old name `active`, and someone
  searching "Genie Migrate" found nothing. Ten other named things with their own doc pages had
  no card: Genie Migrate for Serverless (Beta, a different agent that moves jobs from classic to
  serverless compute), Artifact Registry (GA November 23), Unity Gateway Insights (Beta), Impact
  analysis in Unity Catalog lineage (Beta), Efficient Column Updates (Beta), the Lakebase
  streaming sink (GA), scope modifiers (GA), serverless rate limits (Beta), the table metrics
  history system table (GA), and Lakebase migrations (Beta). The PostgreSQL integrated CDC
  pipeline (Beta) is a second shape of a connector that already has a card, the same way the
  MySQL one was handled. Everything else in the window changed no name: model arrivals and
  retirements on Unity Gateway, OpenSharing token and URL changes, GA for statement timeouts,
  outbound IPs, system table retention, metric view parameters, and MCP tools in Genie Agents,
  Postgres 19 on Lakebase, and the new `VARIANT` functions.

  **What:** new `active` card `genie-migrate` (from November 2026, Beta July, GA October), and
  `agentic-code-converter` is now `renamed` and points at it, so the chain reads Lakebridge
  Agentic Converter -> Agentic code converter -> Genie Migrate. The rename date is November
  2026 because the launch blog is the earliest dated use of the name we can cite; the October
  note was reworded after our October 20 check, so the true date could be late October. New
  `active` cards: `genie-migrate-for-serverless`, `artifact-registry`, `unity-gateway-insights`,
  `impact-analysis`, `efficient-column-updates`, `lakebase-streaming-sink`, `scope-modifiers`,
  `serverless-rate-limits`, `table-metrics-history-system-table`, and `lakebase-migrations`.
  `artifact-registry` has `introducedAt` October 2026, the earliest dated mention found (a
  Databricks blog); it has no release note before GA. `scope-modifiers` and
  `table-metrics-history-system-table` first appear in the release notes at GA, so their
  `introducedAt` is that note and an earlier preview may exist. `lakebase-streaming-sink` is
  dated from a November 3 note about its merge strategies, two weeks before the GA note.
  `postgresql-connector` now mentions the integrated CDC pipeline and links its note and doc.
  All eleven new ids are wired into `NAV` (Workspace, Compute, Unity Gateway, Catalog).

### Fixed
- **Twelve citations on five cards pointed at text that is no longer on the page, and three
  cards showed an old maturity stage.**

  **Why:** `check_anchors.py` on the cards the news touched found 12 dead quotes. The Genie
  Migrate rename rewrote the pages behind `agentic-code-converter` and
  `lakebridge-agentic-converter`. Genie Code CLI went GA on November 18 and its billing changed:
  the card said it was not billed under Genie pricing and used GPT 5.6 during Beta, and both
  are no longer true. The Genie One desktop app went GA on Windows on November 26, but the card
  said Windows was still in Beta. LTAP Direct Writes went GA on November 18, and Lakewatch has
  been in Beta since November 9 while its card still said Private Preview.

  **What:** `genie-code-cli` gets a `ga` stage, two rewritten facts, and limitations taken from
  the page's current list. `ltap-direct-writes` gets a `ga` stage and a live status link.
  `lakewatch` gets a `beta` stage, a status link to its new docs, and two links.
  `genie-one-desktop-app` drops the "Windows is in Beta" limitation. `agentic-code-converter`
  loses its `limitations` (the 300-file cap is gone; the current limits are on `genie-migrate`)
  and its "migration project" alias, which moved to the new card.
  `lakebridge-agentic-converter` cites the July release note where its old page title used to
  be. `verified` is today on all six. `check_anchors.py` confirms all 206 URLs and quotes across
  the eighteen touched cards.

## 2026-11-19

### Changed
- **The "Authors" button is now a `?` icon, and the page behind it is an About page.**

  **Why:** the top bar had one text button among icons, and it led to a page that only showed
  two author cards. A first-time visitor had no place that said what the site is, why its
  entries can be trusted, or how to report a mistake. "Who made this" is one part of that
  answer, not the whole of it.

  **What:** `www/authors/` moved to `www/about/` and was rewritten in short, plain
  sentences. It opens with why the site exists,
  then answers eight questions: why a name matters, what is here, why to trust it, what is
  made up, what else is here, whether it is official, how to fix a mistake, and who makes it
  (the same two author cards). The top bar link is an `icon-btn` with id `about-top`
  in both `www/index.html` and `TOPBAR` in `build_badges.py`; the `.authors-button` style is
  gone. `build_entries.py` now refreshes the `about-*` chrome markers
  (`refresh_about_chrome`) and lists `/about/` in the sitemap. `/authors/` stays as a redirect
  stub so old links still work. Docs: `docs/reference/frontend.md` and
  `docs/reference/generated-output.md`.

- **The top bar is now as wide as the page content.**

  **Why:** the search box started left of the content and the icons ended wherever they
  happened to fit, so the header and the page under it had different edges. On a wide screen
  the icons ran past the content's right edge.

  **What:** `.topbar` in `www/styles.css` uses the same box as `.content` (940px wide, 32px
  gutters), and `.topsearch` lost its 522px cap so it fills the space between the two edges.
  On phones the bar uses the content's 18px gutter. The `?` About icon moved to the far right,
  after the theme toggle, in both `www/index.html` and `TOPBAR` in `build_badges.py`.

### Fixed
- **A failed Pages deploy could not be re-run.**

  **Why:** GitHub Pages answered one deploy with a 502. Re-running the job uploaded a second
  artifact named `github-pages` into the same run, and `deploy-pages` stops when it finds two
  with that name. Every further re-run added one more, so the run could never go green.

  **What:** `.github/workflows/static.yml` names the artifact
  `github-pages-<run attempt>` and passes the same name to `deploy-pages` as `artifact_name`.
  Each attempt now has its own artifact, so "Re-run failed jobs" works.

- **The random-entry button took seconds to pick.**

  **Why:** the "suspense" before the pick ran one tick per 0.7 rows on the page. That was a
  short beat when the list had 30 entries. With over 300 it was more than 200 ticks, and each
  tick walked every row to clear the highlight, so a click meant a long wait.

  **What:** `roulette()` in `www/app.js` now runs a fixed 8 ticks (about half a second in
  all) and clears only the one row it lit, not every row.

## 2026-11-16

### Added
- **Pipeline flows became a Unity Catalog securable on November 12, and nothing here said so:
  `flows-in-unity-catalog`.**

  **Why:** a refresh of the release-notes mirror showed the November page had two items the
  November 13 sweep did not cover. "Flows are securable objects in Unity Catalog (Beta)" adds a
  new securable type with its own doc page and five new privilege names (`READ FLOW`,
  `REFRESH FLOW`, `WRITE FLOW`, `CREATE FLOW`, plus `MANAGE`). Someone searching "WRITE FLOW" or
  "flow securable" found nothing. The other item, AI Function task support in Declarative
  Automation Bundles (Beta, November 13), changes no name, but the card for that task did not
  mention bundles at all. Everything else new in the window changed no name: Postgres 18.7,
  17.12, and 16.16 on Lakebase, links opening in the Genie mobile app, scheduled tasks emailing
  other users, the Connectors section in Genie Agent settings, and the dashboard pivot-table
  fixes. Two new blog posts were mirrored (a Spark vs Flink explainer and a guide to skills in
  Genie One); neither names anything new.

  **What:** one new `active` entry, `flows-in-unity-catalog` (Data governance, Beta November
  2026), wired into both the Catalog and the Jobs & Pipelines sections. No `limitations`,
  because the page lists none. `ai-function-tasks-for-jobs` gets a link to the bundle
  `ai_function_task` reference and `verified` bumped to today. `check_anchors.py` confirms all
  20 URLs and quotes across the two cards.

### Changed
- **One RSS feed per vendor: Snowflake moved out of `feed.xml` into `feed.snowflake.xml`.**

  **Why:** `feed.xml` carried every vendor's entries, so people who subscribed for Databricks
  renames started getting Snowflake ones too, in a feed the subscribe page still describes as
  Databricks. And a Snowflake reader had no feed of their own: the Snowflake hub's pages
  advertised the mixed feed.

  **What:** `build_entries.py` now writes one feed per vendor folder. `feed.xml` keeps its URL
  and is Databricks only, plus the `[Guide]` items (existing subscribers are not moved). Every
  other vendor gets `feed.<vendor>.xml`, so Snowflake is at `/feed.snowflake.xml` with its own
  title, description, and a channel link to `/snowflake/`; guides are not repeated there. Each
  generated page's `<link rel="alternate">` now points at its own vendor's feed (`HEAD` takes a
  `feed_link` value; `feed_name()`, `feed_title()`, and `feed_link()` derive everything from the
  vendor, so a new `kb/<vendor>/` folder gets a feed with no code change). `index.html`'s feed
  title is Databricks only again, the subscribe page links the Snowflake feed, and
  `/www/feed.*.xml` is gitignored. Docs updated: `AGENTS.md`, `docs/reference/scripts.md`,
  `docs/reference/generated-output.md`, `docs/explanation/the-seo-layer.md`.

## 2026-11-13

### Added
- **November 10-13 put Genie One on the desktop, in the browser's new tab, and inside other
  vendors' chat apps: four new cards.**

  **Why:** a refresh of the release-notes mirror found the November pages had grown again
  (November 10-13 on the platform notes, a November 12 block on the AI/BI notes, and a run of
  November 11 launch blogs). Four named things had no card. The Genie One desktop app has been in
  Beta on macOS since August and was never carded; it went GA on macOS and Beta on Windows this
  week. The Genie One Chrome extension and Artifacts in Genie One (slide decks included) are new
  Beta features with their own doc pages. The Databricks Genie plugins for ChatGPT, Claude, and
  Grok Bot/Cursor have three release notes and a launch blog - someone searching "Genie plugin"
  or "Genie connector" found nothing. Everything else in the window changed no name: OAuth
  on-behalf-of for service principals going GA, Python service policies, ABAC DENY on AI
  securables, budget webhooks, bring-your-own ChatGPT subscription, GitHub Copilot through Unity
  Gateway, the Auto access mode default for jobs compute, and the Gemini model churn (models
  aren't carded here).

  **What:** four new `active` entries in AI / BI, all wired into the Genie Agents section:
  `genie-one-desktop-app` (Beta August 2026, GA November - the GA is macOS only, and the
  limitations say the Windows app is still Beta), `genie-one-chrome-extension` (Beta November
  2026), `artifacts-in-genie-one` (Beta November 2026, with "Slides in Genie One" as an alias
  because slides are one type of artifact and share its preview), and `databricks-genie-plugins`
  (November 2026, no `releases` because the notes give no maturity stage). Each carries the
  limitations from its own page except the plugins, whose page lists none.

- **A script to download a Chrome Web Store extension: `scripts/fetch_extension.py`.**

  **Why:** the Genie One Chrome extension is the first thing tracked here that ships as a store
  package, not a docs page. The docs describe it; the package says what it really asks the browser
  for. There was no way to get that package without installing the extension.

  **What:** `python scripts/fetch_extension.py <store URL or id>` saves the `.crx`, a plain `.zip`
  with the CRX header stripped, and the unpacked files under `reference/extensions/<id>/`
  (gitignored, like the rest of the mirror), then prints the manifest's name, version, and
  permissions. Standard library only, and nothing downloaded is run. Documented in
  `docs/reference/scripts.md`, `docs/reference/generated-output.md`, and `AGENTS.md`.

### Fixed
- **Three cards were a maturity stage behind, and the docs had rewritten most of their quotes.**

  **Why:** Genie ZeroOps went from Private Preview to Beta on November 12, Pages went GA on
  November 11, and standalone pipelines on serverless general compute went GA the same day. All
  three cards still showed the old stage. The pages behind them had also been reworded: every
  ZeroOps fact quoted a sentence that is no longer there, two Pages quotes were gone (the "stored
  in plain text" warning now says the data is encrypted with Databricks-managed keys), and the
  standalone pipelines docs moved from `/ldp/dbsql/` to `/sql/mv-st/`.

  **What:** `genie-zeroops` gets a `beta` November 2026 stage, three new facts from the live page,
  and limitations rewritten to what the page now lists (sharing with up to 25 individual users is
  new; the "no production sandbox" line is gone). Its Private Preview stage now cites the launch
  blog, since the docs page no longer says Private Preview. `pages` gets a `ga` stage, two
  re-sourced facts, and limitations that add the compliance-profile and GovCloud rules and drop
  the Beta gate. `standalone-pipelines` gets a `ga` stage and its links repointed to the new
  paths. `status.date`, `limitations.date`, and `verified` bumped to today on all three.

- **`genie-one-mcp-server` gave the wrong date for the Beta endpoint's shutdown.**

  **Why:** the card said `/api/2.0/mcp/genie` would be sunset on October 31, 2026. The live page
  now says it reaches end of life on November 30, 2026, so the card was telling people the
  endpoint was already dead. The `status.link` quote ("is generally available") had also dropped
  off the page.

  **What:** the fact and the limitations now say November 30, 2026, and `status.link` points at
  the September GA release note. `check_anchors.py` confirms all 95 URLs and quotes across the
  eight touched cards.

## 2026-11-10

### Added
- **November 9 was a Genie GA day: Genie Search gets a card, and so do the Genie apps for
  Slack and Microsoft Teams.**

  **Why:** a refresh of the release-notes mirror found the November page had grown again
  (November 5-9 on the platform notes, plus matching Unity Gateway and AI/BI items). Four things
  went generally available on November 9, and three of them had no card. Genie Search is a named
  Genie Ontology component with its own doc page that indexes Google Drive, Jira, Confluence, and
  Workday for Genie One - someone searching "Genie Search" or "Confluence" found nothing. The
  Slack and Teams apps had been living as a single fact on `genie-agents` since July; now that
  each has a full Beta/Preview/GA timeline and its own limitations page, a fact can't carry
  them. Everything else in the window changed no name: UNDROP VOLUME, date arithmetic in Lakeflow
  Jobs parameters, Claude desktop provisioning through Unity Gateway, the Smart Routing change,
  UCDataset for AI Runtime, and the GLM 5.2 retirement (models aren't carded here).

  **What:** three new `active` entries in AI / BI, all wired into the Genie Agents section:
  `genie-search` (GA November 2026, first and only release-note appearance, so `introducedAt` is
  the GA month; limitations from the page's own list - GovCloud, Genie One only, no exclusions, no
  API, one geo per account, Cloud-only Jira and Confluence), `databricks-genie-app-for-slack`
  (Public Preview June 2026, GA November) and `databricks-genie-app-in-microsoft-teams` (Beta
  June, Public Preview July, GA November), each with the limitations and the odd regional detail
  from its own page (the central services run in us-west-2 and East US 2 regardless of your
  workspace). `check_anchors.py` confirms all 53 URLs and quotes across the four touched cards.

### Fixed
- **`genie-ontology` still said Public Preview, and its definition quote had rotted.**

  **Why:** Genie Ontology went GA on November 9, so the card's `limitations` opener ("Still
  Public Preview") was wrong, and the preview pill was stale. Separately, the live page now opens
  "gives AI agents a business-aware map" rather than "gives the Genie family of AI experiences",
  so the `what.link` text fragment no longer matched - a card that looked sourced and wasn't.

  **What:** added a `ga` November 2026 stage, repointed `status.link` at the GA release note,
  rewrote `what` to the page's current wording (modeled knowledge from Unity Catalog semantics
  plus learned knowledge from assets and usage), reworded `limitations` to the two things the page
  still says (snippets follow Unity Catalog permissions, except External knowledge source
  snippets which are account-wide; curation is free for now), added the GA note under `links`,
  and bumped `status.date`, `limitations.date`, and `verified` to today.

## 2026-11-09

### Added
- **Two new November items get cards: Unity Catalog wikis and External knowledge sources.**

  **Why:** a refresh of the release-notes mirror found the November page had grown past the
  November 1-4 sweep (November 5-9). Two of the new items are named features with their own doc
  pages: a wiki is a new kind of Unity Catalog object a team will search for by name, and External
  knowledge sources is the first time Genie reads definitions out of another vendor's BI tool. A
  reader searching "wiki" or "Power BI" found nothing about either.

  **What:** `unity-catalog-wikis` (Data governance, Catalog section) and
  `external-knowledge-sources` (AI / BI, Genie Agents section). Both `active`, Beta from 2026-11,
  with limitations taken from each page's own lists (tables only and one wiki per table; Power BI
  only, no compliance security profile, snippets visible account-wide). The rest of the window
  (metastore restore, JDBC drivers from Maven, partner platforms in ingress policies, metric view
  listings GA, DeepSeek V4 Flash retired, Kimi K3.1 Pro, jobs compute defaulting to Auto, Genie
  traces in the unified trace table) changed no name and needed no new card; models are not
  carded here.

### Fixed
- **The SSH tunnel card cited a sentence the doc no longer has, and two cards missed November
  changes to their own feature.**

  **Why:** `ssh-tunnel` claimed the docs warn that the IDE extension and the tunnel "are not yet
  compatible". That sentence is gone from the live page, so the fact and the matching limitation
  were unsourced. `ai-functions` still gave Databricks Runtime 15.4 LTS as the only requirement,
  although from January 2027 SQL calls below 17.3 LTS will error. `unity-gateway-skills` did not
  know skills can now be published from GitHub.

  **What:** `ssh-tunnel` swaps the dead fact for the November 5 addition (Claude Code and Codex run
  in the tunnel, authenticating with the SSH session's credentials), drops the IDE-extension
  limitation and adds the ones the page lists now (no launch from another remote environment or
  Docker; CLI 1.23.0 or above for agents, whose home directory is lost when serverless compute
  shuts down). `ai-functions` limitations carry the January 2027 runtime change with the REST API
  and `ai_similarity` exempt. `unity-gateway-skills` gets a GitHub Action fact (the folder name,
  not `SKILL.md`, sets the identifier; the examples reference the action at `main`). All three
  re-verified today with a release-note link added, and the `ssh-tunnel` description is re-anchored to a sentence the page still has (its old intro quote had gone too).

## 2026-11-05

### Added
- **Four new November items get cards: the Okta connector, AI Function tasks for jobs, job
  completion triggers, and managed warehouse for MLflow.**

  **Why:** a refresh of the release-notes mirror found the first November page (November 1-4).
  We card every connector, and the other three are new capabilities with their own doc pages. A
  reader searching "Okta" found only the System Logs connector, which ingests a different thing.

  **What:** `okta-connector` (Data engineering, Data Ingestion), `ai-function-tasks-for-jobs`
  (AI / ML) and `job-completion-triggers` (Data engineering), both in Jobs & Pipelines, and
  `managed-warehouse-for-mlflow` (AI / ML, Agents, next to `mlflow-tracing`). All `active`, Beta
  from 2026-11, with limitations taken from each page's own tables and lists. The rest of the
  window (Lakehouse//RT access control, Lakebase merge strategies, Zerobus default storage GA, a
  JDBC patch release, AI Functions in Unity Gateway budgets, Genie Agents volume files) changed no
  name and needed no new card.

### Fixed
- **Three cards stated limits that November removed: Unity Catalog secrets quotas and BROWSE, and
  Lakehouse//RT's lack of ABAC.**

  **Why:** on November 2 the secret quotas went up tenfold (1,000 per schema, 10,000 per
  metastore) and `BROWSE` started applying to secrets. On November 3 Lakehouse//RT began
  enforcing row filters, column masks and ABAC policies on reads. `secrets-in-unity-catalog`
  still said "BROWSE on a catalog doesn't apply" and "up to 100 per schema",
  `external-secrets-in-unity-catalog` repeated the old quotas, and `lakehouse-real-time` listed
  ABAC and the ADBC driver as unsupported. All four claims stopped being true this week.

  **What:** both secrets cards now give the new quotas as raisable defaults (the resource-limits
  page marks them not fixed), and the BROWSE line is gone. `lakehouse-real-time` limitations are
  rewritten from the live page: policies are enforced on reads but must be managed elsewhere, CDF
  reads of protected tables and ABAC on views are unsupported, connections must use the Statement
  Execution API (no Simba or Databricks ODBC; the OSS ODBC driver works), plus the network and
  function gaps. `check_anchors.py` passes for all seven touched cards (74 URLs, 0 dead).

## 2026-10-30

### Added
- **Three new Lakeflow Connect connectors get cards: QuickBooks, Xero, and Microsoft Graph Logs.**

  **Why:** a refresh of the release-notes mirror found three managed connectors shipped since the
  October 26 sweep (October 26, 29 and 30), and we card every connector. A reader searching
  "QuickBooks", "Xero" or "Defender XDR" found nothing.

  **What:** `quickbooks-connector`, `xero-connector` and `microsoft-graph-logs-connector`, all
  `active`, Beta from 2026-10, Data engineering, in the Data Ingestion section. Limitations come
  from each connector page's feature and authentication tables: the two accounting connectors are
  OAuth U2M only with SCD Type 2 on part of their tables (14 of 37, 15 of 23); Graph Logs is
  OAuth M2M only with no SCD Type 2. The rest of the window (Unity Gateway usage dashboard and
  spend APIs, several GAs of sub-features, dashboard relationships GA, a new model) changed no
  name and needed no card.

### Fixed
- **`real-time-mode` pointed at three quotes that no longer exist, and its limitations said
  Lakeflow pipelines can't run it - the week real-time mode went GA in Lakeflow pipelines.**

  **Why:** the real-time mode concepts page was rewritten on October 13 and the setup page on
  October 19, so the card's description, status and limitations links all highlighted nothing.
  The limitations line ("Lakeflow pipelines and serverless clusters are not supported") is gone
  from the setup page, which now sends serverless users to real-time mode in Lakeflow pipelines,
  and the October 29 blog announced that path GA on classic and serverless compute. Left alone,
  the card stated a hard limit that is no longer true.

  **What:** `what` re-quotes the concepts page's new opening ("up to 100x faster than micro-batch
  mode") and `status` its new usage line. `limitations` is rewritten from the live setup and
  reference pages: the classic-compute requirements now apply to direct Structured Streaming
  queries, with serverless routed through Lakeflow pipelines; claims that could not be re-found
  on the reference page were dropped rather than kept. The SDP GA blog joins `links`.
  `check_anchors.py` passes for all four touched cards (47 URLs, 0 dead).

## 2026-10-26

### Added
- **Git Folder Serverless is now Shared Serverless, and the four other new items since the
  October 22 sweep get cards.**

  **Why:** a refresh of the release-notes mirror turned up a rename the docs never call a rename.
  On October 22 the Git Folder Serverless page was retitled "Use Shared Serverless for Git folders
  and bundles", gained bundle support, and the September 2 release note was reworded after the
  fact to read "Shared Serverless for Git Folders is in Beta". No live official sentence uses the
  old name any more. Only the URL slug and a screenshot filename still do. So the card's own
  quotes had quietly stopped matching anything. The same refresh found four October 22-23 items
  with no card: two Lakeflow Connect connectors (we card every connector), Files API 3.0, and
  DataFrame caching on serverless.

  **What:** new `shared-serverless` (`active`, Beta since 2026-09, `from` 2026-10, Developer
  experience, Workspace section). It takes the umbrella name plus the two console labels and the
  Project-Scoped Shared Compute preview toggle as aliases. `git-folder-serverless` becomes
  `renamed` (2026-09 to 2026-10, `successorId` `shared-serverless`). Its dead quotes are re-pointed
  at text that still exists, and it gains a fact about where the old name survives. The rename
  month is the earliest dated use of the new name (the October 22 bundles note). The exact day of
  the docs rename can't be pinned down, because the September note was reworded with no date.
  Also new, all Beta from 2026-10 unless noted: `google-analytics-aggregated-connector` and
  `box-audit-logs-connector` (Data Ingestion), `files-api-3-0` (Catalog, next to Volumes; the
  version is the card, since no official page dates the original Files API), and
  `dataframe-caching-on-serverless-compute` (Public Preview, Compute). `check_anchors.py`
  passes for all six (63 URLs, 0 dead).

## 2026-10-22

### Changed
- **AI Runtime is now marked GA, and two of its citations that a docs rewrite broke point at real
  text again.**

  **Why:** a refresh of the release-notes mirror found one new item since the October 20 sweep
  that changes a card: the October 21 blog post "AI Runtime is Generally Available". The card still
  showed Public Preview as its current stage. The same refresh showed the AI Runtime overview page
  was rewritten on October 20, and the quotes behind the card's description and status no longer
  exist on it, so both links looked sourced but highlighted nothing.

  **What:** `ai-runtime` gets a `ga` stage (2026-10, cited to the blog, since the release notes do
  not list the GA yet). `what.link` and `status.link` now quote the overview's new opening line,
  "AI Runtime is serverless GPU compute on Databricks for deep learning workloads". The limitations
  were re-read from the live page and still match. The other new items (three Lakeflow Connect
  connectors on October 20, already carded, and a Jailbreak guardrail option for MCP tool calls in
  Unity Gateway on October 21) needed no new card.

## 2026-10-20

### Added
- **Lakebase Insights gets a card, with its former name Lakebase Advanced Postgres Telemetry.**

  **Why:** the October 19 Lakebase release note says the Insights preview "was previously named
  Lakebase Advanced Postgres Telemetry". Neither name had a card, so a search for either found
  nothing, and the rename itself was invisible.

  **What:** `lakebase-insights` (`active`, Beta since 2026-07, `from` 2026-10) and
  `lakebase-advanced-postgres-telemetry` (`renamed`, 2026-07 to 2026-10, `successorId`
  `lakebase-insights`), both Data engineering and in the Compute section. Beta dates from the
  July 24 Lakebase note that first shipped Insights; the old name appears only in the October one.

- **Every Lakeflow Connect connector with a dated launch gets its own card: 64 connectors and three
  connector types, all under Data Ingestion.**

  **Why:** Lakeflow Connect had one card, while the docs list over 70 managed connectors by name. Most
  of them shipped in 2026, and the gap report had kept them as one long line nobody could search. A
  reader who typed "Jira" or "Salesforce" found nothing.

  **What:** one `active` card per connector (Data engineering), each with its stages from the release
  notes (51 Beta, 13 GA, 2 Public Preview), 1-3 facts and limits from the live connector and limits
  pages. Plus `query-based-connectors`, `community-connectors` and `custom-connectors`. The cards sit
  in the Data Ingestion rail item, which is where the console lists them, and `lakeflow-connect`
  moved there from Jobs & Pipelines so the framework sits with its connectors. No renames turned up:
  Salesforce, Workday Reports and Google Analytics Raw Data kept their names, and the MySQL
  integrated CDC pipeline is a second architecture, recorded as a fact on `mysql-connector`. Left
  out because no official source dates their launch: Kafka, Oracle (integrated CDC), LinkedIn Ads,
  Marketo and OneDrive.

### Changed
- **Query tags and the agentic code converter are now marked GA, and AI Runtime records its
  package swap.**

  **Why:** a lifecycle check of every card against the release notes since January 2025 found
  two cards still showing a preview stage after their GA, and one deprecation with nowhere to
  sit.

  **What:** `query-tags` gets a `ga` stage (2026-09, September 30 note), Lakehouse//RT compute in
  its description and limits, and a definition quote the docs reworded. `agentic-code-converter`
  gets a `ga` stage (2026-10, October 15 note, SQL target only; Notebooks stays Beta) and limits
  re-read from the live page (the 1,000-line cap is gone). `ai-runtime` gets a fact: the
  `serverless_gpu` package is deprecated, replaced by the AI Runtime SDK (`databricks-sdk-air`) in
  GPU environment version 6, with support ending in version 7.

## 2026-10-14

### Added
- **LTAP's building blocks get their own cards: synced tables, Register Lakebase in Unity Catalog,
  LTAP Direct Writes, and Lakebase Change Data Feed (formerly Lakehouse sync).**

  **Why:** the LTAP overview says plainly that "LTAP is an architecture, not a single feature",
  and that "You implement LTAP by combining the capabilities" it lists. The data had a card for the
  architecture but cards for only one of its parts (Lakehouse Real-Time). So a reader who searched
  for the parts they actually turn on found nothing. While checking, the Lakebase release notes
  showed that the CDC feature shipped in March 2026 as "Lakehouse sync (Beta)" and was called
  Lakebase Change Data Feed by its May 2026 Public Preview, so that is a rename.

  **What:** four `active` cards and one `renamed` card. `synced-tables` (Data engineering) and
  `register-lakebase-in-unity-catalog` (Data governance) both have `introducedAt` 2025-06, from
  the Lakebase Public Preview blog. Their status comes from the LTAP capability table, which marks
  both GA. Neither capability page gives a GA date, so `releases` is left out. `ltap-direct-writes`
  is `beta` from 2026-08 (August 25 release note). The `lakehouse-sync` (2026-03, Beta) card links
  to `lakebase-change-data-feed` (2026-05, Public Preview). No doc dates the rename itself, so
  `to` uses the first dated use of the new name. The LTAP card is still the umbrella entry. Its
  description now leads with "an architecture, not a feature" and says which capability fits
  which write direction. All six are in the Compute rail section, and `check_anchors.py` passes
  for all of them.

- **New card: Supervisor API, `retired` on September 30, 2026.**

  **Why:** the Legacy agent offerings page (updated October 13, 2026) lists "Supervisor API
  (deprecated)", and its own page now says it "reached end of life on September 30, 2026. It is no
  longer available." Nothing in the data covered it, so a reader looking for it found nothing.

  **What:** `supervisor-api` is `retired`, with a `beta` stage from the April 2026 release note,
  `removedAt` 2026-09, `successorId: agent-bricks-cli`, three facts, and its documented limitations
  written in the past tense. No release note or doc gives the day it was first marked deprecated, so
  `deprecatedAt` uses the end-of-life month (2026-09) rather than a guessed earlier date. Wired into
  the Agents rail section.

- **New card: Agent Runtime, the serverless home for code agents.**

  **Why:** the October 5, 2026 release note introduced Agent Runtime alongside `DurableAgentServer`,
  and the Legacy page now names it as where new code agents run. Two legacy calls in this update
  point to it, so it needed a card of its own.

  **What:** `agent-runtime` is an `active` feature in `AI / ML`, `introducedAt` 2026-10 from the
  October note. The docs page shows no release stage, so `releases` is omitted. Facts and
  `limitations` come from the page (each deployment is an app, 1 to 5 instances, the agent server
  cannot be changed after deploy). Wired into the Agents rail section.

### Changed
- **Custom Agents is now `legacy`.**

  **Why:** the card's own source page is now titled "Run agents on Databricks Apps using the legacy
  agent server", and the October 5 release note put the MLflow `AgentServer` and agents deployed to
  Model Serving (the card's two deployment paths) into the Legacy section. The `/agents/` landing
  page no longer uses the name "Custom Agents" at all, and its `what.link` quote had gone dead.

  **What:** `custom-agents` gets `status.value: legacy`, `deprecatedAt` 2026-10, `successorId:
  agent-bricks-cli`, and a `replacement` naming the CLI, `DurableAgentServer` and Agent Runtime.
  `what.link` and one fact were re-sourced, and `prediction` was dropped.

- **AI Playground stays `active`, but its agent-building part is noted as legacy.**

  **Why:** the Legacy page lists AI Playground, but the Playground page itself only says "Building
  agents in AI Playground is a legacy approach" and still describes the product as a chat
  environment for LLMs. Marking the whole card legacy would overstate what the docs say.

  **What:** the September 2024 agent-prototyping fact is replaced with one about that part going
  legacy, and a new `limitations` line and a Legacy page link say the same thing.

- **Managed agent memory notes that its first version is deprecated.**

  **Why:** the June 2026 Unity Catalog memory stores now have their own page, "Managed agent memory
  (legacy)", which says "This is an earlier version of the managed agent memory store and is
  deprecated." The current Lakebase-backed product is the same card, so this is a fact, not a status
  change.

  **What:** the "moved house" fact now ends with the deprecation and cites the legacy page, which
  is also added to `links`. All five cards in this group passed `check_anchors.py`.

- **Knowledge Assistant is now `legacy`, not `active`.**

  **Why:** the October 14 refresh of the reference copy turned up the October 12, 2026 release note
  "Knowledge Assistant and Supervisor Agent are now legacy". The card still said `active` from its
  August 20 check. The live Knowledge Assistant page now opens with "This is a legacy offering" and
  points new low-code agents at Genie Agents and new code agents at the Agent Bricks CLI. Its doc
  also moved from `/generative-ai/agent-bricks/` to `/agents/agent-bricks/`.

  **What:** `knowledge-assistant` now has `status.value: legacy`, `deprecatedAt` 2026-10 from the
  October release note, `successorId: genie-agents`, and a `replacement` naming both successors, the
  same shape as `supervisor-agent`. A third fact covers the move to legacy, links point at the new
  doc path, and the `prediction` field was dropped (deprecations do not carry one).

- **Supervisor Agent's legacy date now cites the release note that names it.**

  **Why:** its `deprecatedAt` pointed at the October 5 note, which only says agent offerings moved
  into a Legacy section and never names Supervisor Agent. The October 12 note says so outright.

  **What:** `deprecatedAt.link` and the matching `links` row now point at the October 12 note. The
  date (2026-10) is unchanged.

- **Declarative Feature Engineering (Feature Views) is now marked GA.**

  **Why:** the October 12, 2026 release note says "Feature Views are now generally available". The
  live page has also dropped its Public Preview banner, so the card's `status.link` quote no longer
  matched anything.

  **What:** a `ga` stage dated 2026-10 is appended to `releases`, `status.link` now quotes a sentence
  still on the page, and the October note is in `links`. The page now uses only the name "Feature
  Views", which may be a rename; that is left for a separate, sourced decision. Every citation on all
  three cards passed `check_anchors.py`.

## 2026-10-09

### Added
- **New card: Genie Code CLI, Genie Code's terminal agent, in Beta since October 6, 2026.**

  **Why:** the October 9 refresh of the reference copy turned up the October 6 release note "Genie
  Code CLI is in Beta". Nothing in the data covered it. The `genie-code` card is about the workspace
  assistant, and the docs say the CLI is a separate experience with its own tools, skills, and
  instructions. It is also billed differently: through Unity Gateway, not under Genie pricing. So it
  gets its own card instead of being folded into `genie-code`.

  **What:** `genie-code-cli` is an `active` feature in `AI / ML`, with `introducedAt` and a `beta`
  release stage both dated 2026-10 from the October release note. It has three facts (the model is
  chosen by Databricks, GPT 5.6 during Beta; billing goes through Unity Gateway, not Genie; it does
  not share tools or skills with workspace Genie Code) and `limitations` from the docs page. The
  aliases are `genie` (the command) and `genie-code-cli` (the GitHub repo). It is wired into the
  Genie Agents rail section next to `genie-code`. Every citation passed `check_anchors.py`.

### Changed
- **Discover is now marked GA.**

  **Why:** the October 9 refresh of the reference copy picked up the October 8, 2026 release note
  "The Discover page and domains are now GA". The card still showed Public Preview from its August 20
  check, so its maturity pill was out of date. The Discover and domains doc pages still mark some
  parts as Beta (Pages, account-scoped Discover, the domains REST API). Those are parts of the
  feature, so the release note's GA call is what the card now follows.

  **What:** `discover` gets a `ga` stage dated 2026-10 at the end of `releases`, a third fact about
  the GA, and the October release note in `links`. `status`, `limitations` and `verified` were
  re-checked against the live pages and moved to 2026-10-09. The 300-domain fixed limit is
  unchanged in the resource-limits page. Every citation passed `check_anchors.py`.

## 2026-10-07

### Changed
- **Supervisor Agent is now `legacy`, not `active` ([#11](https://github.com/aig/rebricked/issues/11)).**

  **Why:** issue #11 reported that Supervisor Agent is now a legacy offering. We did not take the
  issue's word for it and checked every claim against the live docs on both clouds. The Databricks
  (AWS) and Microsoft Learn "Legacy agent offerings" pages, both updated October 6, 2026, list
  Supervisor Agent and say legacy offerings "are no longer best practice for building agents", stay
  documented so existing agents can be maintained and migrated, and should not be used for new agents.
  (The issue quotes this as "building new agents", which is not the docs' wording.) The Supervisor
  Agent page itself now opens with "This is a legacy offering." The card still said `active` from its
  August 20 check, so it was wrong. The docs pages give no legacy date of their own. The October 5,
  2026 release note is what moved agent offerings into the new Legacy section, so the date is 2026-10.

  **What:** `supervisor-agent` now has `status.value: legacy`, with `deprecatedAt` 2026-10 (from the
  October release note), `successorId: genie-agents`, and a `replacement` that also names the Agent
  Bricks CLI for coordinating agents in code. Its `prediction` is gone, because deprecation cards do
  not carry one. The doc links now use the pages' new `/aws/en/agents/` path. The limitations were
  re-checked, a third fact was added, and both legacy pages were added to `links`. The
  `agent-bricks-multi-agent-supervisor` -> `supervisor-agent` rename chain is unchanged. Every citation
  passed `check_anchors.py`.

## 2026-10-06

### Added
- **Four new cards close the gaps found after the October 6 refresh of the reference copy: Agent
  Bricks CLI, Managed agent memory, Managed agent sessions, and Budgets.**

  **Why:** the gap report was last checked on September 27. Since then, the September notes had two
  launches with no card to attach them to: the Agent Bricks CLI (Beta, September 29, 2026) and managed
  agent memory and sessions (Beta, September 16, 2026). Managed agent memory had been an open row on the
  report since its first Beta on June 23, 2026, when it was described as Unity Catalog memory stores.
  The September note relaunched it next to sessions as a store built on Lakebase. Budgets had been the one open item on the
  report's "most worth adding" list. It has been on the release notes since its June 2024 Public Preview
  and reached GA on July 6, 2026, but only the budget *policy* cards existed, and those are a different
  feature.

  **What:** four `active` features, each with a sourced `releases` timeline. `agent-bricks-cli`
  (AI / ML, Beta 2026-09). `managed-agent-memory` (AI / ML, Beta 2026-06; the change from Unity Catalog
  to Lakebase storage is recorded as a fact) and `managed-agent-sessions` (AI / ML, Beta 2026-09). They
  are two cards because Databricks documents them as two products on two pages. `budgets` (Data governance, Public Preview 2024-06, GA 2026-07), with its documented limits:
  1,000 budgets per account, four alerts per budget, up to 24 hours of alert delay, and list prices
  only. All four ids are in `app.js` `NAV`: the three agent cards under AI/ML > Agents and `budgets`
  under Catalog, next to the budget-policy cards. `COVERAGE-GAPS.md` has a 2026-10-06 update-log
  entry. Every citation passed `check_anchors.py`.

## 2026-09-27

### Changed
- **The first full read of the Databricks blog back to 2013 added twenty cards and corrected
  twenty-one: seven platform names from Databricks Cloud to the Data + AI Platform, the missing first
  names of Repos, Jobs, Apps and AUTO CDC, four retirements, and a dozen dates the cards had wrong.**

  **Why:** six agents compared all 2,594 posts from 2013 to 2025 against the cards and found two kinds
  of gap. Names were missing from the front of chains, because each chain started where the release
  notes started (2018) or where the current name did: Repos began at its 2021 GA instead of its 2020
  preview as Databricks Projects, Lakeflow Jobs had no card for the 2015 "Jobs" it was renamed from, and
  the platform itself had no card at all. And dates were wrong. The SQL endpoint rename was dated 2023
  when the Databricks SQL release notes log it on June 23, 2022, and Liquid clustering's preview and GA
  both cited *Automatic* liquid clustering from 2025 instead of its own 2023 preview and 2024 GA. The
  scan also showed why the blog cannot be quoted for old names: Databricks has rewritten old posts to use
  current names (626 posts now say "Data + AI Platform"), and only URL slugs keep the originals. So every
  name and date here was taken from docs, release notes or press releases, not from blog text.

  **What:** new rename chains:
  - `databricks-cloud` -> `databricks` -> `databricks-unified-analytics-platform` ->
    `databricks-unified-data-analytics-platform` -> `databricks-lakehouse-platform` ->
    `databricks-data-intelligence-platform` -> `databricks-data-ai-platform`, from press releases and the
    "What is Databricks?" page. This reverses the July 2026 note below that excluded Lakehouse Platform ->
    Data Intelligence Platform as a repositioning. The last link is dated to the year only (2026), because
    no announcement exists.
  - `databricks-projects` -> `databricks-repos`, `databricks-jobs` -> `lakeflow-jobs` (the June 2025 note:
    "The product known as Databricks Jobs is now Lakeflow Jobs"), `standard-clusters` ->
    `no-isolation-shared-access-mode`, `apply-changes` -> `auto-cdc`, `lakehouse-apps` -> `databricks-apps`,
    and `mlflow-ai-gateway` -> `external-models`. The Projects and Lakehouse Apps links are inferred (the
    same feature under a new name, and an old URL that now serves the new post), not stated.
  - Retirements: `dbrx` (retired 2025), `sparkr` (deprecated in DBR 16.0), `library-utility` (removed in
    DBR 11.0), and `agent-inference-tables` (stopped filling December 4, 2025, pointing at MLflow Tracing).
  - A new `ai-generated-comments` card, with "AI-generated documentation" as an alias because the docs call
    it "also known as", not a former name.

  Corrected: the SQL endpoint/warehouse rename date and warehouse GA, Liquid clustering's timeline,
  Genie Spaces' missing stages (GA December 2024 per the AI/BI notes), release stages on compute policies,
  Databricks Light, Databricks One and Runtime for Genomics, Lakehouse Federation's month, and new aliases
  or launch dates on Photon (Delta Engine), delta cache (Databricks Cache), serverless pools, Databricks
  Light and Serverless Real-Time Inference. Left out because no official source backs them: LakehouseIQ ->
  DatabricksIQ, MLflow Pipelines -> Recipes, Runtime with Conda, and a 2017 date for Databricks Delta's
  preview. `check_anchors.py` passes across all 3,081 URLs, except the known Terraform registry timeout
  and one techzine.eu link that blocks automated readers.

- **A full citation sweep found 22 dead quotes on 12 cards. Fixing them surfaced one rename (Unity
  Catalog Skills is now Unity Gateway Skills) and five claims that had quietly stopped being true.**

  **Why:** `check_anchors.py` across all 2,846 cited URLs found 22 `#:~:text=` quotes no longer on
  their pages. A dead quote on a live vendor doc is often the first sign that the doc changed what it
  says, and here it usually was. Databricks Sandbox was rewritten (8 GB of RAM, not 16, and SSH is now
  one option rather than the product). AI Runtime moved its content to an overview page and dropped the
  seven-day run limit for two days in notebooks and 14 days for CLI jobs. Custom URLs now work with
  inbound Private Link, so the card's headline limitation was gone. SQL warehouses can now reach Unity
  Catalog secrets through UDFs. Data Classification scans views in Beta, and Databricks deleted the
  October 2025 release note that dated its preview. The Skills docs were retitled "Unity Gateway Skills"
  by September 16, with no rename note, following the Unity Gateway rebrand.

  **What:** every one of the 22 was re-checked against the live page, not just re-quoted: 9 cards had a
  claim rewritten to current truth, 3 had quotes re-anchored to reworded text, 2 facts were replaced
  because their claim no longer holds anywhere (the Sandbox SSH-sessions fact and the SnowSQL
  "begin transitioning" fact), and the compliance-security-profile fact moved to the HIPAA page that
  still states it. Data Classification's 2025-10 preview date now rests on the launch blog.
  `unity-catalog-skills` is now `renamed` (to 2026-09) with `successorId: unity-gateway-skills`, a new
  `active` card that takes over the current aliases, maturity timeline and limitations and joins it in
  the Catalog rail section. SnowSQL stays `legacy`: Snowflake gives a support end date (April 16, 2028),
  not a retirement. The sweep now reads OK 2,856; the one remaining failure is the Terraform registry
  timing out in the headless browser, and the one `BLOCKED` is a techzine.eu news link.

### Added
- **Fifteen cards for long-standing core products the dataset had never tracked: COPY INTO, Lineage
  in Unity Catalog, Managed MLflow, Compute policies, Instance pools, Serverless SQL warehouses, the
  Terraform provider, the Python and Go SDKs, AI Playground, Databricks Runtime for Machine
  Learning, Customer-managed VPC, VNet injection, Private Link, and Network Connectivity
  Configurations.**

  **Why:** `COVERAGE-GAPS.md` had listed these as the marquee products most worth adding, some of
  them for months. They are among the most-used things on the platform, and several carry exactly the
  kind of history this site exists for: cluster policies are now called compute policies, serverless
  SQL warehouses launched as serverless SQL endpoints, and the Terraform provider moved from the
  `databrickslabs` namespace to `databricks`. A reader searching any of those old names found nothing.

  **What:** fifteen `active` feature cards, each with sourced release stages where a dated official
  source exists, limitations from the docs (numeric quotas checked against the resource-limits mirror
  and written as raisable where the limit is soft), and each wired into its rail section (Compute,
  SQL Warehouses, Data Ingestion, Catalog, Workspace, Models, Agents). No rename chains: the
  cluster-to-compute policy rename, the Terraform namespace move, and the serverless endpoint name are
  documented but not dated anywhere official, so each is an alias plus a fact rather than a `renamed`
  card. `customer-managed-vpc` and `vnet-injection` are separate cards because AWS and Azure name the
  feature differently. Left out: a Java SDK card and a COPY INTO GA stage (no dated source), and
  classic/pro warehouse deprecation (the docs make no such call). `COVERAGE-GAPS.md` is reconciled to
  227 entries, gains §22 for the blog-only launches, and its marquee list is down to Budgets and a few
  identity/networking items. `check_anchors.py` passes on every new card; only the Terraform registry,
  an extra link, is `BLOCKED`.

- **Ten new cards for 2026 launches that only the blog had announced: Lakewatch, CustomerLake,
  Genie ZeroOps, Databricks Document Intelligence, Lakebase Search, Spatial SQL, Real-Time Mode,
  Default Warehouse, the Databricks Connector for Google Sheets, and Query tags.**

  **Why:** the first full blog mirror made it possible to compare 2026's product and announcement
  posts with the cards, and it showed a blind spot. Eight of these names never appear in the
  release-notes mirror, so every earlier sweep of the release notes had missed them by design:
  Lakewatch, CustomerLake, Genie ZeroOps and Document Intelligence were launched in blog posts and
  at Data + AI Summit, and Spatial SQL and Real-Time Mode reached GA in a blog post with no release
  note at all. The other four were in the release notes but under wording no earlier sweep matched.
  A reader searching for any of these names found nothing.

  **What:** ten `active` feature cards, each wired into the rail section where the product lives
  (Agents, Compute, Catalog, Jobs & Pipelines, SQL Warehouses, SQL Editor). Nine are backed by
  docs.databricks.com. Lakewatch and CustomerLake have no docs page yet, so they cite the official
  product page and launch blogs, and both are marked Private Preview only as far as the last
  official statement goes. Genie ZeroOps follows its docs where they contradict the launch blog
  (no sandbox-validated fixes, no model monitoring yet). Lakebase Search went GA on September 18,
  so it carries both stages. Document Intelligence is an umbrella brand over `ai_parse_document`,
  `ai_extract` and `ai_classify`, not a rename, so no chain was changed. Spatial SQL and
  Real-Time Mode cite the official GA blogs for their GA stage because no doc or release note
  dates it. "Unity Catalog Pages" turned out to be the existing `pages` card under a marketing
  name: it gains that alias and its September launch blog as the occasion. Left out on purpose:
  sub-features of existing cards (Smart Routing, Budgets, Cross-Engine ABAC and the like),
  acquisitions, programs and certifications, and a Mosaic deprecation that no official doc states.
  `check_anchors.py` passes on all eleven touched cards (152 URLs).

- **The reference mirror now fetches the Databricks blog: every English post, new posts only on
  each run.**

  **Why:** launch posts are often the first place a new name is said out loud, a week or more
  before the docs catch up, and the Summit recap posts back most `occasion` fields. Until now each
  of them was looked up live one at a time. The blog did not fit the fetcher as it was: its two
  sitemaps list about 3,400 posts that never change once published, so re-asking about each one on
  every run would have cost most of an hour. Its pages also have no `<article>` or `<main>`, so the
  extractor would have written an empty file for every post.

  **What:** a new `databricks-blog` source in `sources.json`, and three generic source options in
  `fetch_reference.py` that it uses: `sitemap` may now be a list, `refresh: "new-only"` downloads
  only URLs not yet in the manifest, and `content: { start, end }` gives literal HTML markers that
  bound the page body. A fourth, `keep_html: false`, writes only the Markdown, because each raw blog
  page is about 700 KB of scripts. A new `--limit N` flag caps downloads per run so the first fetch
  can be spread out. Posts land at `reference/www.databricks.com/blog/<slug>.md`. The docs pages for
  the mirror describe the new keys and flag.

- **Refreshed the release-notes mirror, added Genie App Builder, and moved the Genie One MCP
  server card to GA with its old address on a deprecation clock.**

  **Why:** the mirror was last read on September 19, so the platform notes for September 19 to 29
  and the September 24 AI/BI notes had never been compared with the cards. Refetching all 216
  pages surfaced one new product and one card that had gone wrong. Genie App Builder (Beta,
  September 23) builds governed Databricks apps from natural-language prompts and had no card. The
  Genie One MCP server went GA on September 25 as the MCP Service `system.ai.genie_one_mcp`, and
  its Beta endpoint `/api/2.0/mcp/genie` is deprecated and will be sunset on October 31, 2026.
  The card still called it a Beta managed MCP server, still told readers that service principals
  were unsupported, and one fact described the address that is now going away as its home. The
  new models, connectors, the DeepSeek V4 Pro retirement, and the other GA notes were read and
  left out: they are rolling lists or sub-features of cards that already exist.

  **What:** a new `genie-app-builder` card (`active`, Beta from September 2026, Developer
  experience, wired into the Apps rail section), with the App Space governance model, the egress
  limits, and the preview toggle's own name, Governed agentic app-building, as an alias.
  `genie-one-mcp-server` gains a `ga` stage for 2026-09, the `system.ai.genie_one_mcp` alias, a
  fact and a limitation for the October 31 sunset, and a rewritten limitations note that drops the
  stale preview and service-principal claims. `check_anchors.py` passes on both cards.

### Changed
- **Analytics moved from Umami Cloud to a self-hosted GoatCounter at `s.rebricked.org`.**

  **Why:** the visit counts were kept by a third-party cloud service. Hosting the counter on our
  own subdomain keeps the data with us, and a first-party script is blocked less often than
  `cloud.umami.is`.

  **What:** every page now loads `//s.rebricked.org/count.js` instead of the Umami script: the
  app, the static disclaimer and subscribe pages, the committed badge pages, and every generated
  page through the `ANALYTICS` constant in `build_badges.py`. Each guarded `track(name, data)`
  helper now calls `goatcounter.count` with `event: true`, so event names are unchanged: the name
  is the event path and the data is its title. `data-domains` is gone because `count.js` already
  skips localhost. AGENTS.md, README and `docs/reference/analytics-events.md` describe the new
  setup.

## 2026-09-20

### Added
- **Four new cards for things the August and September 2026 release notes changed but the dataset had
  never tracked: AI Functions, MLflow Tracing, Serverless compute access control, and Serverless
  environments.**

  **Why:** an audit of active-feature gaps matched every August and September 2026 release-note heading
  against the cards' names and aliases. Most hits were sub-features of cards that already exist. Four
  were whole products with a lifecycle event and no card to hang it on. AI Functions had gone from a
  2023 Public Preview through the `ai_query` GA in June 2026 to a REST API GA and two new Beta functions
  in August, and its original function `ai_generate_text` is deprecated, all invisible here. MLflow
  Tracing went GA in February 2025 and grew Unity Catalog storage and a unified trace table with no card.
  Serverless compute access control went GA on August 3, 2026 with no preview stage ever published.
  Environment version 6 shipped in September with no card that even names environment versions.

  **What:** `ai-functions`, `mlflow-tracing` (AI / ML, in the Agents rail section),
  `serverless-compute-access-control` and `serverless-environments` (Compute / BI, in the Compute rail
  section). All four are `active` features with sourced `introducedAt`, `releases` where a stage was
  ever published, `limitations` from the official pages, and links to the release notes that motivated
  them. The `ai_generate_text` deprecation is a fact on the AI Functions card, not a separate card,
  because no live doc dates it. The Moonshot AI Kimi K2.7 retirement and fifteen new Lakeflow Connect
  connectors were read and left out: hosted models and connectors are rolling lists, not product names.

### Changed
- **Forty-eight active cards picked up sourced `releases`, `limitations`, or `occasion` fields they
  had been missing, and three cards had a stale or misattributed source corrected.**

  **Why:** the same audit counted the optional fields. Fourteen active cards had no maturity timeline,
  twenty had no limitations, and eighty-one had no launch occasion. Some of those gaps are correct: a
  rename with no preview stage has no timeline, and a quiet release-note feature has no summit moment.
  But a card that lacks a field the docs can fill is a card telling the reader less than the docs do.
  Each gap was checked against live official pages, and only the ones the docs actually fill were
  filled. Along the way two sourcing errors surfaced: the Catalog Explorer rename date was backed by a
  June 2024 revamp blog rather than the September 6, 2023 rename note, and Custom URL's Public Preview
  was announced in a June 10, 2026 blog post, a month before the release note the card cited. The
  SecureConnect docs had also dropped their "GCP is Private Preview" note, so a fact quoting it was
  dead.

  **What:** `releases` on 3 cards (Auto Loader, Custom Agents via its Agent Framework history, Lakeflow
  pipelines via its Delta Live Tables history); `limitations` on 13 cards, each citing the page's own
  Limitations section, with numeric caps cross-checked against the resource-limits mirror;
  `occasion` on 37 cards, each a summit announcement or official launch blog post whose quote was
  verified on the live page. The other 11 timelines, 7 limitations, and 44 occasions were left empty on
  purpose because the docs have nothing to cite. `catalog-explorer` now sources its `from` date to the
  September 2023 release note; `custom-url` moves `introducedAt` and its preview stage to 2026-06 with
  the launch blog; `secureconnect` loses the stale GCP fact and its limitations are rewritten from the
  current page (SAP HANA recipients are now the documented exclusion). `check_anchors.py` passes on
  every touched card.

- **Reconciled `COVERAGE-GAPS.md` against the 201-entry dataset and extended it through September
  2026.**

  **Why:** the report was last reconciled on September 11 against 171 entries and stopped at the July
  release notes. Eleven rows it still listed as gaps had cards, and two months of release notes had
  never been compared at all, so the report both understated coverage and overstated completeness.

  **What:** eleven rows re-marked ✓ now covered with their card ids, six sub-feature rows re-marked
  [adjacent] to the card they extend, the new cards marked in §11 and §13, a new §21 for the August and
  September 2026 product-level items with each one's coverage, the connector list extended by the
  fifteen new connectors, the header counts updated, and the "most worth adding" list trimmed of the
  seven products that now have cards.

## 2026-09-19

### Added
- **Refreshed the release-notes mirror and added the one deprecation September shipped: the
  partner-powered AI features setting is being removed.**

  **Why:** the mirror was last fetched on September 6 and the newest card was verified on
  September 17, so the platform notes for September 14 to 18 and two weeks of AI/BI notes had never
  been read here. Refetching all 216 pages surfaced 34 September platform items. None is a rename.
  One is a deprecation of the kind this site exists for: on September 8 Databricks made the
  partner-powered AI features toggle one-way (a workspace with it on can no longer turn it off in
  the UI), and on November 1, 2026 the setting leaves the UI and the API entirely, after which any
  change goes through the account team. Someone hunting for the switch they used last quarter will
  find it greyed out with no explanation on the settings page itself. The Moonshot AI Kimi K2.7
  retirement was read and left out on purpose: model retirements are a rolling list the platform
  publishes itself and are not product names.

  **What:** one new entry, `partner-powered-ai-features`, `deprecated` from September 2026, filed
  under AI / ML and wired into the Genie Agents rail section next to the Assistant it gates. The
  card records what the setting controls, the one-way phase, the November 1 removal, and the
  Settings API as the only remaining way to disable it until then. No `removedAt`, because the
  removal has not happened yet; the changelog and a fact carry the announced date instead.

### Changed
- **Four cards picked up the September facts that changed what they say: system-tables retention
  is now configurable, ABAC policies can sit on the metastore, and Unity Gateway and Databricks
  Apps each went GA on a piece the cards linked nowhere.**

  **Why:** the `system-tables` card told readers that free retention "varies per table rather than
  being one number", which stopped being the whole story on September 9 when configurable retention
  entered Beta - opting in sets a flat 395 days everywhere and lets admins choose 30 to 3,650 days.
  That is a limitation quietly turning into a knob, which is exactly what a limitations line is
  meant to catch. The ABAC card's quotas and scope predated metastore-level policies (Beta,
  September 17), which have their own compute, role and target restrictions the card did not
  mention. The Unity Gateway and Databricks Apps cards had nothing to point at for the API going
  GA on September 16 and telemetry going GA on September 18.

  **What:** `system-tables` rewrites the retention clause of `limitations`, repoints the
  limitations link at the retention section, and adds the September notes and the query-history
  page to `links`. `attribute-based-access-control` appends the metastore-level restrictions to
  `limitations` and links the new metastore-policies page. `unity-gateway` links the Unity Gateway
  API reference (GA September 16, path still `aigateway`) and relabels its September notes link.
  `databricks-apps` links the telemetry page and the September notes. `status.date`,
  `limitations.date` where touched, and `verified` are bumped to today on all four.
  `check_anchors.py` confirms all 71 URLs and quotes across the five touched cards; one dead
  trust-and-safety URL was caught by it and replaced before commit. Checked and left unchanged:
  `opensharing` (the live doc still says tabular data must be Delta or managed Iceberg, so its
  limitation stands), `databricks-excel-add-in` and `external-secrets-in-unity-catalog` (their
  September maturity was already recorded), and `compliance-security-profile` (partner-powered
  AI features still off by default there).

## 2026-09-17

### Added
- **Added the editor extension rename, and three active features that existing cards already
  referred to but which had no cards of their own.**

  **Why:** two separate gaps. The editor extension was renamed from "Databricks extension for
  Visual Studio Code" to "Databricks IDE extension" and nobody was told. There is no release note
  for it. What Databricks did instead was go back and rewrite the body text of old release notes,
  which is why the September 2024 entry now has a heading and a body that disagree about what the
  product is called. The rename was also the honest thing to do, because the extension had stopped
  being a Visual Studio Code extension and now drives Cursor too. Separately, three features were
  being name-checked inside other cards' prose with nothing to link to: predictive optimization,
  deletion vectors, and the account setting that disables legacy features.

  **What:** five cards. `databricks-extension-for-visual-studio-code` is `renamed` and runs
  February 2023 to 2026, closing out against an archived snapshot from 20 May 2026 that still uses
  the old name throughout. `databricks-ide-extension` is the `active` tip, carrying the Public
  Preview and general availability stages. The rename is dated `'2026'` and no finer. No release
  note mentions it, and a second verification pass bisected archived copies of the page and its
  sub-pages: every snapshot through 17 June 2026 still uses the old name, and Microsoft's Azure
  China mirror carries the new title with an internal date of 24 August 2026, the same day the SSH
  tunnel docs shipped. That puts the rename between mid-June and late August 2026. The only single
  page that would back an August date is a metadata tag on a China mirror, which is too thin to
  cite, so the year stands and the window is recorded here instead. The same pass also found that
  Cursor support had been documented under the old name since at least December 2025, so the card
  does not claim Cursor as the reason for the rename. `disable-legacy-features`, `predictive-optimization` and `deletion-vectors`
  are plain `active` cards. The first is the most on-topic thing in this batch, being a single
  switch that turns off four separate deprecations this site already tracks.

- **Added the Mosaic AI Agent Framework to Custom Agents rename, after a first pass wrongly left
  it out.**

  **Why:** the first pass found the old name solid and dated, Public Preview June 2024 and
  generally available March 2025, and found it gone from the current docs, but could not find any
  live page stating what it became. The docs tree had moved under `/agents/custom-agents/`, the
  target page called itself "Use agents on Databricks", and "Custom Agents" looked like a
  navigation label. So the chain was dropped as unsourced. A deeper pass found the statement where
  the docs never put it: Databricks' own blog of 18 February 2026 opens with "Agent Bricks Custom
  Agents, formerly Agent Framework, is now available on Databricks." The docs corroborate it
  everywhere but never say it - the old URLs redirect to the new ones, the 2024 launch blog was
  retitled in place while its body still says Agent Framework thirteen times, and the Python SDK
  still calls itself the Agent Framework.

  **What:** two cards. `mosaic-ai-agent-framework` is `renamed`, June 2024 to February 2026, with
  Public Preview and general availability stages from the platform release notes and the `to` date
  from the blog. `custom-agents` is the `active` tip from February 2026, with no `releases` because
  neither the blog nor the docs give it a maturity label. The blog is cited as the vendor's own
  statement, the same way existing cards cite databricks.com for launch dates. Lesson recorded
  here so it is not relearned: when a rename is missing from the docs, check the vendor blog before
  concluding it was never stated.
- **Added the fine-tuning chain: Foundation Model Training became Mosaic AI Model Training,
  became Foundation Model Fine-tuning, and then died.**

  **Why:** this is the exact question the site exists to answer, and the site could not answer it.
  Databricks shipped a managed fine-tuning service in May 2024, renamed it twice inside six months,
  and then let it reach end of life some time in 2026 - and the current docs page admits none of
  that history. It says only that the thing has reached end of life, under a name the service did
  not launch with. Anyone who still has `databricks_genai` in a notebook, or who remembers the
  Mosaic AI branding, had nothing here to search for. The rename is also invisible in the release
  notes in one direction: the July 2024 change to Mosaic AI Model Training was never announced at
  all, and only an archived copy of the docs page shows it happened.

  **What:** three cards, chained. `foundation-model-training` is `renamed` and runs May 2024 to
  July 2024, dated from the Public Preview release note and closed out by the archived docs page
  that already carries the next name. `mosaic-ai-model-training` is `renamed` and runs July 2024 to
  November 2024, closed out by the release note headed "Mosaic AI Model Training rebrand".
  `foundation-model-fine-tuning` is `retired`, with `successorId` pointing at the existing
  `ai-runtime` card, which is what the live docs now tell people to use instead. Its `releases`
  timeline carries a single Public Preview stage, because the service never reached general
  availability before it was switched off, and the Azure copy of its docs still prints a Public
  Preview region list directly under the end-of-life warning.

- **Added the serverless usage policy chain: budget policies became serverless budget policies,
  and then became serverless usage policies without anyone saying so.**

  **Why:** the site had no card for the feature that decides whose team gets billed for serverless
  compute, and the feature has now been called three different things. Only the middle rename was
  ever announced. Worse, Databricks went back and rewrote the original launch note, so the October
  2024 entry now reads as though the feature shipped under a name it did not have at the time.
  Someone searching for the name they remember finds a release note that appears to contradict
  them.

  **What:** three cards. `budget-policies` is `renamed`, October 2024 to March 2025, with its
  `from` date sourced to an archived copy of the launch note that still carries the original
  wording. `serverless-budget-policies` is `renamed`, March 2025 to 2026, closed out by the
  release note that announced it. `serverless-usage-policies` is the `active` tip, carrying a
  single Public Preview stage that has now run continuously since October 2024 across all three
  names. The second rename is dated `'2026'` and no finer: no release note mentions it, and
  archived snapshots show the page using the old name in March 2026 and the new one by June 2026.

- **Added Legacy Git integration, the notebook-level Git support that Databricks Repos replaced.**

  **Why:** the Repos to Git folders chain started in 2021, as though nothing came before it.
  Something did. Until January 2024 you could link an individual notebook to a GitHub repository,
  branch and file path, and version control was a per-notebook setting rather than a property of
  the workspace. That mechanism was removed outright, not renamed, and the chain had no card for
  where it began.

  **What:** one `retired` card prepended to the existing chain, with `successorId` pointing at
  `databricks-repos`. Deprecated November 2023, when the in-product warning first appeared, and
  removed on 31 January 2024. Both dates come from live official pages.

- **Added three deprecations that had no cards: hosted RStudio, Databricks-managed passwords,
  and bamboolib.**

  **Why:** each is a real named thing that stopped working, and all three are the kind of question
  the site exists to answer. Hosted RStudio is the sharpest of them, because its status depends on
  which runtime you are on: end of life from Databricks Runtime 16.0, yet still supported on 15.4
  until August 2027. Databricks-managed passwords is the one that broke other people's automation
  on a fixed date. bamboolib is the acquired low-code tool that was quietly stopped rather than
  switched off.

  **What:** `databricks-hosted-rstudio-server` is `deprecated` with a `removedAt` of 2027-08, and
  names Posit Workbench as its replacement, which is not a Databricks product.
  `databricks-managed-passwords` is `retired` as of July 2024, with OAuth as the replacement and a
  fact recording that passwords survive for emergency access. `bamboolib` is `deprecated` as of
  December 2024, chained to `genie-code`, which is what the docs now point users at. The password
  card cites the July 2024 release note rather than the dedicated deprecation page, because the
  anchor checker reads only a page shell from that URL and could not confirm quotes there.

- **Added the all-purpose and job compute vocabulary, including the only rename Databricks has
  undone.**

  **Why:** every Databricks bill separates all-purpose from job compute, and nobody knows where
  those words came from. They came from a 2020 renaming of Interactive Clusters and Automated
  Clusters. The job side is stranger still: the list was called Job Clusters, renamed to Automated
  Clusters in August 2019 to match a billing rate, then renamed back six months later. That is the
  only reversal in the dataset.

  **What:** four cards, two chains. `interactive-clusters` to `all-purpose-compute`, and
  `automated-clusters` to `job-compute`. The active cards are named for what the docs say today,
  all-purpose compute and job compute, with the Clusters spellings as aliases, because that is
  what a reader will be looking at. The `from` dates sit at the 2020 rename, which is what the
  sources actually date. The later shift from clusters to compute was never announced anywhere, so
  it is recorded as a fact on both active cards rather than invented as a third rename. One more
  fact worth having: the release note that performed the 2020 rename is itself misdated, sitting
  on the February 2020 page under a heading that reads 2019.

  The end-of-life date is recorded as `'2026'` and no finer. No release note on either cloud
  announced it, and the live page states no date. An archived snapshot from 9 May 2026 shows the
  page with no notice at all, and one from early September shows the warning in place, which fixes
  the year but not the month. A specific removal date appears in stale search-engine text and
  nowhere on a live page, so it was left out rather than asserted. A new Training section in the
  `app.js` rail holds the three ids.

## 2026-09-15

### Added
- **Refreshed the release-notes mirror and added the two names the past week shipped that the
  site had no card for: External secrets in Unity Catalog and the Databricks Excel Add-in.**

  **Why:** the mirror was last fetched on September 10 and the last full sweep read the notes
  through September 8, so everything Databricks shipped in the following week had never been read
  here. Refetching all 216 pages surfaced about fifteen new items across the platform, AI/BI,
  Lakebase and Unity Gateway notes. There was no rename and no deprecation anywhere in that week,
  but two real product names with their own docs pages and no card. External secrets is the bigger
  one: the site already tracks Secrets in Unity Catalog, and someone reading about secrets now
  meets a second, differently-behaved kind with the same name in it. The Excel Add-in is the one
  most likely to be searched for by a non-engineer, and it went generally available on September
  10 after six months of Public Preview.

  **What:** two new entries. `external-secrets-in-unity-catalog` (Beta, September 2026), filed
  under Catalog: a schema backed by AWS Secrets Manager or Azure Key Vault, where Databricks never
  stores the value, every read goes back out to the cloud secret manager, and the secrets are
  read-only securables that Unity Catalog governs but cannot create or delete.
  `databricks-excel-add-in` (Public Preview March 2026, GA September 2026), filed under SQL
  Warehouses: SSO from a workbook into a workspace, with governed Unity Catalog tables, SQL, pivot
  tables, Genie One since August 2026, and table-level write-back since June 2026. Both wired into
  the `app.js` `NAV`.

### Fixed
- **Genie Agents were still advertising limits Databricks raised five days earlier: 30 data
  sources and 10,000 conversations, against the real 50 and 200,000.**

  **Why:** on September 10 the AI/BI notes raised the per-agent data source limit from 30 to 50
  and the conversation limit from 10,000 to 200,000. The card carried both old numbers in its
  `limitations`, which is the exact failure this site exists to avoid: a limit that reads as a
  hard ceiling, quoted twenty-fold below the real one. The setup page was also reworded on
  September 14, which killed the card's `what` citation - a text fragment that misses fails
  silently, so the card looked sourced while linking to nothing in particular.

  **What:** `genie-agents` limitations now read 50 tables, views or metric views and 200,000
  conversations, re-quoted against the live technical-requirements section, and the `what`
  fragment follows the page's new wording ("natural-language chat interface where business users
  ask questions of their data in Databricks"). Added the 2026 AI/BI release notes to `links`.
  `opensharing` picks up the September 11 GA of foreign Iceberg tables and foreign schemas and
  tables: shareable views may now be defined on foreign tables as well as Delta tables and other
  shareable views, and the September link label says what actually landed. Both cards, plus the
  two new ones, re-verified today; `check_anchors.py` confirms every URL and quote on all four.

## 2026-09-13

### Changed
- **`/snowflake/` now wears Snowsight instead of the Databricks console.**

  **Why:** the site is a joke told in chrome - it answers "what happened to the thing they used to
  call X?" while dressed as the vendor's own console. Dressed as the *wrong* console it stops being
  a joke and starts being a mistake: every Snowflake page was framed in the dark Databricks rail,
  under Databricks red, with Databricks' own section names down the side, and the Sources block
  literally labelled a `docs.snowflake.com` citation "Official Databricks / Microsoft docs". That
  last one is not cosmetic. The one rule this repo has is that a claim is checked against its own
  vendor's docs, and the page was telling readers otherwise.

  **What:** new [`scripts/chrome.py`](scripts/chrome.py) owns every vendor's rail in one shape -
  Databricks' still parsed out of `app.js` (so the static pages can never drift from the SPA),
  Snowflake's declared as Snowsight's own sections. `build_entries.py` stamps
  `<html data-vendor="...">`, and a "Snowflake edition" block in `styles.css` redefines the rail
  and accent tokens under it, so the same markup renders as Snowsight's light rail and Snowflake
  blue in both themes without a second copy of any component. `/snowflake/` is now Snowsight's home
  screen rather than a document: a search box, four quick actions, and one table of every entry
  ordered newest-tracked-change first, filterable by lifecycle tab, by the rail's `#s=<section>`
  deep link, and by the search box. Every entry link stays in the markup - the filters only set
  `hidden` - so the page is exactly as crawlable as the category list it replaced. The canonical
  source label is per vendor now, and `feed.xml` stopped calling itself Databricks-only, which it
  had not been since `kb/snowflake/` shipped.

- **Rail coverage is checked for every vendor that has a rail, not just Databricks.**

  **Why:** `validate.py` guaranteed no Databricks entry was unreachable from the console rail, and
  said of everything else that it "reaches readers through its generated hub". That was true only
  because Snowflake had no rail. Now it has one, and an unguarded rail is a rail that quietly
  loses an entry the first time someone adds one.

  **What:** `NAV_VENDOR` is gone. The check iterates `chrome.py`'s `VENDOR_RAILS`, failing in both
  directions (entry in no section; section naming an id that does not exist) for each vendor that
  has a rail and skipping one that does not. A rail that cannot be imported is now an error rather
  than a silent skip. Adding a Snowflake entry therefore has a rail step too - it edits
  `SNOWFLAKE_NAV` in `chrome.py`, not `app.js`; `agents/add-snowflake-entry.md` used to say there
  was no rail step at all.

## 2026-09-13

### Added
- **Two Beta ways to get a shell on Databricks compute: `ssh-tunnel` and `databricks-sandbox`.**

  **Why:** Databricks shipped two separate SSH-shaped features in 2026 and the naming around them
  is already muddled. The IDE one has been through a doc-title round trip - it lived at
  `/dev-tools/ssh-tunnel` in January 2026, moved to `/dev-tools/remote-development` by June, and
  is back at `ssh-tunnel` now, with `remote-development` redirecting to it on AWS, GCP, and
  Microsoft Learn alike. Anyone who read the docs mid-year learned the name "Databricks Remote
  Development" for a page that no longer uses those words anywhere. The other, Databricks Sandbox,
  is also reached over SSH but is a different thing entirely, and the docs have to tell readers so
  in a note on both pages. Two new cards beat one confused one.

  **What:** `kb/databricks/ssh-tunnel.yaml` - `active`, Beta, category Developer experience, rail
  section Workspace. It records the current name as **SSH tunnel** (the docs' own breadcrumb) and
  keeps "Databricks Remote Development" as an alias rather than a `renamed` card, because no live
  official doc carries that title any more and a rename chain needs a source, not an inference.
  `introducedAt` is year-level `2026` for the same reason: the doc page predates the August 2026
  launch blog, which is recorded as the `occasion` instead. `kb/databricks/databricks-sandbox.yaml`
  - `active`, Beta, category Compute / BI, rail section Compute; `introducedAt` is `2026`, since
  Databricks published neither a release note nor an announcement post for it. Both carry sourced
  `limitations` (10 SSH connections per cluster and a 1 hour idle drop for the tunnel; 4 cores,
  16 GB RAM, 40 sandboxes per user and Beta data deletion for the sandbox) and three sourced facts
  each. All 22 cited URLs confirmed by `check_anchors.py`.

## 2026-09-12

### Added
- **Snowflake as a second vendor: `kb/snowflake/` with 20 sourced entries, published at
  `rebricked.org/snowflake/`.**

  **Why:** the question the site answers - "what happened to the thing they used to call X?" - is
  not a Databricks question. Snowflake renames and retires things at the same rate and leaves the
  same trail of stale names in runbooks, and nothing about the data model was specific to one
  vendor. The scaffolding was already there (`kb/<vendor>/`, `/{vendor}/{id}/` URLs, a `vendor`
  field nobody used); every script that consumed it had been hard-wired to `databricks` anyway.

  **What:** `kb/snowflake/` with 20 entries, every claim traced to a live `docs.snowflake.com`
  page, a dated release note, a behavior change bundle, or the Snowflake blog, and every one of the
  140 cited URLs confirmed by `check_anchors.py`. Three rename chains: Materialized Tables (Summit
  2022) to Dynamic Tables, Polaris Catalog to Snowflake Open Catalog, and WORM snapshots to
  Backups, which Snowflake renamed three months after shipping the preview. Three retirements:
  Classic Console (two years and three behavior-change bundles to switch off), Legacy Worksheets
  (removed June 2026, replaced by Workspaces), and SnowSQL, which its own docs open by calling
  legacy. The rest are current names: Snowsight, Snowflake CLI, Workspaces, Cortex Analyst, Cortex
  Agents, Cortex Code, Cortex Search, semantic views, Snowflake Notebooks, Snowflake Openflow, and
  Generation 2 standard warehouses. One thing deliberately *not* recorded: Cortex Analyst is filed
  as `active`, because Snowflake recommends moving off it to Cortex Agents but has never deprecated
  it, and the difference is the whole point of the site.

### Changed
- **Every script that read `databricks.features.json` now reads every vendor's built file.**

  **Why:** the repo already claimed to be vendor-neutral - `kb/<vendor>/`, `/{vendor}/{id}/`, an
  optional `vendor` field - but `build_features.py` was the only script that meant it. The other
  five each opened `www/databricks.features.json` by name, so a second `kb/` folder would have
  built a JSON file that nothing validated, nothing rendered, and nothing checked for citation rot.
  The extension point existed on paper and did not work.

  **What:** `validate.py`, `build_entries.py`, `build_posts.py`, `validate_posts.py` and
  `check_anchors.py` now glob `www/*.features.json` and stamp each entry with the vendor it was
  built from. Four checks became per-vendor: `VALID_CATEGORIES` is a dict keyed by vendor (a vendor
  with no key fails, rather than silently accepting any category); the "every entry is reachable
  from a rail section" check is scoped to `NAV_VENDOR`, since `app.js`'s `NAV` is the Databricks
  console rail and other vendors reach readers through their generated hub; `successorId` may not
  cross vendors; and entry ids stay globally unique, because the generated pages index every entry
  by id in one map. `build_entries.py` also stops emitting a `?id=` deep link on entry pages for
  vendors the app cannot load (`SPA_VENDORS`), pointing at the vendor hub instead, so
  `/snowflake/` does not ship links into an app that has never heard of the entry. `.gitignore`
  covers `www/*.features.json` and `www/snowflake/`; CI needed no new steps, only truthful ones.

- **`docs/` and `AGENTS.md` describe a multi-vendor repo, and `agents/add-snowflake-entry.md`
  records what differs when the vendor is Snowflake.**

  **Why:** the docs said "today everything is `databricks`" in four places and gave the category
  allow-list as a single flat tuple. Left alone, the first person to add a Snowflake entry would
  have followed a page that no longer matched the validator - which is exactly how these docs start
  lying.

  **What:** a Vendors section in `AGENTS.md` covering what is per-vendor (sources, categories, the
  rail, the URL namespace) and what is not (globally unique ids, no cross-vendor rename chains);
  `reference/entry-schema.md` documents the `vendor` field and the per-vendor category dict;
  `reference/generated-output.md`, `reference/scripts.md` and `explanation/architecture.md` use
  `<vendor>` instead of `databricks`; `how-to/add-a-category.md` shows both lists and how to add a
  vendor key; `how-to/fix-a-failing-build.md` gains the three new validator errors. The new
  `agents/add-snowflake-entry.md` defers to `add-databricks-entry` for the whole shared workflow
  and only records the differences: where the file goes, which docs count as official, that
  Snowflake keeps just three years of release notes, and that there is no rail step.

## 2026-09-11

### Added
- **An Authors section in `README.md`, crediting Ilya Aniskovets with the original idea and
  Maksim Pachkouski as co-author.**

  **Why:** the repo said what the site is and how to contribute to it, but never said who made
  it. Anyone landing on the README, or reusing the project under the MPL, had no way to tell
  whose idea it was or who to credit, and the only authorship signal anywhere was the `author`
  field on one guide.

  **What:** `README.md` gains an `## Authors` section between "Analytics & privacy" and
  "Contributing": Ilya Aniskovets (original idea and author, linked to the same LinkedIn profile
  the guide byline uses) and Maksim Pachkouski (co-author), each with a LinkedIn link, plus a line
  saying the ideas behind the site came from both of them and the project started with Ilya.
- **Nineteen cards from the coverage gap report, this time chasing the renames and deprecations
  the report had buried under feature rows: Koalas, Ganglia, Hyperopt, HorovodRunner, MLeap, the
  first MLflow Model Serving, Online Tables, Feature & Function Serving, the Genomics runtime,
  billable usage log delivery, Partner Connect, and the compliance add-on.**

  **Why:** the gap report listed 300 or so uncovered names, but almost all of them are plain
  features, and this site exists to answer "what happened to X", not to catalogue Databricks. So
  the pass went after the rows that hide a real lifecycle change. Most of them turned out to be
  deprecations where a different tool took over rather than renames: Koalas was folded into Apache
  Spark 3.2 as `pyspark.pandas` and declared deprecated in the Databricks Runtime 10.5 notes;
  Ganglia was replaced by the native compute metrics UI in Databricks Runtime 13.0; Hyperopt and
  HorovodRunner both quietly left the ML runtime (17.0 ML and 16.0 ML); MLeap export was dropped in
  14.0 ML; the original cluster-backed MLflow Model Serving reached end of life on September 15,
  2025; Online Tables went from Public Preview straight to inaccessible on January 15, 2026 without
  ever reaching GA; Databricks Runtime for Genomics was removed in September 2022 and its per-version
  docs have since been deleted. Only one was a true rename: Feature & Function Serving became
  Feature Serving at GA in March 2024, the docs URL still ending in `feature-function-serving`.
  Two candidates that looked like renames were not, and the data now says so honestly: the live docs
  still define "Auto optimize" as the umbrella for its two settings, and Enhanced Security
  Monitoring, the compliance security profile, and the Enhanced Security and Compliance add-on are
  three distinct things related by composition, none of them ever renamed.

  **What:** 19 new entries, all verified against live docs today, every URL and text-fragment quote
  confirmed by `check_anchors.py`. Deprecations, each pointing at its successor card where one
  exists: `koalas` -> `pandas-api-on-spark`, `ganglia-metrics` -> `compute-metrics`,
  `databricks-online-tables` (`retired`) -> `databricks-online-feature-stores`,
  `legacy-mlflow-model-serving` (`retired`) -> `model-serving`, `billable-usage-log-delivery`
  (`legacy`, the archived page now titled "(legacy)" and pointing at system tables) ->
  `system-tables`; and with a `replacement` only: `hyperopt` (Optuna), `horovodrunner`
  (TorchDistributor), `mleap-ml-model-export` (`retired`, ONNX), `databricks-runtime-for-genomics`
  (`retired`, open source Glow). One rename chain: `feature-function-serving` ->
  `feature-serving`. Active features: `partner-connect` (GA November 2021), `jobs-api-2-2`
  (December 2024), `auto-optimize` (2019), `enhanced-security-monitoring`,
  `compliance-security-profile` (both June 2022), and `enhanced-security-and-compliance` (2023).
  Investigated and deliberately not added, because no live official doc supports a status: the
  Partner Integrations gallery of the 2020 "data ingestion network" (documented until November 2020,
  then simply vanishes, never deprecated or renamed), Jobs API 2.0 and 2.1 (the docs say you "can
  still access" both and never call either legacy), and audit log delivery (its live page recommends
  the `system.access.audit` table but carries no legacy status). Every new id is wired into the rail,
  and `COVERAGE-GAPS.md` is refreshed to the 171-entry dataset with these closures logged.

### Fixed
- **Clicking Learn no longer flips the site to light mode, and the Learn row now lines up with the
  rest of the rail.**

  **Why:** the app bootstraps to dark unless a visitor has saved a choice, but every generated page
  (the guides index, each guide, each entry page, the vendor hub, the badges) only applied a *saved*
  theme and otherwise stayed light - and did so from a script at the end of the body, after first
  paint. A first-time visitor saw a dark app, clicked Learn, and landed on a white page. Separately,
  Learn is the one rail item rendered as an anchor (so middle-click works) while its siblings are
  buttons; buttons get the browser's `line-height: normal`, the anchor inherited the body's 1.55, so
  its row sat about 3px taller and the rail on every generated page was spaced wider than in the
  app. Both made the Learn item look like it belonged to a different site.

  **What:** `build_badges.py` gains `THEME_BOOT`, a head script with the same rule as `index.html`
  (dark by default, `rebricked-theme` in `localStorage` wins), injected into the badge template and
  into the shared `HEAD` in `build_entries.py` that the guides reuse, so every generated page picks
  its theme before first paint; `INLINE_JS` now applies the same default as its fallback, and its
  toggle assumes dark when unset. `.nav-item` pins `line-height: 1.25` so button and anchor rows
  match. `docs/reference/frontend.md` and `scripts.md` describe the new constant and the default.

- **The rail on every generated page is now read from `app.js` instead of a hand-kept copy that
  had drifted.**

  **Why:** the guides, entry pages, hub and badges render the rail without loading `app.js`, so
  `build_badges.py` carried its own `NAV` and `ICONS`. Nobody re-synced it: the generated rail had
  no Apps item, no dot on Discover or Data Ingestion, and still said "AI Gateway" after the app had
  moved to "Unity Gateway". Clicking Learn made a section vanish from the menu. A copy that has to
  be kept in sync by hand is a copy that will not be.

  **What:** `build_badges.py` gains `load_rail()`, which parses `NAV`, `ICONS` and the `href` items
  out of `www/app.js` at import time and fails the build if the blocks cannot be found or an item
  names a missing icon. The static tables are gone. It leans on the one-item-per-line formatting
  both blocks already use, which the how-to now asks contributors to keep. `docs/how-to/add-a-sidebar-section.md`,
  `reference/frontend.md`, `reference/scripts.md` and `explanation/the-seo-layer.md` no longer tell
  anyone to mirror the rail by hand.

- **The rail on the generated pages now sits on exactly the same pixel rows as in the app.**

  **Why:** after the first line-height fix the two rails still drifted by one to three pixels down
  the page. The New button is a `<button>` in the app and an `<a>` on the generated pages, so it
  was 2px taller there, pushing everything below it down. And the rail items' `line-height: 1.25`
  on a 13.5px font gave a fractional row height that rounded differently row by row, so the
  offset wandered. A rail that is off by a pixel reads as a different site.

  **What:** `.side-new` and `.nav-item` in `styles.css` pin `line-height: 18px` - a whole number,
  the icon's own height - so a button and an anchor with the same text are the same height and
  every row lands on an integer. Verified by pixel-diffing headless screenshots of `/` and
  `/learn/`: the rail region is now identical.

## 2026-09-10

### Changed
- **Lakebase Autoscaling is now a former name: Databricks says the platform is "now known simply as
  Lakebase", Provisioned is past its September 1 retirement, and every Lakebase entry has vanished
  from the platform release notes.**

  **Why:** the citation-rot check flagged nine dead quotes across the three Lakebase cards at once,
  which is the signature of a docs restructure rather than a reworded sentence. Databricks moved all
  Lakebase entries out of the monthly platform notes onto a dedicated Lakebase release-notes page
  and rewrote them without the word "Autoscaling" - the October 2025 launch now reads "Lakebase
  (Beta)", "separate from the existing Lakebase Public Preview". The Lakebase Provisioned page now
  says all instances were upgraded "to the Lakebase Autoscaling platform, now known simply as
  Lakebase", and the Provisioned UI's September 1, 2026 shut-off date has passed. The Wayback
  Machine dates the switch: the August 19 capture of that page still says "Lakebase Autoscaling is
  the new version of Lakebase", the live page updated August 28 says "now known simply as Lakebase",
  and every current-name page (landing, projects, release notes, product page, Microsoft Learn) uses
  only "Lakebase" or "Lakebase Postgres". Three cards were describing a product split that
  Databricks has quietly collapsed back into one name.

  **What:** `lakebase-autoscaling` becomes `renamed` (from October 2025 to August 2026,
  `successorId: lakebase`), with its Beta, Public Preview (December 2025) and GA dates re-sourced
  to the Lakebase release-notes page and a new fact about the retro-edited launch entry. `lakebase`
  becomes the rename tip (`from` August 2026 instead of `introducedAt`), inheriting that maturity
  timeline and a fact on the name being handed down. `lakebase-provisioned` moves from `deprecated`
  to `retired`, gains its June 2025 Public Preview stage, and drops its `limitations` (the instance
  quotas are no longer documented anywhere). `scripts/sources.json` gains
  `databricks-lakebase-release-notes` and `databricks-unity-gateway-release-notes` so the mirror
  follows the two product lines that publish outside the platform notes, and
  `docs/how-to/refresh-the-reference-mirror.md` records why.

- **Both Unity Gateway blog posts have been retitled: the "AI" is gone from the June Summit post and
  from the August GA post, and only their URLs still say unity-ai-gateway.**

  **Why:** the `unity-gateway` card said the GA blog was "still titled Unity AI Gateway is
  Generally Available", which was true on September 6 and false by September 10 - the post now
  announces the "General Availability of Unity Gateway". The June Summit post lost the phrase too,
  which killed the `from` citation on the `unity-ai-gateway` card: the live web no longer contains a
  dated official page carrying the name the card is about.

  **What:** `unity-gateway` fact rewritten to say the rename reached both blog posts and survives
  only in their URLs, now cited to the GA post itself. `unity-ai-gateway` dates its `from` to the
  Wayback Machine capture of June 18, 2026, where "Unity AI Gateway" appears 28 times, and its link
  labels no longer claim the blogs carry the old title.

- **Sixteen more cards caught up with three weeks of release notes, and eleven dead citations were
  repointed.**

  **Why:** the last full sweep was August 20. Since then Databricks shipped GA promotions, Betas and
  behaviour changes that touch cards already on the site, and the vendor reworded several pages the
  cards quoted: Genie Ontology moved to its own docs page, `ai_classify`'s context ceiling rose from
  128,000 to 1 million tokens, data profiling added Unity Catalog-managed Iceberg tables, and the
  Lakeflow Connect landing page was rewritten as a connector-concepts page.

  **What:** `genie-ontology` re-sourced to `/genie/genie-ontology` (it now serves Genie Code too);
  `classification`, `data-profiling` and `lakeflow-connect` limitations and descriptions re-quoted;
  `system-tables` records that `statement_text` in `system.query.history` is `<REDACTED>` by default
  since August 26; `attribute-based-access-control` notes GRANT policies GA for models and services
  (August 31) and the new DENY policies Beta (September 8); `genie-code` fact updated for scheduled
  tasks GA (September 1, with auto-approve always on); `genie-one` gains a fact on web search (Beta);
  `opensharing` lists metric views among Databricks-to-Databricks-only assets; `zerobus-ingest`,
  `ai-bi-dashboards` and `system-tables` link the September notes (Arrow GA, default storage Public
  Preview, local metric views GA, pipeline events table). A dead SunnyData link was dropped.

- **The vendor hub at `/databricks/` is now titled "Databricks feature history: renamed, deprecated,
  and new" instead of "Databricks product name changes".**

  **Why:** the page's visible heading described a narrower site than the one it sits on. The
  dataset has tracked new features and release maturity for months, and the home page already says
  "renamed, deprecated, or shipped", but the hub's H1 still promised only name changes, and it
  disagreed with its own `<title>`. Search engines read the H1 and title together, and "feature
  history" is the shape of the queries that reach the site ("what happened to Databricks X",
  "Databricks X renamed"), while "name changes" is not.

  **What:** in `scripts/build_entries.py`, `render_hub` sets the title to "Databricks feature
  history: renamed, deprecated & new | REbricked" (the `og:title` and JSON-LD `name` derive from it)
  and the description to "Every Databricks product and feature, tracked from launch through rename,
  preview, GA, and retirement"; `HUB_BODY` uses the same wording for the H1 and lead paragraph. Copy
  only, no schema or path change, so no docs update.

### Added
- **Change data feed has been split in two: the 2021 per-table feature is now "legacy change data
  feed", and "Automatic change data feed" went GA on September 1, 2026.**

  **Why:** this is the site's core case, a retronym. The change data feed docs now describe two
  approaches and call the original one legacy, with "Databricks recommends that you migrate to
  automatic change data feed". Nothing was tracked under either name, so a reader searching for
  what happened to CDF found nothing.

  **What:** three cards, wired into the Catalog rail next to Delta Lake. `change-data-feed`
  (`renamed`, April 2021 to September 2026) records the original name, dated to the archived
  Databricks Runtime 8.2 (Public Preview, April 2021) and 8.4 (GA, July 2021) release notes, since
  the live runtime notes below 10.4 have been removed. `legacy-change-data-feed` (`legacy`, September
  2026, `successorId: automatic-change-data-feed`) carries the retronym and the migration advice.
  `automatic-change-data-feed` (`active`, GA September 2026) computes changes at read time from row
  tracking, needs Databricks Runtime 19, and is Databricks-readers-only even on Iceberg v3.

## 2026-09-06

### Added
- **Snowflake published a fifteen-minute case against Databricks on September 3, and the site now
  has a guide that takes every checkable Databricks claim in it to the Databricks docs, sentence
  by sentence.**

  **Why:** the article is unusual for a vendor comparison: it quotes Databricks documentation
  with links, which makes it checkable, and it lands on exactly the ground this site covers -
  names, dates, and what the docs actually say. Checking it also turned up the kind of thing
  rebricked exists to record. The article says "Delta Sharing" throughout, a name Databricks
  dropped for OpenSharing on June 10, three months before publication. Its central ABAC claim,
  that you cannot evaluate user attributes in a Databricks policy, was true until August 17, when
  identity attributes in ABAC column masks shipped in Beta, two weeks before the article went out.
  Its "Unity Catalog rejects outbound connections to Snowflake and Glue" sentence overstates: the
  Databricks Iceberg page lists Snowflake Horizon Catalog and AWS Glue as foreign catalogs it
  connects to, read-only, which is the article's own point once "outbound" is read as writes. And the egress "recipient penalty" has the direction backwards: the
  Databricks egress page is titled "for providers". At the same time, several claims hold
  exactly - the managed DR gaps, the UniForm asynchronous metadata behaviour, the "a role is
  implemented as a group" quote and the 2026 RBAC dates - and a fact check that only found
  errors would be as one-sided as the article. Readers handed this article by leadership needed
  a page that separates what the docs say from what Snowflake concludes from it. Two claims
  could not be checked against docs at all because they are about open-source repositories, so
  the docs-only first draft marked them unverifiable; the repos are public, so they were checked
  in the repos.

  **What:** new guide `kb/posts/snowflake-vs-databricks-fact-check/` (kind `explainer`,
  category Data governance, `staleAfter` March 2027). It opens with a twenty-six-row scorecard with two verdicts per claim - "Accurate?" (a fact
  check against the docs) and "Misleading?" (whether a reader who believes the claim ends up with
  a false picture of Databricks, with the criteria stated in a judgement callout: omission,
  staleness, framing) -
  then walks the article's six dimensions - compute, openness (UniForm, Delta, liquid clustering,
  the Iceberg "walled garden", OSS Unity Catalog), RBAC, ABAC, differential privacy, sharing,
  disaster recovery, and pricing - giving each claim a verdict of holds, partly holds, does not
  hold as worded, or not checkable, with the backing Databricks sentence linked inline via a text
  fragment. Sixteen entries are referenced through `{{entry:<id>}}` so the guide follows future
  renames, and the Delta protocol link is pinned to a commit. Claims about Snowflake's own
  product are explicitly out of scope, unverifiable claims (OSS commit percentages, a native
  differential privacy feature) are flagged rather than asserted, re-sharing is traced to the one
  documented rule (views over shared tables cannot be shared on) with the rest marked as unwritten, and every
  recommendation sits in a labelled judgement callout. Where the article's claim is about an
  open-source project rather than a product, the guide goes to the repository instead of the
  docs: the Unity Catalog OSS and Apache Polaris repos were cloned and every default-branch
  commit counted by author email domain, the method the article's own footnote describes. That
  measurement (in a table, with the method's limits stated) finds a Databricks address on a third
  of Unity Catalog commits, not a majority, and finds Dremio and Snowflake addresses on 2.1 and
  3.5 percent of human Polaris commits, so the footnote's 38 and 7.6 percent do not reproduce by
  its own stated method; a dependency bot authored almost a third of Polaris commits. The
  open-source Delta repo is cited for the clustering implementation, and the OpenSharing spec
  repo for the absence of any re-sharing rule, and the OSS Unity Catalog OpenAPI spec against the
  Databricks REST API reference to test "a name and nothing else" (they share the
  `/api/2.1/unity-catalog` paths). Every GitHub link is pinned to a commit.
  `check_anchors.py post:snowflake-vs-databricks-fact-check` reports 0 dead quotes. No docs
  change: adding a guide is the documented workflow working.

- **Unity AI Gateway lasted three months as a name: the docs now call it Unity Gateway, and the
  site has a card for the new name plus one for Git Folder Serverless, the one new named thing
  September has shipped so far.**

  **Why:** the mirror was last fetched on September 1, and refetching it showed every mention of
  "Unity AI Gateway" in the release notes rewritten to "Unity Gateway", all the way back to the
  2025 archive - the overview page, its own new release-notes page, and every September item use
  the new name, while the GA blog post from August 4 still says Unity AI Gateway forty times. That
  is a rename by any measure, and the third name for this product in two years (Mosaic AI Gateway
  -> Unity AI Gateway -> Unity Gateway). Nothing announced it; the only evidence is the docs
  changing between our September 1 fetch and September 3, which is exactly the kind of quiet
  rename this site exists to record. The retroactive rewrite also killed two cited quotes: the
  "Unity AI Gateway is now generally available" sentence both gateway cards and the model
  services card pointed at no longer exists on the page. Separately, the September 2 notes named
  Git Folder Serverless (Beta): one serverless compute shared by every notebook and file in a Git
  folder, with the environment managed by a root `pyproject.toml`. It is a real product name with
  its own docs page and limitations, and nothing on the site covered it.

  **What:** new `unity-gateway` card (`active`, `from` September 2026, Beta February 2026 and GA
  August 2026 carried over as the same product's maturity), with facts on the URL still saying
  `/ai-gateway/`, the archive rewrite, and its standalone release-notes page, and `links` to the
  product page (new name, 47 times) and the Developer portal (still the old name - the rename has
  not reached every surface). `unity-ai-gateway`
  flipped to `renamed` with `to` September 2026 and `successorId: unity-gateway`, its GA quote
  repointed at the reworded sentence, and the August 4 GA blog added to `links` as the last record
  of the old name; `ai-gateway`'s `status.link` now points at the sentence naming the current name,
  so the chain reads Mosaic AI Gateway -> Unity AI Gateway -> Unity Gateway. New
  `git-folder-serverless` card (`active`, Beta September 2026) under Developer experience, with
  sourced `limitations`. The `NAV` rail section is relabelled "Unity Gateway" and lists the new id
  first; Git Folder Serverless sits next to Git folders under Workspace. `scripts/sources.json`
  gained the Azure September 2026 release-notes URL (the Azure list is explicit, so a new month
  has to be added by hand).

### Changed
- **Guides can now carry a scorecard ledger: a fact-check's claims live in front matter and render
  as count tiles, verdict filters, and rows that open to the claim, the doc sentence, and why.**

  **Why:** the Snowflake fact check produced 26 claims with two verdicts each, and as a pipe table
  that is a wall of serif text the reader has to scan twice. Four page-design directions were
  mocked up against the site's own tokens (prose, ledger, exhibit pairs, sticky rail) and the
  ledger was chosen: a reader handed the article by leadership wants the verdict count in one
  glance, a way to see only the misleading rows, and the two source sentences side by side before
  reading the argument. A table cannot do the second or third. Putting the claims in front matter
  also makes them data: the builder computes the tallies, the validator checks the verdict set and
  that every row's anchor is a real heading, and the citation checker sweeps every row's doc link,
  none of which a Markdown table gets. Separately, the guide's byline moved to Claude, since the
  research was done by the model against live docs and repos with a human running the tooling;
  a fact check of one vendor by another vendor's fan would be worth less, and the note under the
  intro says who did what.

  **What:** `build_posts.py` gained `scorecard_html()`, the `{{scorecard}}` shortcode (once, on
  its own line), `SCORECARD_VERDICTS` (`yes` / `partly` / `no` / `unsupported`, coloured with the
  lifecycle tokens amber / orange / green / slate), the ledger CSS in `POST_STYLE` with a 720px
  mobile layout, and a guarded inline script for the filter chips that emits `scorecard-filter` and
  `scorecard-expand`; rows are native `<details>`, so expanding needs no JS. The build fails when
  the shortcode and the front matter do not come as a pair or a verdict is outside the set.
  `validate_posts.py` accepts `scorecard` as an optional field and checks each item's required
  keys, closed field set, verdict, `docLink` URL (which needs a `doc`), and `anchor` against the
  body's `##` heading ids, via a mirror of the builder's `slugify`. `check_anchors.py` sweeps
  `docLink:` lines under `post:<slug>`. The fact-check guide's 26 rows moved from a table into
  `scorecard` items, each with the article's quote, the backing sentence, its fragment link, the
  why, and the section anchor; `author` is now Claude with a "Who wrote this" note. Docs:
  `reference/guide-schema.md` (field, body construct, ledger section), `reference/scripts.md`,
  `reference/analytics-events.md`, `how-to/write-a-guide.md`, and `agents/write-guide.md`.

### Fixed
- **The guide byline's author link rendered browser-default blue.**

  **Why:** `.post-meta` styled the line but never its link, so the `authorLink` anchor fell back
  to the browser's blue, which reads as a stray on the dark theme and clashes with the mono
  uppercase meta line on both. Every other content link on a guide already uses the brand ink.

  **What:** `POST_STYLE` gained `.post-meta a` (accent ink, no underline, a tinted bottom rule that
  turns brand red on hover), matching how citations and entry references already behave.

- **Four cards were quietly wrong after this week's docs changes: model services still listed a
  limitation lifted on August 24, private network gateway cited a billing sentence that had been
  reworded and did not know Azure had moved it to Beta, and Genie Code's auto-approve warning had
  moved to a page the card did not link.**

  **Why:** none of these changed a name, so nothing on the site looked wrong - `check_anchors.py`
  found them, reporting five dead quotes across the cards this week's notes touch. Two were the
  gateway rename above. The other three were real staleness: Unity Gateway added Provisioned
  Throughput support on August 24, so "provisioned throughput models are not supported as
  destinations" had been false for two weeks on `model-services`; the private network gateway page
  now says "not billed while it is in preview" because on Azure it is no longer a Private Preview -
  the September 3 Azure notes moved it to Beta, enabled from the account console Previews page,
  while AWS is still Private Preview by request; and the Genie Code docs were reorganised
  (`use-genie-code` split into `navigate-genie-code`, `features-capabilities`, and `agent-mode`),
  moving the "not a security boundary" sentence to the agent-mode page.

  **What:** `model-services` drops the provisioned-throughput clause from `limitations` and cites
  the surviving SQL limitation; its GA quote and three link labels now read Unity Gateway.
  `private-network-gateway` re-quotes the billing sentence, says "during the preview" instead of
  "during Private Preview", states the AWS/Azure split in `limitations`, and links the Azure
  September notes; its `releases` stays at `private-preview` because the card's canonical AWS doc
  still says so. `genie-code`'s `limitations` link moves to the agent-mode page and its note now
  quotes the "keep it off for production data" guidance, with the features page added to `links`
  for the review-your-code recommendation. All four cards, plus `ai-gateway` and
  `unity-ai-gateway`, are re-verified today. `check_anchors.py` confirms every URL and quote on the
  seven touched cards.

## 2026-09-01

### Added
- **Refreshed the release-notes mirror and added the two names August shipped that the site had
  no card for: Unity Catalog Skills and Private network gateway.**

  **Why:** the mirror was last fetched on August 11 and every card was verified on August 20, so
  the last eleven days of Databricks news had never been read by anyone here. Refetching all 212
  pages surfaced fifty-odd August items, and a sweep of them found no new rename and no new deprecation
  anywhere in the month, but two genuinely new named things. Unity Catalog Skills is the bigger
  one: a new first-class Unity Catalog securable, which is not a thing Databricks adds often, and
  someone hitting "skills" in a Databricks doc has nowhere else to find out what it is. Private
  network gateway is smaller but is a real product name in the docs with its own limitations page.

  **What:** two new entries. `unity-catalog-skills` (Beta, August 2026), filed under Catalog:
  a skill is a `catalog.schema.skill` securable holding a SKILL.md folder, shared by granting
  READ VOLUME because its contents live in managed storage like a volume's do, and gated behind
  an account-level Unity AI preview toggle. `private-network-gateway` (Private Preview, August
  2026), filed under Compute: one managed gateway that connects serverless compute to your VPC,
  configurable only through the account REST API. Both wired into the `app.js` `NAV`.

### Fixed
- **The news made one card wrong and a docs rewrite quietly broke two of its citations:
  `zerobus-ingest` said it writes only to managed Delta tables, a month after streaming tables
  went GA.**

  **Why:** on August 26 Databricks made ingesting into streaming tables generally available, and
  the connector's own page now says it "can write to both managed Delta tables and streaming
  tables". The card still carried the old exclusive claim in its `limitations`, which is the exact
  failure this site exists to avoid: a limitation that reads as a hard rule about what you cannot
  do, describing something that has been supported for a month. Worse, the Zerobus overview page
  was rewritten in the same window, so two of the card's three facts pointed at quotes that no
  longer exist on the page - and a text fragment that misses fails silently, leaving the card
  looking sourced while linking to nothing in particular.

  **What:** the `limitations` note now says managed Delta tables *and* streaming tables. The
  "no bus" fact re-quotes the rewritten overview ("there are no brokers, partitions, or pipelines
  to manage"), and the ordering fact was repointed at the new `zerobus-concepts` page, which is
  where the ordering guarantees moved. Added the August release notes and the concepts page to
  `links`, and bumped `status.date`, `limitations.date`, and `verified` to today.
  `check_anchors.py` confirms all 44 URLs across the three touched cards.

## 2026-08-20

### Fixed
- **Re-verified all 132 existing cards against live docs, then had a second wave of agents try to
  refute the corrections. Both passes found the dataset confidently wrong.**

  **Why:** the site's whole claim is "real, sourced changes only", but nothing had ever checked
  every card at once. Re-verification had always been per-card and reactive, so drift accumulated
  in the places nobody re-reads: maturity dates, `limitations` blocks, and text fragments on pages
  the vendor had since reworded. The errors found were the bad kind, not typos. `genie-agents`
  claimed GA in July 2026, sourced to a quote that only matched because it was a *substring* of
  "Agent mode in Genie Agents is now generally available" - July 2026 was the rename, and GA was
  December 2024. `unity-ai-gateway` had inherited Mosaic AI Gateway's release stages and so
  claimed GA a year before it existed. `new-sql-editor` recorded *default enablement* as its GA
  date. `zerobus-ingest` had missed its own February 2026 GA and said 31 days where the docs say
  28. `lake-transactional-analytical-processing` still said "not shipped yet" about something
  that has shipped and has a docs page.

  **What:** thirteen agents in parallel, one per subject area, with rename chains kept inside a
  single agent so `successorId` links stayed coherent; every cited URL refetched, every
  `#:~:text=` quote re-matched, and `verified` stamped to today on all of them. Then six more
  agents were pointed at the results and told to assume they were wrong. That second pass earned
  its keep: it caught a limitation this repo had *deleted* as "no longer documented" when the
  docs had merely **moved it to another page** (`zerobus-ingest` does not auto-evolve target
  tables - restored), and it overturned a same-day status call, moving
  `no-isolation-shared-access-mode` back to `legacy` because no doc anywhere calls the mode
  deprecated and a new-workspace provisioning cutoff is not a deprecation date. Also corrected:
  `legacy-sql-alerts` from `deprecated` to `legacy` (no deprecation notice exists in its docs);
  `classification` lost a GA stage belonging to the `ai_classify` *function*, not the Agent
  Bricks feature; `attribute-based-access-control` lost a limitation that stopped being true when
  the ABAC information schema shipped; `model-services` gained the GA it reached on August 4 under
  the Unity AI Gateway umbrella; and `agent-mode` gained the Public Preview stage its timeline had
  skipped between Beta and GA.

- **A card said access to the legacy SQL editor ended last month. Nothing says it did.**

  **Why:** `legacy-sql-editor` carried `removedAt: 2026-07`, which the card renders as "⚠ Access
  ended". Four live vendor pages, all revised *after* that date, still read "The legacy SQL editor
  **will be** retired in late July 2026", and one revised on August 5 still says individual users
  "can still switch to the legacy editor". No release note on either cloud announces the
  retirement as done. A scheduled date that passes is not evidence the thing happened, and the
  card was asserting a fact about the world that no source supports.

  **What:** `removedAt` removed; the status stays `deprecated`, and the scheduled retirement
  survives in `occasion`, which frames it as scheduled rather than done. The same trap was swept
  across every card with a past-dated sunset: `init-scripts-on-dbfs`, `legacy-dashboards`,
  `databricks-light`, and `databricks-community-edition` all checked out as genuinely `retired`.
  The reverse framing bug was real too and is now fixed in the renderer, below.

- **Four date fields cited pages that do not state the date, and one was simply wrong.**

  **Why:** a `{date, link}` pair is a promise that the link confirms the date. Several did not,
  which means the site was presenting guesses in the costume of citations. The worst was
  `dbfs-mounts`, whose `deprecatedAt: '2024'` was not merely uncited but false: archived snapshots
  of the very page it cited contain no deprecation language in 2023, 2024, or October 2025, and
  the sentence first appears in February 2026.

  **What:** `dbfs-mounts` `deprecatedAt` corrected to December 2025, citing the release note about
  accounts created after December 18, 2025 losing access to DBFS root and mounts. Three origin
  dates that nothing could source were **removed** rather than left wearing a false citation:
  `hive-metastore` `from: '2015'`, `dbfs-mounts` `from: '2016'`, `personal-access-tokens`
  `from: '2017'`. `legacy-databricks-cli` `from: 2017-06` turned out to be exactly right and now
  cites the PyPI upload timestamp of `databricks-cli` 0.1. Where a required field could not be
  sourced to a Databricks page, the citation is an archive snapshot and the entry says so rather
  than pretending otherwise.

- **The rename of Lakehouse Monitoring to Data profiling was dated three months late.**

  **Why:** both `lakehouse-monitoring.to` and `data-profiling.from` said February 2026, citing a
  release note about anomaly detection that never mentions a rename - it was simply the first
  place the "Data quality monitoring" umbrella appeared. Databricks never announced this rename,
  so there was no note to cite and the date had drifted to the nearest plausible one.

  **What:** both corrected to November 2025, bracketed by two archived snapshots: the old path
  last shows "Introduction to Databricks Lakehouse Monitoring" on October 8, 2025, and the new
  path first shows "Data profiling" on November 8, 2025. A separate, genuinely dated March 2026
  event - the docs moving into the Data governance chapter - is what the February note was really
  adjacent to, and is not a rename.

- **`introducedAt` now means first availability everywhere, not "whenever we found a GA blog".**

  **Why:** several cards had their GA announcement filed as the date the thing was introduced,
  making each contradict its own `releases` timeline - born, apparently, after months in public
  preview. Left alone, the front-page year timeline silently lies about when things appeared.

  **What:** `serverless-workspaces`, `lakeflow-designer`, `lakebase`,
  `attribute-based-access-control`, `databricks-clean-rooms`, and
  `unity-catalog-managed-iceberg-tables` now date `introducedAt` to first availability, citing the
  preview announcement. A repo-wide scan for the same skew found no remaining cases.

- **`dbfs-mounts` pointed at the wrong successor.** Its `successorId` was `init-scripts-on-dbfs`
  while its own sourced `replacement` read "Unity Catalog volumes & external locations". DBFS
  mounts did not become DBFS init scripts; both are separate casualties of the same era, and both
  now point at `unity-catalog-volumes`.

### Added
- **Thirteen cards for renames and deprecations the site had missed, including three on its own
  flagship chain.**

  **Why:** the dataset's best-known chain was two names behind. Delta Live Tables became Lakeflow
  Declarative Pipelines in June 2025 and the site stopped there. In fact Databricks renamed it
  again in November 2025, to Lakeflow Spark Declarative Pipelines - and then quietly stopped using
  that name, retitling the docs to **Lakeflow pipelines**, which is what every current page says.
  A site that exists to answer "what is this called now" was giving the wrong answer for its own
  headline example, and the first attempt at fixing it got the answer wrong a second time by
  trusting the release note over the docs.

  **What:** the chain is now four links: `delta-live-tables` -> `lakeflow-declarative-pipelines`
  -> `lakeflow-spark-declarative-pipelines` -> `lakeflow-pipelines` (active). The lesson is worth
  recording, because it is a method error and not just a data error: **a release-note sentence
  proves an event, never a current name.** Databricks rewrites its release notes in place, so the
  November 2025 announcement is now the only place in the entire docs corpus where "Lakeflow
  Spark Declarative Pipelines" survives. The final rename was never announced at all, so its date
  is the honest `'2026'` rather than a false month. "Spark Declarative Pipelines" was also removed
  from the aliases: it is the upstream Apache project that Lakeflow pipelines extend, not another
  name for the Databricks product.

  Also added: `bring-your-own-lineage` -> `external-lineage` (renamed at GA, June 2026);
  `research-agent` -> `agent-mode` (renamed February 2026, GA July 2026); `lakebase-provisioned`
  (`deprecated`, its UI goes away September 1, 2026) with `lakebase-autoscaling`;
  `simba-jdbc-driver` (`legacy`) with `databricks-jdbc-driver`, finally giving JDBC the pair ODBC
  already had; plus `metric-views`, `identity-attributes`, and `data-classification`.

  Three candidates were investigated and deliberately **not** added, because a thin card is worse
  than no card: `unity-catalog-semantics` (no official page states when the umbrella began, and an
  invented `introducedAt` would be a fabrication), `domains` (built on governed tags, and even the
  resource-limits page files its quota under Discover, so it is a facet of a card that exists), and
  the Genie value-sampling renames (sub-feature labels, not product names). `data-classification`
  and the existing Agent Bricks `classification` card now carry aliases pointing at each other,
  since two unrelated Databricks features are both called classification.

### Changed
- **A scheduled sunset was rendered as one that had already happened.**

  **Why:** the card renderer printed "⚠ Access ended <date>" for any `removedAt`, with no regard
  for whether the date had arrived. `lakebase-provisioned` documents a cutoff on September 1,
  2026, twelve days out, and the card announced it in the past tense. These dates are routinely
  published months ahead, so the bug was guaranteed to recur, and it pushed editors toward
  distorting the data to work around the display.

  **What:** `removedAt` now renders "Access ends" while the date is in the future and "Access
  ended" once it has passed, compared at month granularity. Documented in
  `docs/reference/entry-schema.md` and `docs/how-to/add-a-deprecation.md`, the latter with the
  distinction that matters: a documented future cutoff is safe to record, but a date the vendor
  merely *planned* should be dropped if the deadline passes unconfirmed.

- **The citation-rot checker never fetched `source`, the one URL every card is required to have.**

  **Why:** `check_anchors.py` collected URLs from keys named `link` and `url`, at any depth. The
  canonical `source` field is a bare string under the key `source`, so it was skipped - meaning
  the single most important citation on every card was the only one never checked for rot. The gap
  was invisible because the output looked thorough: it really was verifying eighty-odd URLs per
  batch, just never that one.

  **What:** `source` joined the collected keys, adding one canonical URL per entry to every run.
  `docs/reference/scripts.md` and `docs/how-to/check-citations.md` now spell out which keys are
  swept, so nobody has to read the walk function to find out. The full sweep after the change
  covered 1528 URLs with zero dead links and zero dead quotes.

- **`BLOCKED` links can now be settled instead of shrugged at, with `--chrome`.**

  **Why:** a `BLOCKED` verdict means a host refused a scripted request, which says nothing about
  whether the link is any good - so every sweep ended with a handful of URLs in permanent limbo,
  and the documented workaround was to go read them by hand. Worse, the docs asserted that these
  hosts "turn away real headless Chrome too", which is simply false: Medium's bot wall yields
  immediately to `--headless=new --dump-dom`. A wrong claim in the docs had made a solvable
  problem look unsolvable.

  **What:** `check_anchors.py --chrome` retries only the pages already judged `BLOCKED`, through
  headless Edge or Chrome, then quote-checks them exactly like any other page - so a recovered
  page becomes an ordinary `OK` or an ordinary `DEAD` rather than an unknown. It reuses the same
  browser discovery `build_badges.py` already relies on for `og.png`, runs serially, is opt-in
  because of that, and degrades to a printed notice when no browser is installed. All fourteen
  previously blocked URLs in the dataset now resolve. `AGENTS.md`,
  `docs/how-to/check-citations.md`, and `docs/reference/scripts.md` were corrected, the how-to
  keeping a note about the claim it used to make.

## 2026-08-14

### Added
- **A card for Pages, the human-written half of the Genie Ontology, two days after it shipped.**

  **Why:** the mirrored release notes gained ten new items since the last refresh, and only one of
  them was a name: Pages, announced August 12 as part of Unity Catalog semantics. It matters more
  than its size suggests, because the dataset already carries Genie Ontology and describes it as a
  context layer that mixes governed semantics with context Genie infers. Pages is the governed half
  of that sentence, and until now the site had no card for it. The rest of the new items were
  Lakeflow Connect connectors (SendGrid, Gmail, Notion, Google Drive Audit Logs, Google Search
  Console), two more hosted models, and features inside products that already have cards - none of
  them a new or changed name, so none of them belongs here.

  **What:** `pages` - `active`, `beta` since August 2026, category Data governance, verified against
  both the Databricks and Microsoft Learn pages today, and wired into the Discover rail section next
  to `discover`, since Pages is built into the Discover page. Its limitations are the interesting
  part and are all sourced: Page data has no customer-managed key encryption and sits in plain text
  that may be replicated globally, so the official home for a company's business definitions is
  explicitly not for PII; every Page hangs off a domain, so a domain must exist first; and accepting
  one batch of suggested edits wipes every other pending batch, including other people's, with no
  undo.

- **The AI/BI and Genie One release notes are now a mirrored source, because the Genie half of the
  dataset was being sourced from pages nobody was watching.**

  **Why:** the Genie Ontology card claimed that joining its preview meant contacting your account
  team. That stopped being true on August 13, when Databricks opened ontology snippets to every
  customer - and the sweep of the platform release notes never saw it, because AI/BI and Genie One
  publish their own release notes on a different page. That page is where "Genie renamed to Genie
  One" and "Genie Spaces renamed to Genie Agents" were announced too. Nine cards cite it. Missing it
  is not a small gap: it is the single most rename-dense source the project uses, and it was the one
  source not mirrored, so its changes could only be caught by chance.

  **What:** a `databricks-ai-bi-release-notes` source in `scripts/sources.json` covering the 2024,
  2025, and 2026 archive pages (explicit urls, since the notes are archived one page per year). No
  code change was needed, which is the point of that file. `refresh-the-reference-mirror.md` gained
  the row plus a note on why the AI/BI notes are tracked separately, so the next person sweeping for
  news knows there are two places to look.

### Changed
- **The Genie Ontology card described a preview gate that was lifted the day before.**

  **Why:** its limitations line said joining the preview required contacting your Databricks account
  team. The August 13 AI/BI note says the opposite in as many words - "Customers no longer need to
  request access" - and the sentence the card's text fragment quoted has been deleted from the Genie
  One chat page. A stale limitation is worse than a missing one: it tells a reader they cannot have
  something they already have, and it does it from behind a citation.

  **What:** the limitations line now says what is true - still Public Preview, but on by default and
  with no access request - and keeps the half that is still accurate, that snippets are gated by
  Unity Catalog permissions so Genie One answers only from sources the asking user may see. Its link
  moved to that gating sentence, which is still on the page. The August fun fact now covers both
  moves in one line: switched on by default, then ungated a week later, all while still officially a
  Public Preview. `status.date`, `limitations.date`, and `verified` moved to today, and
  `check_anchors.py` was run across all nine cards citing the AI/BI notes - 81 URLs, every quote
  still matching.

- **SecureConnect is generally available, and its card said Public Preview.**

  **Why:** the August 13 release note declared OpenSharing SecureConnect generally available, and
  the provider doc has dropped its preview notice. A maturity pill that still reads Public Preview
  two months after GA is the kind of small wrongness that makes a reader distrust the dated ones
  too.

  **What:** a `ga` stage dated August 2026 appended to `secureconnect`'s `releases` timeline, so the
  card now shows the full Public Preview -> GA path rather than stopping at June. `status.date`,
  `limitations.date`, and `verified` all moved to today. The limitations line gained the detail that
  keeps the GA claim honest: provider support on GCP is still Private Preview, which is also the
  card's new third fact - the same feature is GA or pre-preview depending on which cloud you share
  from. `status.link` was repointed at the provider page's current opening sentence, since the
  sentence the old text fragment quoted was rewritten in the same edit. `check_anchors.py` confirms
  all 22 URLs across both cards resolve and every quote still matches.

## 2026-08-12

### Added
- **Nineteen cards closing the oldest gaps in the dataset, including four rename chains the docs
  half-admit to: Serverless pools -> High Concurrency clusters, Delta cache -> disk cache, and Tag
  policies -> Governed tags.**

  **Why:** the coverage gap report had sat as a list of suggestions rather than work, and the most
  valuable items on it were not the missing marquee products but the missing *predecessors*. The
  access-mode chain started at Shared / Single user, so the site could not answer "what happened to
  High Concurrency clusters?" even though it already tracked the three names that replaced them.
  Three renames were sitting in plain sight in official docs and had no cards at all: Databricks
  itself writes that disk caching "was formerly referred to as the Delta cache and the DBIO cache",
  the July 2018 note says the Serverless Pool option "has been replaced by High Concurrency cluster
  mode", and the June 2025 note announcing Tag policies already pointed readers at a page titled
  Governed tags. Those are exactly the questions this site exists to answer, and searching the old
  name returned nothing. The deprecations were worse: credential passthrough and Hive metastore
  table ACLs were both deprecated in one May 2024 release note, are both still live in real
  workspaces, and neither had a card.

  **What:** 19 new entries, all verified against live docs today, `check_anchors.py` confirming all
  143 URLs and every text-fragment quote across them. Three chains: `serverless-pools` ->
  `high-concurrency-clusters` -> the existing `shared-single-user-access-modes` (so the access-mode
  lineage now runs from 2018 to today), `delta-cache` -> `disk-cache`, and `tag-policies` ->
  `governed-tags`. DBIO cache is an alias on `delta-cache` rather than its own card, because the
  docs name it as a former name but never date the change. Deprecations: `credential-passthrough`
  and `hive-metastore-table-access-control` (both `deprecated`, May 2024, successor Unity Catalog),
  `databricks-light` (`retired`, support ended 2021, extended support gone July 2022), and
  `high-concurrency-clusters` as `legacy` since the docs give no formal deprecation date. Marquee
  features that simply had no card: `photon`, `auto-loader`, `system-tables`,
  `foundation-model-apis`, `automl`. New names from recent release notes: `omnigent`,
  `model-services`, `tag-automations`, `spaces`, `databricks-online-feature-stores`. Two candidates
  were investigated and deliberately **not** added, because the claim could not be verified against
  a live page: the Databricks online tables retirement (the migration page now redirects to Online
  Feature Stores, so the January 15, 2026 end-of-access date appears in search results but on no
  reachable doc) and a Mosaic AI Agent Framework rename (the phrase has vanished from its own docs
  page and from every 2026 release note, but nothing official says what it became). Both are worth
  revisiting when the docs catch up.

- **A second, harder pass at those two gaps: both are confirmed unwriteable, and the reason is the
  same in each case - Databricks deleted the page, and only Google still has a copy.**

  **Why:** the first pass rejected both on two checked URLs each, which is thin grounds for a
  permanent "cannot source this". If the evidence exists, a card should exist; if it does not, that
  conclusion should be strong enough that nobody re-opens the question in three months.

  **What:** eight more URLs were fetched for online tables (AWS, Azure and GCP variants of the
  migration page, the feature store release notes, the concepts glossary, `online-workflows`, and
  the Lakebase Autoscaling upgrade page). Every path that should carry the deprecation now serves
  the Online Feature Stores page instead - the page was not updated, it was deleted and folded in -
  so the January 15, 2026 date exists in search snippets and on no reachable page. Seven URLs were
  checked for Mosaic AI Agent Framework, including the one whose *indexed* title is still "Monitor
  apps deployed using Agent Framework (MLflow 2)"; that page's live H1 is now "Monitor GenAI apps in
  production" and neither "Agent Framework" nor "Mosaic AI" appears anywhere on it. The phrase
  survives only in Google's index and in historical release notes, which is exactly why search
  results keep quoting it back. Two sourced things did come out of the dig and are now recorded:
  `agent-bricks` gains a third fact for the March 27, 2026 note that it "expanded beyond declarative
  agents to serve as the umbrella for all Databricks AI capabilities" (the closest official
  statement to where the Mosaic AI-branded features went), and
  `databricks-online-feature-stores` gains the old `feature-store/online-tables` URL under `links`,
  labelled as what it now is - a URL that serves a different page. `check_anchors.py` confirms all
  18 URLs on the two edited cards.

### Changed
- **Refreshed the release-notes mirror and caught the one card the news had made stale:
  `secrets-in-unity-catalog` still said Public Preview a week after it went GA.**

  **Why:** the reference mirror was last fetched on August 5, so everything Databricks shipped
  between August 5 and August 11 was invisible to the repo. Refetching it surfaced eleven new
  release-note items, and a sweep of every non-GA card against them found exactly one real
  staleness: Secrets in Unity Catalog was declared generally available on August 3, 2026, but its
  card still ended at `public-preview` July 2026, so the site showed a preview pill for a GA
  feature. That is the failure mode rebricked is meant to prevent, and it is the kind that only
  a maturity change causes - the name did not move, so nothing else looked wrong. The rest of
  August's news (Unity AI Gateway GA, the managed MCP connectors moving under it, full-page Genie
  Code GA) was already recorded on its cards.

  **What:** refetched all 209 mirrored release-note pages with `fetch_reference.py`. Added a `ga`
  August 2026 stage to `secrets-in-unity-catalog`, so the card's current maturity is GA, plus a
  third fact on how short the preview was (Public Preview July 10, GA August 3). Corrected the
  `limitations` note on two points the live doc now states differently: retrieval needs Databricks
  Runtime 17.3 LTS or above on Unity Catalog-enabled compute or serverless (not just "a
  Runtime-backed notebook"), and the 100-per-schema / 1,000-per-metastore quotas are marked `Fixed:
  No` in the resource-limits reference, so they are raisable defaults rather than hard caps. Bumped
  `status.date`, `limitations.date`, and `verified` to today, and added the August release notes to
  `links`. `check_anchors.py` confirms all 11 URLs and quotes resolve.

### Fixed
- **The `spaces` card told the collision joke using a name that had been dead for a month: it
  said Databricks "now has Genie Spaces", which the July rename to Genie Agents made false.**

  **Why:** the card was written the day Spaces shipped, and its third fact leaned on the funniest
  thing about it - that Databricks freed up the word Space and reused it for something unrelated.
  But the fact was phrased in the present tense about Genie Spaces, a name that stopped being
  current in July 2026. So the one card whose entire point is name collisions was itself using a
  retired name, on a site whose only rule is never being confidently wrong. Worse, it was the kind
  of staleness nothing catches: the schema gate has no opinion on tense, and `check_anchors.py`
  passed because the quote it cited was still on the page. Only a human rereading the sentence
  finds it.

  **What:** rewrote the third fact on `spaces` around what the live doc actually says. The Spaces
  page still carries the line "Spaces in the editor are a different concept from Genie spaces", so
  the card now points at that: Databricks is disambiguating against a name it had already retired
  the month before. The fact is stronger than the one it replaces, because the evidence is the
  vendor's own page rather than our observation, and the link is now a text fragment on that exact
  sentence instead of a generic release-note anchor. Considered adding a `limitations` block for
  "Spaces are private to each user account" and did not: the page states it as behaviour, not as a
  documented limit, and fact one already cites it. `verified` and `status.date` were already today.
  `check_anchors.py` confirms all 6 URLs and quotes on the card resolve.

## 2026-08-11

### Added
- **The thing that actually makes Genie work had no card: `genie-ontology` tracks the context layer
  behind Genie One and Genie Agents.**

  **Why:** the Genie family was tracked five cards deep - `genie-agents`, `genie-spaces`,
  `genie-one`, `genie`, `genie-code` - and the site still could not answer "what is Genie
  Ontology?", even though it is the third name in the June 2026 announcement that renamed Genie to
  Genie One, and the one people are most likely to look up because it sounds like a governance
  feature and behaves like one. It also has the kind of naming history rebricked exists for: the
  docs call it the Genie Ontology, the release notes shipped it as "ontology snippets", and both
  refer to the same context layer. Worse, its status reads as a contradiction unless you have the
  dates - it went Public Preview on July 2, 2026, then Databricks enabled it by default on August
  6, 2026 while leaving it a preview you have to ask your account team to join.

  **What:** one `active` card, `kb/databricks/genie-ontology.yaml`, category AI / BI, with
  `introducedAt` June 2026 (the announcement blog) and a `releases` timeline whose current stage is
  `public-preview` July 2026, so the card shows a preview pill rather than implying GA. `aliases`
  cover "ontology snippets" and "Genie context layer". `limitations` records the two real
  constraints the docs state: preview access goes through the account team, and inferred snippets
  are gated by Unity Catalog permissions. The three facts are the PageRank-style authority scoring
  that decides whose metric definition wins, the "living graph" it builds from tables, queries,
  dashboards and pipelines, and the enabled-by-default-while-still-preview move. Wired into the
  AI / BI **Genie Agents** rail section. `check_anchors.py` confirms all 11 URLs and quotes
  resolve.

### Fixed
- **`genie-one`'s rename date was correct but cited a blog that never states it; the `occasion` now
  points at the dated release note.**

  **Why:** the card said "Renamed from Genie to Genie One, June 9, 2026" and linked the June 2026
  announcement blog as proof. The date is right - the AI/BI release notes carry a "Genie renamed to
  Genie One" note dated June 9, 2026 - but the blog it cited was published June 16, so the link did
  not back the claim it was attached to. `check_anchors.py` cannot catch this: the URL was live and
  carried no text fragment to verify, so it passed while proving nothing. That is the quiet failure
  mode the one rule exists to prevent - a card that looks sourced, with a date nobody can confirm
  from the link provided.

  **What:** `occasion.link` now points at the release note itself, with a `#:~:text=` fragment on
  the "Genie renamed to Genie One" heading so the quote is checkable and the reader lands on the
  dated note. The fragment stops at the heading rather than reaching down to the date line: `norm()`
  in `check_anchors.py` collapses whitespace and would have accepted a fragment spanning both, but a
  browser will not highlight across a block boundary, so it would have been a quote that passes the
  checker and highlights nothing. `verified` bumped to 2026-08-11. The announcement blog is still on
  the card under `links`, where a blog belongs.

## 2026-08-10

### Added
- **The whole MCP story was missing from the data: six new cards now track Databricks managed MCP
  servers and each of the five servers Databricks hosts.**

  **Why:** the word "MCP" appeared exactly once in `kb/`, as an invented `prediction` on the Unity
  AI Gateway card. Meanwhile the real thing had a year of tracked history the site was silent on:
  Beta in June 2025, a SQL server added in October 2025, a Marketplace listing type and a workspace
  tab in November 2025, Public Preview in January 2026, a workspace-wide Genie One server in May
  2026, and a migration under Unity AI Gateway in August 2026 that forced every user to
  reauthenticate. Anyone landing on rebricked asking "is the Databricks MCP server GA yet?" got
  nothing. One lump card would have hidden the interesting part, which is that the five servers do
  not share a maturity: the umbrella feature is Public Preview, but the Genie One server is still
  Beta, and the AI Search server still answers on its pre-rename `vector-search` URL prefix. Each
  server also has its own doc page, its own OAuth scope, and its own documented limitations, so
  each one is its own name to look up.

  **What:** six `active` cards. `databricks-managed-mcp-servers` is the umbrella and carries the
  release history (Beta June 2025 to Public Preview January 2026) plus the August 2026 move under
  Unity AI Gateway. The five servers are `genie-one-mcp-server` (Beta since May 2026, with the
  Genie One MCP App as its `occasion`), `genie-agent-mcp-server` (read-only, no conversation
  history), `ai-search-mcp-server` (needs Databricks managed embeddings; keeps the old
  `/api/2.0/mcp/vector-search/` prefix working), `databricks-sql-mcp-server` (Beta October 2025,
  the one server that writes), and `unity-catalog-functions-mcp-server`. All six are wired into the
  AI/ML **Agents** rail section. Every claim is sourced to a live Databricks docs page, a dated
  release note, or the June 2025 announcement blog; `check_anchors.py` confirms all 56 URLs and
  quotes resolve.

## 2026-08-06

### Added
- **The repo's guidance was three long prose files that mixed teaching, recipes, field rules, and
  rationale in the same paragraphs. There is now a [`docs/`](docs/) set organised with
  [Diataxis](https://diataxis.fr/) - tutorials, how-to guides, reference, explanation - and any
  change that alters behaviour must update it in the same commit.**

  **Why:** everything a newcomer or an agent needed was real and correct, but it was stored in a
  shape that made it hard to use. [`AGENTS.md`](AGENTS.md) had grown to 28 KB and answered four
  different questions at once: what the project is, how to add an entry, what every field means,
  and why the schema is shaped that way. Those four have different readers and different reading
  patterns. Someone adding their first entry wants ordered steps and does not care why `status` is
  the sole discriminator; someone changing the validator wants exactly that rationale and nothing
  else; someone mid-task wants to look up one field and leave. Interleaving them meant every reader
  paid for the other three, so in practice people skimmed and then guessed. Two costs followed.
  Newcomers had no path in at all - no page said "start here, run these commands, see it work" -
  so the first contribution was reverse-engineered from a validator error message. And the
  reasoning behind the hard-won decisions (why ids are permanent, why `BLOCKED` never fails a run,
  why maturity is a separate axis from status) sat in code comments and scattered sentences, which
  is the knowledge most expensive to lose: the next person does not know a rule is load-bearing, so
  they route around it, and the rule stops protecting anything. Diataxis was chosen because it
  solves precisely this: it separates documentation by what the reader is trying to do, and it
  gives a mechanical test for where a new page belongs.

  **What:** 32 new files under `docs/`. **Tutorials** (three ordered lessons, disposable practice
  data, then deleted): get the site running, add your first entry, publish your first guide - each
  one deliberately breaks the gates so you learn what they enforce. **How-to** (13 pages, one task
  each): add a rename / deprecation / feature, insert a name into a rename chain, re-verify an
  entry, write a guide, add a sidebar section, add a category, check citations, refresh the
  reference mirror, regenerate the badge pages, fix a failing build (a message-by-message decode
  table), preview and deploy. **Reference** (six pages of lookup tables): the entry schema, guide
  front matter and the Markdown subset, all eight scripts with their flags and inputs and outputs,
  every generated file and the published URL scheme, the `app.js` contracts (`NAV`, filter buckets,
  routing parameters, what is derived versus stored), and every tracked analytics event.
  **Explanation** (six pages): the one rule and what it costs, why `status` is the sole
  discriminator, why one file per entry and why ids are permanent, why no framework but yes a build
  step, why citation rot needs its own checker, why a client-rendered app also ships hundreds of
  static pages. Authority is stated explicitly and runs validators first, then `CONTRIBUTING.md`
  and `agents/`, then these docs - so a disagreement is a bug in the page, never a licence to work
  around the code. [`docs/README.md`](docs/README.md) carries a change-to-page map, and the
  keep-it-updated rule is now pinned in [`CLAUDE.md`](CLAUDE.md), the
  [`AGENTS.md`](AGENTS.md) layout table, conventions, and pre-commit checklist, and both
  [`agents/`](agents/) skills. Adding an entry or a guide still needs no docs change - that is the
  documented workflow working; changing *how* one is added always does. One drift found and
  recorded while writing this: the status filter buttons read **Latest / Legacy / Renamed** in
  [`app.js`](www/app.js), not Active / Deprecated / Renamed as the prose elsewhere says.

## 2026-08-05

### Fixed
- **Analytics only ever covered the home page: the 122 generated and static pages, guides
  included, were invisible. Every page now loads Umami, and the guides report the events a blog
  actually needs.**

  **Why:** the Umami tag was hand-written into [`index.html`](www/index.html) and nowhere else.
  Every other page is emitted by a generator - the guides by
  [`build_posts.py`](scripts/build_posts.py), the entry pages and vendor hub by
  [`build_entries.py`](scripts/build_entries.py), the quiz badges by
  [`build_badges.py`](scripts/build_badges.py) - and none of those templates carried the script,
  so 122 of the site's 123 pages recorded no pageviews and no events at all. That silently
  falsified the one thing the stats were being read for: the SEO content layer and the guides
  exist to be found from search, they are the pages a search visitor lands on first, and they were
  the pages reporting zero. Traffic to a guide looked like traffic that never happened, so a guide
  could not be told from a dead one. Worse, the shared inline chrome script had no tracking at all,
  meaning the theme toggle, the chrome search box, and the badge share and export buttons - real
  interactions on real pages - fired nothing. The local preview was the mirror-image problem:
  with no domain restriction, every `python -m http.server` session wrote into the production
  dataset, so the little traffic that *was* recorded was partly the developer.

  **What:** one `ANALYTICS` constant now lives in [`build_badges.py`](scripts/build_badges.py)
  beside the chrome the other generators already import, carrying the same website id
  `index.html` uses so everything reports into a single dataset instead of several partial ones.
  It is injected into `build_entries.py`'s shared `HEAD` (which covers the entry pages, the hub,
  and - since `build_posts.py` imports that same `HEAD` - the guides and the Learn index) and into
  the badge page template; the two hand-written pages,
  [`disclaimer`](www/disclaimer/index.html) and [`subscribe`](www/subscribe/index.html), got the
  tag directly. It is deliberately **not** injected into `OG_PAGE`, the template a headless
  browser loads to render `og.png`, which would otherwise register the build as real traffic.
  Coverage is now 123 of 123 pages. The shared `INLINE_JS` gained the same guarded `track()`
  wrapper `app.js` uses - a blocked or absent script can never throw into a user path - plus a
  `surface` discriminator (`guide` / `entry` / `hub` / `learn-index` / `badge`) so one event name
  can be sliced by page type, and a single delegated click listener that matches the classes the
  generators already emit rather than per-element handlers that would rot with the templates.
  Event names reuse `app.js`'s where they overlap (`search`, `theme-toggle`, `quiz-open`) so the
  app and the static pages land in one funnel. New signals: `source-click` (which cited doc a
  reader goes to verify, on both the guide Sources block and an entry card's inline 🔗 chips),
  `guide-outbound`, `guide-toc`, `guide-prevnext`, `guide-read-depth` (quartiles, once each, on a
  passive listener, guides only - the one metric that separates a read from a bounce),
  `guide-open`, `hub-entry-open`, `related-click`, `badge-share`, and `badge-export`. Finally,
  every tag now carries `data-domains="rebricked.org"`, which keeps local previews out of the
  production stats; `www.rebricked.org` needs no entry because it 301s to the apex before any
  page loads.

### Changed
- **August 2026 release notes swept in: the Unity AI Gateway card records its August 4 GA, and
  the Azure mirror can now see August at all.**

  **Why:** the dataset was last checked against the docs on August 3-4, and Databricks shipped
  the month's most rebricked-relevant item on August 4: it declared **Unity AI Gateway** generally
  available. The card already read `active` with a GA maturity, so nothing looked wrong - which is
  exactly the failure mode to worry about, because the GA on the card was the June 2025 one earned
  under the old *Mosaic AI Gateway* name. A reader checking whether the *renamed* product had
  actually shipped for real found no evidence either way. Separately, the Azure release-notes
  source lists its monthly URLs explicitly, and the list stopped at July 2026, so
  [`fetch_reference.py`](scripts/fetch_reference.py) could not fetch the current month on the
  cross-cloud side - the one place an Azure-only rename would show up first.

  **What:** [`unity-ai-gateway.yaml`](kb/databricks/unity-ai-gateway.yaml) gained a third `fact`
  for the August 4, 2026 GA (deep-linked to the release note's own admission that service policies
  and agent services remain in Beta inside the GA product), a `links` entry for the August 2026
  notes, and refreshed `status.date` / `verified`. The `releases` timeline was deliberately left
  alone: it already ends at GA, and a second `ga` stage would render as "reached GA twice" in the
  maturity pill's tooltip, so the re-declaration is recorded as a sourced fact instead.
  [`sources.json`](scripts/sources.json) gained the August 2026 Azure URL, and the whole mirror
  was refetched (2 new pages, 111 updated). Nothing else in the August notes is a rename or a
  deprecation: the SharePoint / Google Drive / PagerDuty connectors, full-page Genie Code, editor
  spaces, and the Genie free-usage extension are all either maturity moves inside features the
  dataset does not track per-connector, or pricing, which entries stay out of.

## 2026-08-04

### Added
- **The generated pages (guides, entries, badges) now carry the same GitHub and RSS buttons as
  the app shell.**

  **Why:** the topbar exists twice - once hand-written in [`index.html`](www/index.html) for the
  app, once as the shared `TOPBAR` constant every generated page renders. Only the app's copy had
  the GitHub and RSS icons, so a reader who arrived at `/learn/` or an entry page from search saw
  a topbar that looked the same but was missing the two links that let them check the source or
  subscribe. Those are exactly the pages search sends people to first, which made it the wrong
  place to drop them.

  **What:** `TOPBAR` in [`build_badges.py`](scripts/build_badges.py) - imported by
  [`build_posts.py`](scripts/build_posts.py) and [`build_entries.py`](scripts/build_entries.py),
  so one edit covers all three page types - gained the GitHub anchor and the RSS anchor to
  `subscribe/`, both reusing the app's markup, ids, and icons. The RSS href is written
  root-relative (`../../subscribe/`) like the rest of the constant, so `chrome()` rewrites it per
  page depth. The tracked badge pages were regenerated to pick it up (which also pulled in two
  older drifts: the rail's Learn item now points at `/learn/`, and the Professional badge
  variants got their `og.png` previews, so their `og:image` tags are no longer empty).

- **Guides: optional `authorLink` front-matter field - the byline can now link to the author.**

  **Why:** a guide is the one place on the site where a named person stakes an opinion, but the
  byline was plain text, so a reader who wanted to weigh that opinion (or follow the author) had
  a name and nowhere to go. With the first guide being shared on LinkedIn, the page and the
  author's profile should point at each other - the post links here, the byline links back.

  **What:** guide front matter accepts an optional `authorLink` (any http(s) URL;
  [`validate_posts.py`](scripts/validate_posts.py) checks the shape like every other link).
  When present, [`build_posts.py`](scripts/build_posts.py) renders the "by <author>" byline as
  a link to it and adds it as the JSON-LD Person's `url`; when absent, nothing changes. The
  FinOps guide now carries the author's LinkedIn profile.

- **Guides: a second content type at `/learn/`, written in `kb/posts/`, with the first article on
  Databricks cluster cost.**

  **Why:** the site could answer "what is this called now" and nothing else. Every question a
  reader actually arrives with - why does this cost so much, which compute should I run this on,
  what changed and does it matter - had no home here, because an entry is one sourced line about
  one name and cannot hold an argument. The tempting fix was to publish that writing somewhere
  else, but the value of writing it here is the linking: a guide points at the entries it
  discusses, and each of those entry pages gains a link back. Prose makes the data denser instead
  of competing with it. The risk being managed is the opposite direction: the site's whole worth
  is that every card is sourced and dated, so opinion had to arrive without contaminating that.

  **What:** `kb/posts/<slug>/` is now the source of truth for prose - one folder per guide, with
  `index.md` (YAML front matter plus a Markdown body), `images/` for figures, and `materials/` for
  working source that never deploys. [`scripts/build_posts.py`](scripts/build_posts.py) renders it
  to `www/learn/` and `www/learn/<slug>/` and writes `www/posts.json`;
  [`scripts/validate_posts.py`](scripts/validate_posts.py) gates it. Both are gitignored build
  output, and CI runs the chain `build_features.py` -> `build_posts.py` -> `build_entries.py`.
  Three mechanisms carry the credibility rules. `{{entry:<id>}}` in the body resolves at build
  time to that entry's *current* name plus a link, so a future rename cannot strand the prose, and
  an unknown id fails the build. The reverse of that link renders as "Guides that mention this" on
  each referenced entry page. And `staleAfter` makes a guide announce its own decay: past that
  date the page prints an amber "past its review date" strip and the validator warns, because cost
  advice rots in a way that historical rename facts do not. Judgement is boxed and labelled
  (`:::judgement`), so a reader can see where sourcing stops. Guides also join `sitemap.xml` and
  `feed.xml` (as `[Guide]` items), and the rail's previously inert **Learn** item now goes to
  `/learn/`. The namespace is named after that rail item rather than `/blog/`, so the address bar,
  the breadcrumb, and the thing the reader clicked all say one word; guide pages render that item
  as the active one, the way a real console section would. No new dependency: rather than pull in a Markdown library, `build_posts.py` carries a
  small renderer covering exactly the subset a guide uses. Two adjustments fell out of this -
  `build_features.py` now skips `kb/posts/` when discovering vendor folders, and `.nav-item` no
  longer underlines, since one rail item is an anchor now.

- **First guide: "Undocumented Databricks: more task slots, not more nodes."**

  **Why:** it is the clearest demonstration of what the format is for. Three layers of claim sit
  in one article. The mechanics are documented (one task takes one core; small files each carry a
  4 MB opening cost, so a directory of them becomes hundreds of tasks). The trigger is *not*:
  Databricks publishes the shape of autoscaling and its scale-down windows, but never says what
  makes it scale up, so the causal story is inference from measured behaviour. And the conclusion,
  raise `SPARK_WORKER_CORES` rather than add a node, rests on an undocumented implementation
  detail. An entry could never carry the second and third layers. A guide can, as long as the
  reader can see which layer they are standing on.

  **What:** `kb/posts/databricks-task-slots-not-more-nodes/`, with three
  figures (the CPU-versus-active-nodes chart, the environment-variable panel, and Spark UI showing
  8 cores on a 4-core instance) and eleven official sources across Apache Spark docs, JIRA,
  GitHub and Databricks docs.
  It links four entries: Lakeflow Jobs, Lakeflow Declarative Pipelines, and both access-mode
  cards, each of which now carries a link back. One claim from the draft was pulled rather than
  shipped unsourced: Spark dynamic allocation's `ceil((pending + running) / tasks per executor)`
  formula, which was standing in as evidence for a Databricks trigger Databricks does not document
  (and describes a feature the same page tells you not to enable). A second, `spark.task.cpus`
  accepting fractional values, was pulled for the same reason and later returned with its full
  sourced history once validated against the Spark JIRA, source, and master migration guide:
  rejected in 2018, GPU-only fractions in Spark 3.0.0, and merged for the upcoming Spark 4.3,
  which no released Spark or Databricks Runtime carries yet.

### Changed
- **The task-slots guide now states it was tested with Photon off, and stopped calling vCPUs
  physical cores.**

  **Why:** two credibility holes found by fact-checking the guide against the live docs. First,
  Photon is enabled by default on Databricks Runtime 9.1 LTS and above, and it holds most of its
  working memory off the JVM heap - so the guide's whole "what breaks first is heap, GC, and
  spill" analysis describes a cluster most readers do not have, and the test behind the guide
  never covered the default engine. A reader on stock settings would have followed advice whose
  failure mode was measured somewhere else. Second, the guide sized the fix against "physical
  cores", but an `rd-fleet.xlarge` reports 4 vCPUs, which is 2 physical cores on hyperthreaded
  x86. Read literally, "2 times the physical cores" meant 4, not the 8 the guide actually
  recommends and screenshots - the ceiling advice contradicted the fix.

  **What:** the undocumented-behavior warning gained a scope line naming the tested shape
  (multi-node, Photon disabled), with a text-fragment citation for the Photon default and an
  explicit statement that neither the behavior nor the memory ceiling carries over to Photon
  untested. The word "physical" came out of both core-count statements, so they now count the
  cores the machine reports, which is the same unit `SPARK_WORKER_CORES` and the Spark UI
  Executors column use. Anyone editing this guide: keep core counts in logical cores / vCPUs,
  the unit Databricks' own single-node docs use.

- **Guide citations moved inline onto the claim, guide pages exit to Learn, and the guide
  workflow became a skill.**

  **Why:** a guide's Sources block at the bottom of the page cannot say which sentence each link
  backs, so a reader checking one claim had to guess - while the entry cards already solved this
  with a 🔗 on the fact itself, landing on the exact quoted sentence. The article's closing
  button had the same misdirection problem: it sent a reader who had just finished a guide back
  to the Home lookup instead of to the other guides. And the workflow that keeps a guide honest
  (verify each claim on the live page, capture the exact sentence, label the judgement) existed
  only as practice, not as a skill an agent could follow.

  **What:** facts in a guide body are now hyperlinked where they are made - the phrase stating
  the claim is the anchor text, and its `#:~:text=` fragment selects the backing sentence on
  the source page. Those links needed a style of their own: `.post-body` had no `a` rule, so
  every citation fell through to the browser default and a dark-theme page came out speckled
  with bright blue and visited purple under thick underlines. Citations now take the body ink
  with a thin brand-tinted underline and colour only on hover, which also draws a useful line:
  outbound proof reads calm, while `.entry-ref` links into our own data keep the accent colour
  and advertise themselves. A `code` chip inside a citation takes the link's colour and a
  tinted border so chip and underline read as one anchor;
  `build_posts.py` appends any prose-linked URL to the rendered Sources block, so the bottom
  list stays complete. `check_anchors.py` now sweeps guides as well as entries - each post's
  front-matter sources and body links check under the id `post:<slug>` - so those quotes get
  the same rot audit the cards get (the first run cleared all 28 of this guide's URLs). The convention is recorded in
  AGENTS.md, and a new [`agents/write-guide.md`](agents/write-guide.md) skill - the guide
  sibling of `add-databricks-entry` - carries the whole workflow. The guide page's bottom CTA
  now reads "Browse all guides" and goes to `/learn/` instead of Home.

- **The data moved from one JSON array to one YAML file per entry: `kb/databricks/<id>.yaml`.**

  **Why:** you could not read a change to one entry in git. Editing one card meant a change
  buried in the middle of a 2,500-line file. All 105 entries shared one file's history, so
  `git log` could not tell you anything about a single card. Two pull requests touching
  completely different cards clashed on the same lines. Now the diff is just the change: a new
  entry is one new file, and a rename is that file plus a one-line edit on the card before it.
  `git log kb/databricks/delta-live-tables.yaml` now shows that one entry's whole history.

  **What:** all 105 entries became `kb/databricks/<id>.yaml`, where the filename is the `id`.
  `www/databricks.features.json` is now build output. The new
  [`scripts/build_features.py`](scripts/build_features.py) builds it, git ignores it, and CI
  rebuilds it before the validate gate and before deploy. No field changed and the site serves
  the same data. To prove that, the built file was compared entry by entry against the last
  committed one: all 105 matched exactly. If you edit entries, write YAML and never the JSON,
  because an edit to the JSON is thrown away on the next build. Run
  `python scripts/build_features.py` before `validate.py`, `check_anchors.py`, or a local
  preview, because all three read the built file. The builder fails if the YAML is broken or if
  an `id` does not match its filename, and `--check` tells you the built file is out of date.
  PyYAML is now needed to run `scripts/` (`pip install pyyaml`), but the site itself still has no
  dependencies and no JavaScript build. `CONTRIBUTING.md` and the `add-databricks-entry` skill
  now show YAML examples, and `README.md`, `AGENTS.md`, `CLAUDE.md`, and the CI workflow match.
- **Tightened the LTAP entry from [#7](https://github.com/aig/rebricked/pull/7).**

  **Why:** the card read as if LTAP had shipped. Every claim on it came from the launch press
  release, and the Availability section of that same press release says only "LTAP is coming soon
  as a part of Lakebase". Two of its facts were really about Lakebase, not LTAP, and one of those
  (the git-style branching) was already a fact on the `lakebase` card.

  **What:** added a `limitations` note saying it is still rolling out, and said the same in
  `what.note`, both sourced to Reynold Xin's engineering deep dive. The limits: it dual-writes a
  row copy and a columnar copy to check itself, it leaves tiny tables unconverted, and it hides
  MVCC row versions from Iceberg and Delta readers. Added no `releases` timeline, because the
  announcement names no preview stage and inventing one would be a guess. Replaced the two
  Lakebase facts with the deliberate HTAP pun and the dual-write detail, and rewrote the "world's
  first LTAP platform" fact around the point that Databricks coined the category the same day.
  Added text fragments to the bare `status` and `occasion` links, added the engineering blog and
  a Register write-up to `links`, and re-checked every citation with `check_anchors.py`.

## 2026-08-03

### Added
- **Lakehouse Monitoring -> Data profiling, plus Anomaly detection.**

  **Why:** a rename had happened and the list did not cover it. The Databricks docs now say it
  outright: "Data profiling was formerly known as Lakehouse Monitoring". The old
  `/lakehouse-monitoring/` docs URL redirects to the data-profiling page under Unity Catalog.

  **What:** three new cards. `lakehouse-monitoring` (`renamed`, Public Preview August 2023, GA
  June 2024, `successorId` -> `data-profiling`), `data-profiling` (`active`, GA, with the
  Delta-only, 30-day, and 4TB limits), and `anomaly-detection` (`active`, Public Preview February
  2026) as its own feature. The docs treat Data Quality Monitoring as the umbrella over both, so
  the rename chain points at data profiling and not at the umbrella. All three wired into the
  Catalog rail. One caveat: Databricks never published a dated rename announcement, so the
  `to`/`from` date of `2026-02` is the earliest release note that uses the new name, not a rename
  notice.
- **[`scripts/check_anchors.py`](scripts/check_anchors.py) - a citation rot check.**

  **Why:** the failure that matters most was invisible. `validate.py` only checks that a link
  looks like a URL, and it never fetches the page. So when Databricks edits a doc page, the
  `#:~:text=` fragment stops matching, and the card still looks sourced. Nothing tells you: a
  broken text fragment fails silently, and the browser just loads the page without highlighting
  anything.

  **What:** the script fetches every URL in the data file and checks each quote is still on its
  page. It matches the way a browser resolves a text fragment - ignoring case, and across inline
  markup - because strict matching reports breakage that is not real. It reports `DEAD` (page
  gone, or the page loads but the quote is not there) separately from `BLOCKED` (the host refuses
  scripted requests, which tells you nothing, so it never fails the run). For the one or two
  blocked links, check them with a web-fetch tool, which reads them normally. It needs the
  network, so it is a local or scheduled audit and on purpose **not** part of the deploy gate.
  Its first run over 100 entries found 7 real broken citations that the schema gate had been
  passing (fixed below). After those repairs: 913 URLs across 316 pages, **912 OK, 0 DEAD, 1
  BLOCKED**. The blocked one is techzine.eu, checked by hand with a web-fetch tool and confirmed
  live and on topic.

### Fixed
- **Repaired 7 broken citations.**

  **Why:** Databricks had reworded the quoted text on those pages, so the `#:~:text=` fragments
  quietly stopped highlighting anything. The cards still looked sourced.

  **What:** re-quoted each fragment from the live page and bumped `verified` on all six affected
  cards.
  - `lakeflow-connect` `what` - the docs now say "ingest**ing** data from SaaS
    applications and databases".
  - `databricks-vector-search` `what` and `ai-gateway` `fact[0]` - both dropped the word
    "generative" ("AI applications such as RAG systems"; "streamlines the usage and
    management of AI models within an organization"). The `ai-gateway` fact text was
    edited to match rather than keep asserting "generative-AI models".
  - `lakehouse-federation` `releases[1]` - the quote carried a trailing period the
    heading does not have.
  - `data-explorer` `fact[0]` - re-quoted to "view schema details, preview sample data"
    after the Catalog Explorer page was reorganised.
  - `databricks-free-edition` `fact[0]` and `limitations` - re-quoted to the current
    "unavailable for the rest of the day (and in extreme cases, the rest of the month)"
    and "Free Edition users only have access to serverless compute resources", replacing
    two fragments so short they were fragile anyway.
- **Role-based access control (RBAC)** (`role-based-access-control`, `active`, Public Preview
  July 2026). You assume a role - really just a Databricks group you hold the Assume permission
  on - and for that session you act with only that role's permissions instead of all the ones you
  have collected. Sourced limits: one role at a time; creating Agent Bricks agents, managing
  alerts, and Lakeflow pipelines do not work as a role; creating a Vector Search index fails; and
  the workspace SCIM API cannot manage groups.
- **Governance Hub** (`governance-hub`, `active`, Beta July 2026). Data, AI, and Cost pages in the
  account console for watching data health and coverage, AI usage and spend, and what drives
  cost. It adds no permissions of its own, and each page only shows what the viewer's admin role
  already covers.
- Both wired into the **Catalog** rail section next to `attribute-based-access-control`.
- **Agentic code converter** (`agentic-code-converter`, `active`, Beta July 2026) as the current
  name of the SQL migration converter, wired into the **Workspace** rail section.
- **Variant** (`variant`, `active`, Public Preview June 2024 -> GA July 2026).

  **Why:** this is a replacement, not just a new column type, so it belongs on the list.
  Databricks tells you to use it instead of storing semi-structured data in JSON strings, and
  that switch can quietly change your results. Variant paths are case-sensitive where JSON
  strings were not, `[*]` does not work, and `NULL` is stored differently.

  **What:** a card for the `VARIANT` column type, plus the shredding that makes it fast by
  storing often-used fields as real Parquet columns instead of one binary blob. Wired into the
  **Catalog** rail. Two live doc pages disagree on when the type arrived - one says Databricks
  Runtime 15.4, the other 15.3 - so this uses the DBR 15.3 release notes, which announce it in
  Public Preview and date that runtime to June 2024.
- **Custom URL** (`custom-url`, `active`, Public Preview July 2026). One branded address per
  account, for example `acme.databricks.com`, instead of a separate URL per workspace. Users move
  between workspaces and Genie One without signing in again. Wired into the **Workspace** rail
  section.
- **Zerobus Ingest** (`zerobus-ingest`, `active`, Public Preview October 2025). Push-based
  serverless ingestion straight into Unity Catalog Delta tables over gRPC, REST, or
  OpenTelemetry. No bus, no partitions, no brokers. Wired into the **Data Ingestion** rail
  section, which until now had no entries at all.
- **Transactions** (`transactions`, `active`, Public Preview March 2026 -> GA July 2026).
  Multi-statement, multi-table ACID transactions using `BEGIN ATOMIC ... END` or
  `BEGIN TRANSACTION ... COMMIT` on Unity Catalog managed tables with catalog commits turned on.
  Recorded as one card named after the current docs page. The Public Preview called it
  "Multi-table transactions", kept here as an alias rather than claimed as a rename.

### Changed
- **Added a July 2026 fact to ten existing cards.** Each fact is sourced to that month's release
  notes, and each card's `verified` was bumped: a Genie app for Microsoft Teams (`genie-agents`),
  scheduled tasks that leave a chat you can carry on (`genie-code`), the Enter Data spreadsheet
  operator from the Summer Release (`lakeflow-designer`), troubleshooting by chat using Unity
  Catalog telemetry (`lakebase`), high QPS now on by default but not for endpoints that already
  exist (`databricks-ai-search`), the sample datasets moving to the `samples` catalog over
  OpenSharing (`dbfs-mounts`), the old `Trigger.AvailableNow` dropping to a single micro-batch
  (`opensharing`), protobuf input only on endpoints deployed after July 9 (`model-serving`), the
  notes that explain why a warehouse stays awake (`sql-warehouse`), and pipeline unit tests in the
  editor by redirecting catalog tables (`lakeflow-pipelines-editor`). `git-folders` was skipped
  because it already has the maximum of three facts, so adding the Git CLI Public Preview would
  have meant dropping a sourced fact.
- **Re-chained the SQL migration converter.**

  **Why:** Databricks retitled the doc page, and its own July 16 release note, from "Lakebridge
  Agentic Converter" to "agentic code converter" on both AWS docs and Microsoft Learn. That left
  four citations on the existing card pointing at text that no longer exists.

  **What:** a card's `id` must match its name, and ids never change, so the card could not simply
  be renamed in place. Instead `lakebridge-agentic-converter` became `renamed` (`to` 2026-07,
  `successorId` -> `agentic-code-converter`) and kept its id, name, and page, while the new card
  carries the current name. Every citation on both cards was re-checked against the live doc text.
  The old `/migration/lakebridge-agentic-converter` URL still works, and it is cited as the proof
  of the retitle.
- Refreshed the mirrored reference docs (`scripts/fetch_reference.py`): 104 pages updated,
  including July 2026 release notes, which now cover items up to July 29.

## 2026-07-28

### Added
- **Lake Transactional/Analytical Processing (LTAP).** New `active` feature entry for the
  data processing architecture Databricks launched at Data + AI Summit 2026 (June 16, 2026),
  which unifies OLTP and OLAP on a single copy of data by combining Lakebase with the
  Lakehouse. Sourced to the official launch press release; wired into the Compute rail next
  to Lakebase.

## 2026-07-26

### Changed
- **One-click status filtering.**

  **Why:** all three buckets are on by default, so seeing only one of them took two clicks to
  turn the other two off. The most common thing you want was the slowest thing to do.

  **What:** the Latest / Legacy / Renamed buttons now behave like a chart legend. From the
  all-on state one click isolates that bucket, so a single click on Renamed shows only renamed
  cards. Clicking the one active bucket brings all three back. Any other click toggles as
  before, so multi-select combinations are still reachable. Tooltips updated to say so.
- **Moved the deployed site into `www/`.**

  **Why:** GitHub Pages published the whole repository. The repo docs, `scripts/`, `agents/`,
  and the `reference/` mirror were all shipped to the live site, even though none of them are
  part of it.

  **What:** everything Pages publishes now lives under `www/`: `index.html`, `app.js`,
  `styles.css`, `databricks.features.json`, `assets/`, `badges/`, `disclaimer/`, `subscribe/`,
  `CNAME`, `robots.txt`, `site.webmanifest`, and the generated `databricks/`, `sitemap.xml`,
  and `feed.xml`. Repo docs, `scripts/`, `agents/`, and `reference/` stay at the root and are
  no longer deployed. The Pages workflow uploads `www` instead of the whole repository.
  `validate.py`, `build_entries.py`, and `build_badges.py` read and write the new paths, and
  `.gitignore` and every doc link were updated. Local preview is now
  `python -m http.server 8777 -d www`. No URL on the published site changes.

## 2026-07-25

### Added
- Added a quiz difficulty picker. The existing five-question rename quiz is now **Associate**;
  **Professional** asks ten definition-to-feature multiple-choice questions using the sourced
  `what.note` descriptions of current entries.
- Both levels continue to use the existing five-tier badge set; Professional scores are
  mapped proportionally onto that scale.
- Preserved the original `/badges/<score>-of-5/` URLs as **Associate** badges for links
  already shared. Professional results use separate
  `/badges/<score>-of-5-professional/` URLs, so their certification level is explicit
  without breaking old links.
- Professional now always opens with the Genie One definition; its answer options prioritize
  the real rename lineage and fill remaining slots only with fictional predictions from that
  same card.

## 2026-07-24 (validation pass + doc sync)

### Changed
- **`COVERAGE-GAPS.md`**: reconciled the gap report with the three entries added today. Updated the
  header counts (71 -> 92 entries, 154 aliases), added an **Update log** section, marked the
  Databricks Marketplace (§15), Lakeflow Connect (§2), and Mosaic/AI Gateway (§13) rows **✓ now
  covered**, reclassified the AI Gateway sub-features as **[adjacent]**, added the three to the
  "Already covered" list, and trimmed them from the "genuinely absent marquee products" summary.
- **`ai-gateway` -> `unity-ai-gateway`** (rename chain).

  **Why:** re-verifying the AI Gateway card against live docs turned up a rename the list had
  missed. It is now **Unity AI Gateway**, announced at Data + AI Summit 2026 on June 16, 2026,
  and the docs page is titled "AI governance with Unity AI Gateway".

  **What:** modelled by the one-card-per-name rule. A new `active` **`unity-ai-gateway`** card
  holds the current name (`from` 2026-06) with the current governance description, the
  guardrail and fallback fact, the DAIS 2026 agents and tools Beta additions, and the maturity
  timeline Public Preview 2024-09 -> GA 2025-06. The existing **`ai-gateway`** card became
  `status: renamed` (`to` 2026-06, `successorId: unity-ai-gateway`) and kept "Mosaic AI Gateway"
  as an alias along with its September 2024 Public Preview history. The core gateway stays GA;
  only the 2026 agent and tool controls are Beta. Wired `unity-ai-gateway` into the
  `AI Gateway` rail section.

### Added
- **`databricks-free-edition`** (feature, `active`, Developer experience) + **`databricks-community-edition`**
  (deprecation, `retired`): the Databricks free-tier lineage. Free Edition is the no-cost, serverless-only
  workspace announced at Data + AI Summit 2025 (June 2025). It replaced Community Edition, the original 2016
  free tier (beta Feb 2016, GA June 7 2016), which was retired January 1, 2026. Modeled as a
  replacement (different offering, serverless re-signup), not a rename: `databricks-community-edition`
  carries `deprecatedAt` 2025, `removedAt` 2026-01, `replacement`, and `successorId: databricks-free-edition`.
  Free Edition carries documented `limitations` (single 2X-Small warehouse, 5 concurrent tasks, no GPUs by
  default, non-commercial use). Both wired into the `Workspace` rail section. Reconciled in `COVERAGE-GAPS.md`.
- **`lakeflow-connect`** (feature, `active`, Data engineering): Lakeflow Connect, the managed
  data-ingestion pillar of Lakeflow - point-and-click connectors (Salesforce, Workday,
  ServiceNow, SQL Server, PostgreSQL, ...) that land data in Unity Catalog on serverless compute
  with CDC. Sourced history: unveiled with Lakeflow at Data + AI Summit (June 12, 2024, "entering
  preview soon"), first connectors (Salesforce Platform + Workday Reports) GA April 2, 2025,
  Lakeflow overall GA June 12, 2025. `releases` `public-preview` (2024) -> `ga` (2025-04); a
  `fact` notes the 2023 Arcion acquisition that powers native database ingestion. Wired into the
  `Jobs & Pipelines` rail section. `python scripts/validate.py` -> `OK: 91 entries valid.`
- **`databricks-marketplace`** (feature, `active`, Data governance): Databricks Marketplace, the
  open marketplace for data sets, notebooks, ML models, dashboards, and AI assets, built on open
  sharing (Delta Sharing / OpenSharing). Sourced history: unveiled at the 2022 Data + AI Summit
  ("available in the coming months"), Public Preview April 27, 2023, GA June 28, 2023 at Data +
  AI Summit 2023. `releases` timeline `public-preview` (2023-04) -> `ga` (2023-06). Wired into
  the `Discover` rail section in `app.js`. `python scripts/validate.py` -> `OK: 90 entries valid.`

### Changed
- **Brought the `AGENTS.md` Layout table back in sync with the repo.**

  **Why:** the table is where anyone new looks to find out what a file is for, and it had
  fallen behind. Real files were missing from it, and the shapes it documented no longer
  matched the data.

  **What:** the `build_entries.py` row now says it also generates `feed.xml`, the RSS 2.0 feed,
  not just `sitemap.xml`. Added rows for `scripts/fetch_reference.py` (and
  `scripts/sources.json`), the generated `sitemap.xml` and `feed.xml`, and `COVERAGE-GAPS.md`.
  The "Data shape" section got the same object-shape treatment as `CONTRIBUTING.md`: the date
  fields (`from`, `to`, `introducedAt`, `deprecatedAt`, `removedAt`) and `occasion` are now
  documented as `{ date, link }` and `{ date, link, note }` objects instead of bare strings.
- **Brought the `CONTRIBUTING.md` schema back in line with the data and `app.js`.**

  **Why:** several fields had changed from a string to an object, and the doc still showed the
  old string form in every example. Anyone following it would write entries the validator
  rejects.

  **What:** three field rules brought up to date, plus a re-check that the rest still holds:
  - **Date fields** (`from`, `to`, `introducedAt`, `deprecatedAt`, `removedAt`) are each a
    `{ date, link }` object in 100% of the data (the date plus its confirmation doc, mirroring
    `status`); the examples showed bare strings (`"from": "2021"`). Converted all example
    occurrences and added a field rule describing the object shape.
  - **`occasion`** is a `{ date, link, note }` object (all 32 uses; `app.js` reads
    `occasion.note`/`.link` and the validator requires an object), but all three examples wrote
    it as a bare string. Fixed the examples and added the missing `occasion` field rule.
  - Documented the `category` field's closed allow-list - the validator hard-fails any category
    outside the seven-item `VALID_CATEGORIES` set, yet the doc only showed categories via
    scattered inline examples; added a field rule enumerating the set and how to extend it.
  - Verified every other claim still holds (the resource-limits mirror path, the
    `fetch_reference.py databricks-resource-limits` source id, and the `releases` stage list all
    match the code). The validator still tolerates the bare-string forms for legacy resilience,
    so this is a docs-only correction - no data change.

### Verified
- Schema gate green: `python scripts/validate.py` -> `OK: 89 entries valid.`
- Regenerated the SEO layer (`python scripts/build_entries.py`): 89 entry pages, 1 vendor hub,
  `sitemap.xml` 97 URLs, `feed.xml` 190 items - byte-for-byte identical to what was committed,
  confirming the generated docs are in sync with `databricks.features.json`.

## 2026-07-23 (fact-check dates flagged during deep-linking)

### Fixed
- **Corrected four wrong dates turned up by the deep-linking pass.**

  **Why:** adding a text fragment to a link means reading the cited page for the exact
  sentence that backs the claim. On seven entries that sentence was not on the page, so the
  date the card showed was not confirmed by the doc it pointed at.

  **What:** four of the seven had genuine errors, corrected against live docs:
  - **legacy-dashboards**: `deprecatedAt` `2024` -> `2025-04` (support ended April 10, 2025, per
    SQL release notes 2025); `removedAt` `2026-01` -> `2026-03` and `occasion` "End of life
    January 12, 2026" -> "End of life March 5, 2026" (per AI/BI release notes 2026). The
    "January 12, 2026" date exists only in stale search caches - no live official page states it.
  - **models-in-unity-catalog**: `introducedAt` `2024` -> `2023` (Public Preview June 28, 2023;
    GA October 17, 2023 - matching its own `releases` timeline).
  - **databricks-apps**: `introducedAt` `2024-11` -> `2024-10` (Public Preview October 8, 2024);
    `occasion.note` clarified that June 11, 2025 is the GA *blog announcement* while GA per release
    notes was May 13, 2025; `fact` "June 2025 GA" softened to "2025 GA".
  - **lakehouse-real-time**: `occasion` was mismatched - the note said "Announced June 16, 2026"
    but the link pointed at the release-notes page (which stages the Beta on June 30, 2026).
    Repointed `occasion` at the June 16, 2026 launch blog ("Introducing Lakehouse//RT"), which is
    the actual announcement; the June 30 release-notes date remains the source for
    `introducedAt`/`releases` (Beta).
  - Re-verified and left unchanged (flag was a text-fragment gap, not a data error):
    **legacy-databricks-cli** (`deprecatedAt 2023` is the house-convention legacy-onset marker -
    docs confirm no formal deprecation date exists), **databricks-cli** ("(v0.205+)" is the docs'
    own new-CLI boundary; GA May 21, 2026 confirmed), **databricks-connect** ("(13.3 LTS+)" is
    verbatim the current supported baseline). Bumped `verified` on the corrected entries.

## 2026-07-23 (deep-link date/status/release confirmation links)

### Changed
- **Deep-linked the date and lifecycle confirmation links too.**

  **Why:** the note links now landed the reader on the exact sentence, but the links that are
  supposed to *prove a date* still dropped you at the top of a long release-notes page. The
  claim most in need of evidence was the one hardest to check.

  **What:** extended the text-fragment treatment to `from`, `to`, `introducedAt`,
  `deprecatedAt`, `removedAt`, `occasion`, `status`, and each `releases[]` stage. 297 of 350
  such links now carry a `#:~:text=` fragment that lands on the sentence confirming that
  specific date, rename, GA, or deprecation: a `status: renamed` link highlights the rename
  sentence, a `releases` GA stage highlights the "now generally available" line. The other 53
  stay plain page links because the cited page does not state that date or event word for word.
  Many of those are legacy pages with no formal deprecation date, or release-notes pages so
  large they never name the product. Fragments are copied word for word from the live docs, and
  edits are scoped per entry, so a URL shared by several entries gets a different highlight on
  each. Only the link suffixes changed. No dates, ids, or formatting moved.

## 2026-07-23 (deep-link every note to its exact source passage)

### Changed
- **Deep-linked every note to the exact passage that backs it.**

  **Why:** a card's source link dropped you at the top of the page and left you to find the
  sentence yourself. On a long docs page that is real work, and it is work the reader has to
  do before they can tell whether the claim is actually sourced.

  **What:** upgraded 288 of 291 note links (`what`, `fact`, `limitations`) from whole-page URLs
  to scroll-to-highlight **text fragments** (`#:~:text=`). Each cited page was fetched and a
  short phrase from it, copied word for word, was appended so the link lands on the exact
  sentence or heading. The snippets come straight from the live Databricks or Microsoft Learn
  page, so the browser highlight matches. Commas and hyphens are percent-encoded, because they
  are structural in the `:~:text=` syntax. Three notes stay plain page links because their
  pages carry no supporting text to quote: both ODBC-driver `what` descriptions and one AI/BI
  dashboards fact. No entry content, ids, or formatting changed. Only the fragment suffix on
  link URLs.

### Fixed
- **Every renamed entry's static page had the wrong title.**

  **Why:** when `status` became a `{ value, link, date }` object, `meta_for` in
  `scripts/build_entries.py` kept comparing `d.get("status")`, now a dict, to the string
  `"renamed"`. That comparison never matched, so every renamed entry fell through to the
  "current name" branch. Databricks One's crawlable page presented it as the current name
  instead of "now Genie One" - the exact mistake this site exists to correct.

  **What:** switched the check to `status_value(d)`. All 22 renamed entries render correctly.

## 2026-07-23 (source fact-check: corrected wrong/unsupported claims)

### Fixed
- **Fact-checked every entry against the live docs it cites.**

  **Why:** the one rule here is never be confidently wrong, and nothing had ever tested it.
  The validator checks that a link is shaped like a URL and stops there, so a card could carry
  a wrong number, a wrong status, or a claim its own source does not make, and still pass.

  **What:** fetched every cited URL and read the statements against the page. Corrected the
  items that were wrong or pointing at the wrong doc:
  - **model-serving** `limitations`: the "up to 200 provisioned concurrency per endpoint and per
    model" figure was wrong - 200 is the non-route-optimized QPS cap. Rewritten to the documented
    limits: provisioned concurrency up to 1024 per model / 4096 per workspace (raisable), and QPS
    up to 300,000 with route optimization (200 without).
  - **hive-metastore** `status`: `deprecated` -> `legacy`. The cited doc calls it a "legacy
    feature" with no formal deprecation date, which is `legacy` per our own convention.
  - **delta-lake** `fact`: the Linux Foundation donation was cited to the April 2019 Apache
    open-sourcing blog, which doesn't cover it. Split into two facts - April 2019 open-sourcing
    (original blog) and the Oct 16 2019 Linux Foundation donation (its own announcement).
  - **data-explorer** `status.link`/`to.link`: repointed from the current Catalog Explorer docs
    page and the 2024 revamp blog (neither documents the rename) to the September 2023 release
    notes, which state "Data Explorer is renamed to Catalog Explorer." Revamp blog kept in `links`.
  - **mosaic-ai-vector-search** `status.link`: repointed to the June 2026 release notes, which
    state "Vector Search has been renamed to AI Search"; the old link (product docs page) didn't
    document the rename.
  - **databricks-sql-dashboards** `status.link`: repointed to the archived legacy-dashboards doc,
    which backs the superseded status; the Nov 2020 release notes didn't.
  - Bumped `verified` (and `status.date`) to 2026-07-23 on each corrected entry.
- **Re-sourced about 72 mis-cited `what`, `fact`, and `limitations` claims across about 50
  entries.**

  **Why:** each of these was true but mis-sourced - the `link` on the claim did not contain the
  statement it was supposed to back. A reader who clicks through and cannot find the sentence
  has no way to tell a sloppy citation from an invented fact, which costs the whole list its
  credibility.

  **What:** fetched the live docs and either repointed the claim at the official page, blog, or
  release note that does substantiate it, or trimmed the overreaching part back to what a real
  source supports. Highlights:
  - Repointed to the page that carries the claim: DLT/Lakeflow `what` -> `ldp/concepts`;
    DLT `fact` -> the 2021 launch blog; Workflows -> the 2022 Repair-and-Rerun blog; Databricks
    Delta -> the 2017 announcement blog (not the 2019 open-sourcing one); Git folders rename
    date -> the March 2024 platform release notes; Data Explorer/Catalog Explorer rename ->
    Sept 2023 release notes; legacy-sql-alerts -> the deprecated `alerts-legacy` CLI reference.
  - Corrected outright-wrong facts: Databricks CLI "went GA in 2024" was Asset Bundles' GA -
    the CLI itself hit 1.0.0/GA on May 21, 2026; removed the Feature Engineering "time travel"
    claim (Databricks explicitly says its point-in-time lookups are not Delta time travel);
    "SQL Analytics" is no longer called a "serverless data warehouse on the lakehouse" (both
    terms postdate its 2020 launch); "Standalone pipelines" prior name corrected to "Pipelines
    for Databricks SQL".
  - Trimmed clauses no single official page backs (kept each claim self-contained + single-
    sourced): dropped unverifiable specifics like the SQL warehouse "120 idle minutes" auto-off,
    the vector-search/knowledge-assistant marketing stats moved onto the blogs that state them,
    the "written in Go" CLI detail, and several "PP date -> GA date" arcs reduced to the sourced
    GA milestone.
  - Bumped `verified` to 2026-07-23 on every re-sourced entry. `python scripts/validate.py`
    passes (89 entries).

## 2026-07-23 (`what` becomes { note, link } + search UX polish)

### Removed
- **Card footer reference chips.**

  **Why:** `source`, `what`, every fact, `limitations`, and `status` now each carry their own
  inline link, which left the bottom-left "Doc / Blog / Other" chips repeating what the card
  already showed. On all 89 cards the Doc chip pointed at the same place as the description 🔗.

  **What:** removed `refsSection` and its helpers (`refLinks`, `hostOf`, `REF_ORDER`,
  `REF_KINDS`) from `app.js`, and the `.row-refs` and `.ref-*` CSS. The footer now holds only
  the copy and share actions. The `links` array stays in the data and still renders on the
  generated SEO entry pages.

### Changed
- **`status` is now a `{ value, link, date }` object, not a bare string.**

  **Why:** calling something deprecated or renamed is the strongest claim a card makes, and as
  a bare string it was the one claim with nothing behind it. The card could not say which doc
  backed the call, or how long ago anyone had checked.

  **What:** `status.value` keeps the sole-discriminator role (`active`, `renamed`,
  `deprecated`, `legacy`, `retired`), `link` is the official doc backing the call, and `date`
  (`YYYY-MM-DD`, never in the future) is when it was confirmed. All 89 entries migrated:
  `value` from the old string, `link` seeded from each entry's `source`, `date` from its
  `verified`, both to be refined per entry over time. The validator enforces the shape - value
  in the allowed set, `link` a URL, `date` a real non-future date, no extra keys - and branches
  on `status.value`. `app.js` reads it through new `statusValue`, `statusLink`, and `statusDate`
  accessors, every `d.status` read was updated, and the status badge shows the confirmed date
  in its tooltip. `build_entries.py` reads it through a new `status_value`. Docs updated
  (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `agents/add-databricks-entry.md`).
- **`fact` is now an array of 1-3 `{ note, link }` objects, and the top-level `note` field is
  removed.**

  **Why:** a card had exactly one sourced fun fact and, beside it, a free-text `note` that
  carried no link at all. Anything interesting beyond the first fact had nowhere to go except
  that unsourced field, which is the opposite of how everything else here works.

  **What:** each card can now carry up to three sourced facts, each rendered as its own 💡 row
  with a 🔗 to its source. All 89 entries migrated: the original fun fact became `fact[0]`, and
  each entry's former `note` was reworked into self-contained extra fact(s) where it held a
  distinct, sourceable detail (64 entries gained a 2nd fact, one - `git-folders` - a 3rd; the
  remaining 24 stay at one). Every `fact.link`
  is seeded from the entry's own `source`, so no link is unverified. The validator now requires
  `fact` to be a non-empty array (max 3) of `{ note, link }` with a real `link`, and rejects any
  leftover top-level `note`; `app.js` renders the rows via new `factList`/`factNote` accessors
  (search/share blurbs use `factNote`), and `build_entries.py` via a new `fact_html`. Styling:
  `.row-note`/`.entry-note` removed; a card's facts render as a `<ul>` (the `.row-fact` /
  `.entry-fact` list) with a 💡 as each item's bullet marker (a hanging `::before`, so wrapped
  lines align past it). Docs updated (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`,
  `agents/add-databricks-entry.md`).
- **Per-fact link refinement.** Most extra facts keep the entry's canonical `source` (the most
  authoritative doc for the claim), but 12 whose fact makes a specific dated/GA/preview claim now
  point at the dedicated doc that evidences it (a matching monthly release-notes page or GA
  announcement already listed on that entry) instead of the generic overview: `classification`,
  `databricks-clean-rooms`, `serverless-workspaces`, `ai-runtime`, `secrets-in-unity-catalog`,
  `mission-critical`, `secureconnect`, `discover`, `managed-iceberg-materialized-views`,
  `databricks-apps`, `lakeflow-designer`, `opensharing`.
- **`what` is now a `{ note, link }` object, not a bare string.**

  **Why:** the description is the first thing anyone reads on a card, and it was the one piece
  of prose with no source of its own. It inherited whatever the entry's `source` happened to
  be, even when the description came from somewhere else.

  **What:** every entry's `what` now carries the one-line description (`note`) plus the
  official doc it is drawn from (`link`), both required, with `link` a real http(s) URL. All 89
  existing entries migrated, their `link` seeded from each entry's `source` and to be refined
  per entry over time. The validator enforces the shape (`what.note` non-empty, `what.link` a
  URL); `app.js` reads it via new
  `whatNote`/`whatLink` accessors and renders the description with a 🔗 to the doc; the SEO
  builder (`build_entries.py`) reads it via `what_note`. Docs updated (`AGENTS.md`,
  `CONTRIBUTING.md`, `agents/add-databricks-entry.md`).

### Added
- **"✨ Ask Genie" label on the AI-guess button.** The card's prediction button now reads
  "✨ Ask Genie" at rest (was a bare ✨); its reveal states are unchanged.

### Fixed
- **Search results no longer stranded off-screen on mobile.**

  **Why:** if you scrolled deep into the list and then typed, say, "dbx", the filtered results
  rendered above the viewport. The page looked empty and you had to scroll up to find your own
  search results.

  **What:** a search that *begins*, meaning the query goes from empty to non-empty, now scrolls
  the filters and results block back into view. It only ever scrolls upward, so it never tugs
  the page for someone already at the top. New `revealFiltersIfBelow` helper in `app.js`.

### Changed (UI)
- **Status badge moved to the card's bottom-left corner.** It kept its bookmark treatment
  (straddling the card edge, half on / half below) but moved from the top-right (`.fam-rel`,
  `top:0; right:16px`) to the bottom-left (`.fam-badge`, `bottom:0; left:16px`).
- **Copy/LinkedIn actions moved to the card's top-right corner** - the spot the status badge
  vacated (`.fam-actions`, straddling the top edge). The card footer is gone entirely (its only
  remaining content); removed `.row-foot`/`.row-foot-actions`/`.row-foot .row-odds` CSS. The
  click handler still resolves the active member via the card's `data-id` (the whole article is
  replaced on an in-place chain swap), so copy/share target the right entry.
- **Search bar is more prominent** without changing its size: the magnifier icon now uses the
  brand accent color, the field has a subtle lift shadow, and it gains a hover border state
  (the accent focus glow is unchanged).
- **The `/` badge clears the search.** Clicking it empties the query, re-renders back to the
  list, and refocuses the input; it now shows a pointer cursor and an accent hover state.
- **Home invitations get out of the way while searching.** Once a query is present, the
  quiz/badge banner and the intro blurb under the "They changed it" title hide (on every
  device); the title and the lifecycle filters stay put. Both return when the search clears.

## 2026-07-23 (Maturity "By stage" chart lens + AI Gateway / AI Runtime entries)

### Added
- **"By stage" lens on the Home chart.** The "Changes by year" card gained a "By year /
  By stage" tab switch. The stage lens shows current release maturity (Private Preview ->
  Beta -> Public Preview -> GA) as ordered horizontal bars - the ordered, GA-heavy funnel
  reads far better as bars than a pie. Display-only: it reads the whole dataset and doesn't
  touch the status filter or the list. It counts only **live** entries (`bucketOf === "current"`)
  - renamed and deprecated names are excluded, since maturity is moot for a former or retiring
  name - and hides zero-count stages. New: `tlView` state, `tlTabsHTML`/`wireTlTabs`,
  `stageData`, `renderStageTimeline` in `app.js`; `.tl-tabs`/`.tl-tab` and `.tl-stage` styles
  in `styles.css`; a `timeline-view` analytics event.
- **Two feature entries: AI Gateway and AI Runtime (GPU serverless).** AI Gateway (Mosaic AI
  Gateway) - `AI / ML`, active/GA (Public Preview 2024-09 -> GA 2025-06). AI Runtime (GPU
  serverless) - `Compute / BI`, active/Public Preview (Beta 2025-06 as "Serverless GPU
  compute" -> Public Preview 2026-03; the distributed multi-GPU training API remains Beta).
  Both wired into `app.js` `NAV` (`ai-runtime` under Compute, `ai-gateway` into the existing
  AI Gateway rail item). `python scripts/validate.py`: 80 entries valid.
- **Feature entry: Secrets in Unity Catalog.** `Data governance`, active/Public Preview
  (2026-07). Secrets as governed securables in the three-level namespace
  (`catalog.schema.secret`), distinct from the older workspace-scoped Secrets API. Wired into
  `app.js` `NAV` under Catalog. `python scripts/validate.py`: 81 entries valid.
- **Eight more Preview/Beta feature entries** (found by scanning the 2026 release notes for
  marquee, standalone products not yet tracked; connectors and `[adjacent]` sub-features
  excluded). Public Preview: **Mission Critical** (DR + ESC workspace add-on, 2026-06,
  Data governance), **SecureConnect** (OpenSharing behind a firewall, 2026-06, Data
  governance), **Managed Iceberg materialized views** (2026-07, Data engineering). Beta:
  **Discover** (UC discovery page + business domains, 2026-02, Data governance),
  **Lakebridge Agentic Converter** (legacy-SQL-to-ANSI migration agent, 2026-07, Developer
  experience), **Lakehouse Replay** (runtime regression testing, 2026-06, Developer
  experience), **Standalone pipelines** (serverless general-compute pipelines, ex "DBSQL
  pipelines", 2026-05, Data engineering), **Declarative Feature Engineering** (Feature Views,
  2026-03, AI / ML). Wired into `app.js` `NAV` (Workspace, Catalog, Compute, Discover, Jobs &
  Pipelines, AI/ML Features). `python scripts/validate.py`: 89 entries valid.

### Added
- **`limitations` field: a sourced `{ note, link, date }`** on any entry - a short summary of a
  feature's officially documented limitations, the docs page it came from, and the date fetched.
  Plumbing: `validate.py` validates the shape (note non-empty, link an http(s) URL, date a real
  non-future `YYYY-MM-DD`); `app.js` renders a "Limitations" line on the card (`limitationsHTML`,
  `.row-limitations` styles, amber-keyed); documented in `AGENTS.md` and the add-entry skill.
- **Populated limitations for 12 features** (subset), each looked up on its official Databricks
  docs page and fetched 2026-07-23: AI Runtime, Secrets in Unity Catalog, Lakehouse Replay,
  Lakebridge Agentic Converter, Mission Critical, SecureConnect, Discover, Standalone pipelines,
  Databricks Apps, Managed Iceberg materialized views, Declarative Feature Engineering, and Genie
  Agents. AI Gateway and Lakebase were checked but their docs list no limitations, so the field
  was omitted rather than invented.
- **Extended limitations to the remaining active features** (35 more), each looked up on its
  official Databricks docs page via research subagents and fetched 2026-07-23 - e.g. Lakeflow
  Declarative Pipelines, Lakeflow Jobs, SQL Warehouse, Git folders, AI/BI Dashboards, Unity
  Catalog (+ Volumes, managed Iceberg tables), Model Serving, Databricks AI Search, the Agent
  Bricks capabilities, Lakehouse Federation, Lakebase, ABAC, and more. **47 of 89 entries now
  carry sourced limitations.** Renamed former names (22) and deprecations (14) were skipped -
  limitations are moot for a superseded or retired name - and six live features whose docs list
  no limitations (Delta Lake, Agent Bricks, Declarative Automation Bundles, Lakeflow Pipelines
  Editor, Databricks CLI, AI Gateway) were left without the field rather than given an invented
  one.
- **Static SEO pages render limitations too.** `build_entries.py` now emits an `.entry-limitations`
  block (`limitations_html`, amber-keyed, with the sourced link) on each crawlable `/databricks/{id}/`
  page, matching the app card. Verified locally: 47 of 89 generated pages carry the block. (The
  `databricks/` output is gitignored and regenerated by CI on deploy; the tracked change is the
  generator.)
- **Added the resource-limits page as a reference source and cross-checked the numeric notes.**
  `scripts/sources.json` now tracks `https://docs.databricks.com/aws/en/resources/limits` (fetch
  with `python scripts/fetch_reference.py databricks-resource-limits`; the `reference/` mirror is
  gitignored). Validated the number-citing limitations against it - feature store (1000/50/100),
  jobs (2000 tasks, 10000/hr, 12000 saved), Lakeflow pipelines (1000 concurrent updates), Git
  folders (1 GB branch, 20000 files), and SQL warehouses all matched. Sharpened two notes with
  authoritative figures: Databricks Apps (up to 100 apps per workspace) and Clean Rooms (up to
  100 per metastore, 10 collaborators). The add-entry skill now tells future runs to cross-check
  any numeric quota against this reference.
- **Soft vs hard limits.** Using the resource-limits page's `Fixed` column (No = raisable on
  request, Yes = hard), confirmed the numbers already cited in notes are all Fixed=Yes (hard),
  and corrected a stale Model Serving figure (provisioned concurrency is 200 per endpoint and per
  model, not 1024). Docs and the add-entry skill now instruct writing soft limits as raisable
  defaults rather than absolute caps. Separately re-verified the Lakebase and Databricks AI Search
  notes against their official docs - both cite hard limits (Lakebase's 10 instances / 1000
  connections / 2 TB; AI Search's 10,000-ANN / 200-hybrid / 10 MB caps) - so no softening was
  needed.

## 2026-07-22 (Agent Bricks + status/release model rework)

### Changed
- **Renamed the data file `databricks.json` → `databricks.features.json`** (first step of a
  data-file refactor). Updated every reference: the `fetch()` and error message in `app.js`,
  the `DATA` path in `scripts/validate.py` and `scripts/build_entries.py`, plus docs
  (`README.md`, `AGENTS.md`, `CONTRIBUTING.md`, the add-entry skill), `.gitignore`, the CI
  workflow labels, and `COVERAGE-GAPS.md`. `git mv` preserved history.
- **The `active` status badge is no longer shown on cards.**

  **Why:** `active` is the default state. Most cards carry it, so the badge said nothing and
  crowded out the badges that do mean something.

  **What:** only the noteworthy lifecycle states - renamed, deprecated, legacy, retired - now
  render a status badge. The release pill still shows on active cards, so an active card reads
  as just its release pill and lineage chain. `statusBadge()` in `app.js` and `badge_html()` in
  `build_entries.py` return no status badge for `active`.
- **Release stages can be announced but not yet reached (`is_announced: true`); dropped
  `pre-ga`.**

  **Why:** "GA soon" is not a stage a product has reached, it is a stage that has been
  announced. Modelling it as its own `pre-ga` type meant inventing a rung on a ladder
  Databricks does not have.

  **What:** a `releases` stage is now either reached - `{type, date}` - or merely announced -
  `{type, is_announced: true}`, with no date and only allowed as the last stage. So "GA
  approaching soon" is just `{type: "ga", is_announced: true}` and `pre-ga` is gone. Valid
  `type`s are now `private-preview`, `beta`, `public-preview`, and `ga`. The pill renders an
  announced stage as "<Stage> soon" with a dashed border (`badge-rel-soon`), and the teal
  `--rel-pre-ga` token and class were removed. `validate.py` enforces date-XOR-is_announced and
  announced-only-last. No data used `pre-ga` or an announced stage yet, so no entries changed.
- **`release` (a single value) became `releases` (a `{type, date}` timeline).**

  **Why:** one value told you where a thing is now and threw away how it got there. Preview
  dates are often the most interesting part of a feature's story, and there was nowhere to keep
  them.

  **What:** each entry now records the ordered stages it passed through with the date it
  entered each - for example, `information-extraction` is
  `[{beta, 2025-06}, {public-preview, 2026-03}]`. The last stage
  is the current maturity, so the pill shows it and the tooltip lists the whole history
  ("Beta 2025-06 -> Public Preview 2026-03"). Populated for all 42 entries that had a
  `release`, drawing each stage date from the entry's own sourced note; foundational GA
  products with no documented preview history get a single `{ga, <date>}`. `validate.py`
  checks each `{type, date}` (valid stage type, `YYYY`/`YYYY-MM`, chronological order);
  `releasePill`/`release_pill` read the last stage; docs updated.
- **Badges now show the real `status` value, with the `release` badge on the right.** Dropped
  the `"latest"`/`"new"` aliases - the lifecycle badge reads the literal status
  (`active`, `renamed`, `deprecated`, `legacy`, `retired`) as the top-left bookmark, and the
  release-stage pill (Beta / Public Preview / ...) mirrors it on the card's top-right corner.
  `statusBadge()`/`releasePill()` in `app.js`, `badge_html()`/`badge_label()` in
  `build_entries.py`, and the `.row-eyebrow` bookmark positioning in `styles.css` were updated
  together.
- **Dropped the `kind` field; `status` is now the sole discriminator.**

  **Why:** `kind` and `status` could disagree, and when two stored fields can contradict each
  other, one of them is going to be wrong eventually. `kind` was the redundant one: every value
  of it followed from `status`.

  **What:** removed `kind` (`rename`, `deprecation`, `feature`) from all 78 entries. `kindOf()`
  in `app.js` and `kind_of()` in `build_entries.py` now derive the logical family from `status`
  instead of reading a field, so nothing downstream renders differently. Updated `validate.py`
  with status-keyed required fields and a new `status_group()` helper, and the schema docs in
  `AGENTS.md`, `CONTRIBUTING.md`, and `agents/add-databricks-entry.md`.
- **Dropped the `current` status; every live name is now `active`.**

  **Why:** same reason as `kind`. `current`, the tip of a rename chain, was derivable from what
  the card already carried, so storing it was one more thing that could drift out of step.

  **What:** whether an `active` card is a standalone feature or a current rename tip is now
  **calculated** - a feature carries its own
  `introducedAt`, a rename tip carries `from` (and has a `renamed` card pointing at it) - so
  the redundant status value isn't stored. The status set is now
  `active` / `renamed` / `deprecated` / `legacy` / `retired` (42 active, 22 renamed, 14
  deprecation). The validator requires an `active` card to carry exactly one of
  `introducedAt`/`from` and no `to`; `kindOf`/`kind_of` derive feature-vs-tip from that.


### Added
- **Populated `release` on every active entry, verified against docs.** Set explicit
  `release: "ga"` on all 39 GA `active` entries (from each entry's own sourced GA date, or -
  for four 2026 items past easy reach: Genie One, Genie Agents, Classification, Databricks
  OpenSharing - confirmed GA against live docs). The two pre-GA entries keep their stage
  (`information-extraction` public-preview, `lakehouse-real-time` beta), and `agent-bricks`
  is intentionally left unset (its own note records there was no single "Agent Bricks GA"
  event - capabilities GA'd individually). `release` is only carried on live (`active`)
  names plus the still-in-Beta legacy `custom-llm`; superseded/retired cards omit it (their
  maturity is historical). Every set `release` renders a right-side pill on its own cool-hue
  ramp - violet (private preview) -> indigo (beta) -> blue (public preview) -> teal (GA soon)
  -> solid green (GA); pre-GA dashed, GA solid. The ramp stays clear of the warm renamed/
  deprecated and slate legacy lifecycle colors. New `--rel-*` tokens (light + dark) in
  `styles.css`; only entries with no `release` show no pill.
- **Five Agent Bricks entries.** The umbrella brand and its capabilities, each sourced
  against live Databricks docs: `agent-bricks` (umbrella, feature), `information-extraction`
  (feature, Public Preview), `knowledge-assistant` (feature, GA Jan 2026), `classification`
  (feature), and `custom-llm` (deprecation, `legacy`). All wired into the AI/ML → Agents
  rail. The launch capabilities all shipped 2025-06 at Data + AI Summit (not the earlier
  dates the gap report guessed), and "Knowledge Assurance" was confirmed a non-name -
  it is Knowledge Assistant.

### Changed
- **Split `status` into two independent axes: `status` (lifecycle) and `release` (maturity).**

  **Why:** one field was doing two jobs. Features used `status` for `ga` and `preview` while
  renames and deprecations used it for lifecycle, so the two vocabularies could not be held at
  once. A thing that is both in Beta and marked legacy had no way to say so, and Agent Bricks
  Custom LLM is exactly that: it shipped as Beta and was later called legacy without ever
  reaching GA.

  **What:** `status` is now purely lifecycle - `active` for live names, `renamed` for
  superseded ones, and `deprecated`, `legacy`, or `retired` for deprecations. A new optional
  `release` axis carries Databricks' own maturity stages: `private-preview` -> `beta` ->
  `public-preview` -> `pre-ga` -> `ga`, omitted when GA. A card can now be active but public
  preview, or legacy but beta. Migrated all 19 pre-existing feature entries (`ga` became
  `active`, and the two preview features gained a `release`). Updated `scripts/validate.py`,
  `scripts/build_entries.py`, `app.js` (new `releasePill()` and an amber maturity pill),
  `styles.css`, and the schema docs in `AGENTS.md` and `CONTRIBUTING.md`.

## 2026-07-21 (lineage navigation)

### Changed
- **Clicking a lineage chain node now scrolls to that card instead of collapsing to a single
  card.**

  **Why:** the chain is the whole point of a rename, and clicking along it threw the chain
  away. Each hop rebuilt the view around one card, so following a history meant losing sight of
  the history.

  **What:** focusing an entry, whether by `#id` deep link or by a chain hop, renders the
  entry's whole lineage family - every predecessor, the entry itself, and every successor - as
  one stacked list, sorted like the main list. Clicking any chain node scrolls to that sibling
  card in place, with the existing flash highlight. New `lineageFamily()` helper, an extracted
  `byRecency()` comparator, and `rowEl()` and `scrollRowIntoView()` helpers. Chain-node clicks
  are intercepted in `wireRows()` and fall through to the normal `#id` route when the target is
  not on screen.

## 2026-07-20 (legacy dashboards lineage)

### Added
- **Origin card for "Databricks SQL dashboards".** The dashboards shipped with SQL Analytics
  (public preview Nov 18, 2020), built on the Redash tech Databricks acquired that June, and
  were only relabeled "legacy dashboards" in 2023 when Lakeview arrived. Added the
  `databricks-sql-dashboards` rename card (`successorId` -> `legacy-dashboards`) so that first
  name is its own hop, moved the naming aliases (`DBSQL dashboards`, `Redash dashboards`) and
  the Redash-acquisition links onto it, and wired it into the Dashboards rail. Full chain is
  now Databricks SQL dashboards -> Legacy dashboards -> Lakeview dashboards -> AI/BI Dashboards.

### Changed
- **Lineage arrows now carry the color of each hop's change, not the viewed card's.**

  **Why:** every `→` in the chain took the current card's `--state`, so a lineage with a
  deprecation in it and a rename after it rendered in one flat color. The chain showed the
  shape of a history but none of what happened at each step.

  **What:** each arrow is now colored by its left node, the thing that changed: amber for a
  deprecation hop, orange for a rename, green at the live tip. New `.flow-*` modifier classes
  on `.chain-flow`, keyed off the source node's status.

### Fixed
- **`no-isolation-shared-access-mode` now chains through Shared / Single user.**

  **Why:** its `successorId` pointed straight at `standard-and-dedicated-access-modes` and
  skipped the middle hop, so the chain silently dropped a name that really existed. A broken
  chain is a history with a hole in it.

  **What:** rerouted it to `shared-single-user-access-modes`, which already succeeds to
  Standard and Dedicated, and updated `replacement` to match. The chain is now contiguous: No
  isolation shared -> Shared / Single user -> Standard and Dedicated.
- **`databricks-apps` was unreachable from the rail, which blocked the deploy.**

  **Why:** every entry has to be reachable from a rail section, and the Apps entry had no NAV
  section. `validate.py` failed the CI gate, so nothing could ship until it was wired up.

  **What:** added an "Apps" rail item, with a new app-launcher icon, wired to
  `databricks-apps`.

### Docs
- **Folded this session's lessons into the `add-databricks-entry` skill and pointed AGENTS.md
  at it.** The skill now covers prepending an origin card (vs. inserting a middle rename), the
  retronym case (a "legacy X" deprecation label deserving its own origin `rename` card), the
  one-card-owns-its-own-aliases/links rule, and re-verifying + bumping `verified` when editing
  an existing card; its trigger now includes correcting/re-chaining, not just adding. AGENTS.md
  now directs readers to follow the skill for any add **or** edit instead of hand-rolling the flow.

### Changed
- **Rerouted the legacy dashboards successor through Lakeview.**

  **Why:** `legacy-dashboards` pointed straight at `ai-bi-dashboards` and skipped
  `lakeview-dashboards`, which sits between them and already chains onward. The card named the
  right destination by the wrong route, so a real intermediate name went missing from the
  history.

  **What:** repointed `successorId` at `lakeview-dashboards` and `replacement` at "Lakeview
  dashboards", so the chain is continuous: Legacy dashboards -> Lakeview dashboards -> AI/BI
  Dashboards.
- **Verified the `legacy-dashboards` timeline against Databricks docs.** Rewrote the `note`
  from the archived legacy-dashboards doc and the clone-to-AI/BI migration guide: new legacy
  dashboards already disabled, dismissable warning dialog Nov 3 2025, direct access + APIs
  ended Jan 12 2026, migration page/upgrade tool available until Mar 2 2026 (when remaining
  legacy dashboards were deleted). Repointed `source` at the archived doc, added the
  clone-to-AI/BI guide as a link, and bumped `verified` to 2026-07-20.
- **Verified the `lakeview-dashboards` entry against Databricks docs.** Pinned the public
  preview to September 28, 2023 (AWS/Azure first, GCP in H1 2024) with `from` now `2023-09`;
  rewrote the `fact` (new visualization engine, larger charts up to 10x faster, draft/publish,
  Unity Catalog lineage, Databricks Assistant), added an `occasion` and a `note` on the
  "Lakeview" codename and the retitled announcement blog, repointed `source` at that blog,
  swapped in the 2023 Databricks SQL release notes as a link, and bumped `verified` to
  2026-07-20.
- **Trimmed `legacy-dashboards` to just the deprecation story.**

  **Why:** the original name is now its own card, so this one was carrying somebody else's
  history. One card, one name: aliases and links belong on the card for the name they describe.

  **What:** dropped the naming aliases and the Redash-acquisition links, which moved to
  `databricks-sql-dashboards`, rewrote `what` and `fact` to focus on the retirement, and
  reframed the `note` as the deprecation-era relabel plus the end-of-life timeline.

## 2026-07-19 (Genie rename lineage)

### Added
- **Intermediate "Genie" rename card.**

  **Why:** the Databricks One lineage was recorded as a single hop, `databricks-one` ->
  `genie-one`. It actually went Databricks One -> **Genie** on April 27, 2026 -> Genie One on
  June 9, 2026, so the list was missing a name the product really had.

  **What:** added the `genie` card, repointed `databricks-one` at it, updated `genie-one`
  (aliases, occasion, note), and wired `genie` into the "Genie Agents" rail section. Sourced
  from the AI/BI 2026 release notes.

### Changed
- **Documented inserting an intermediate rename.** [AGENTS.md](AGENTS.md) and
  [agents/add-databricks-entry.md](agents/add-databricks-entry.md) now spell out repointing the
  predecessor's `successorId`/`to` when a new name lands between two already-chained cards.

## 2026-07-19 (home quiz banner)

### Added
- **Responsive quiz badge banner.** The home-page introduction now includes a badge-themed
  quiz invitation: it sits beside the copy and the monthly spotlight on desktop, and spans the
  full width beneath them on phones. It opens the existing in-app quiz and records its own
  anonymous CTA source. Its larger certificate emblem sits on a matching dark badge tile, with
  the reward and sharing flow explained in the CTA itself.

## 2026-07-19 (named quiz badges)

### Added
- **Named quiz badges.** After completing the quiz, players enter a first and last name before
  opening their badge. The values live only in its URL (`first` and `last` query parameters),
  and the static badge page reads them client-side - no backend or account needed.
  Social preview images remain score-based because static Open Graph metadata cannot vary per URL.
  Badge pages also include a LinkedIn share button that keeps those query parameters in the
  shared link.

## 2026-07-19 (status-based filter, palette, colour-coded timeline, analytics)

### Changed
- **Ids now follow the name, and the gate enforces it.**

  **Why:** an id that does not match its card's name makes deep links lie. Someone links to
  `#workflows` expecting the product called Workflows and lands on the card for whatever now
  holds that id, which on a site about renames is the one mistake that matters.

  **What:** every card's `id` is the kebab slug of its own `name`, with parenthetical
  qualifiers dropped, so a deep link always lands on the card for the product named in the
  link, and when that product was renamed the card says so. 31 ids were normalised - for
  example `workflows` became `lakeflow-jobs` and the former name reclaimed `workflows`, `dlt`
  became `lakeflow-declarative-pipelines`, and `abac` became
  `attribute-based-access-control` - with every `successorId` pointer and the `app.js` NAV
  updated to match. `validate.py` gained a hard check that `id == name_slug(name)`. **Ids are
  permanent from here on:** a rename adds a new card and never re-slugs an existing id. Old
  deep links to the retired ids no longer resolve, since there are no redirects. Contributor
  and agent docs updated to match.
- **Merged `state` into `status`, so there is one lifecycle field per card.**

  **Why:** renames used `state` while deprecations and features used `status`, and the
  deprecation and feature cards copied their `status` into `state` as well. Two fields always
  holding the same value is two fields that can stop holding the same value.

  **What:** every card now carries a single `status` whose vocabulary depends on kind:
  `current` or `renamed` for a rename, `deprecated`, `legacy`, or `retired` for a deprecation,
  and `ga` or `preview` for a feature. Rename cards' `state` migrated into `status` and the
  mirror copies were dropped. `validate.py`, `app.js`, and the contributor and agent docs
  updated to match. Nothing visible changed - badges render identically.
- **PAT reclassified from `deprecated` to `legacy`.**

  **Why:** personal access tokens have no formal deprecation date. The docs page is titled
  "...(legacy)", and calling it deprecated claims a commitment Databricks has not made.

  **What:** PATs now use `legacy`, matching the convention already applied to the legacy CLI
  and the Workspace Model Registry.
- **The filter is now status-based, not kind-based.**

  **Why:** the filter buttons did not match the badges. Unchecking a bucket left cards on
  screen that looked like they belonged to it, because the filter keyed off raw `kind` while
  the card showed a badge derived from status.

  **What:** the buckets are **Active**, **Renamed**, and **Deprecated**, keyed on the badge a
  card actually shows (`bucketOf`). A new feature, a preview, and the current-name side of a
  rename all count as Active, and only superseded former names are Renamed. Unchecking Active
  now hides current names too, where before they stayed on screen filed under the old rename
  bucket. The empty state, the URL `kind=` parameter, and the filter tooltips follow the new
  keys.
- **New status palette via dedicated tokens.**

  **Why:** the old green never adapted to dark mode, and the status colors were entangled with
  the Databricks brand red used for chrome.

  **What:** `--c-active` (emerald), `--c-renamed` (slate), and `--c-deprecated` (amber), each
  with a light **and** a dark value. Badges, card left stripes, and timeline segments all read
  from these tokens, and the brand red (`--accent`) is now chrome only. The solid "retired"
  badge uses a theme-aware `--c-deprecated-ink` so its text stays legible on the amber that
  goes light in dark mode.
- **Badge wording.** `former name` → `renamed`; the current-name badge `current` → `latest`.
- **Logo relaid out as a one-height lockup.** The emblem (unchanged), the inverted **RE**
  chip, and a stacked **bricked** / **latest edition** block now sit in a single row, all
  sized to the same height, matching the wordmark. Previously "REbricked" was one small text
  line with the edition tag beneath the whole word.
- **Year timeline is dynamic.**

  **Why:** the chart showed one undifferentiated bar per year and ignored the filter, so it
  could not answer the question people actually bring to it: was this year mostly renames or
  mostly retirements?

  **What:** each year's bar is now a stacked, colour-coded column (Active, Renamed, Deprecated)
  with a legend, and it re-renders live as the filter toggles. Hiding a bucket rescales the
  plot instead of blanking it. The title is now "Changes by year".
- **Home extras persist across filtering.**

  **Why:** the timeline and the "on this month" spotlight keyed off `allKindsSelected()`, so
  touching any filter hid the whole panel. The moment you started narrowing things down was the
  moment the chart disappeared.

  **What:** both now stay put when a filter toggles, and the spotlight stays when a year is
  selected.

### Added
- **Cookieless analytics (Umami).** No cookies, no personal data, no consent banner. A
  guarded `track(name, data)` helper records anonymous custom events (filter toggles, nav,
  debounced searches, quiz opens, roulette, shares, timeline-year, theme). Every call is
  wrapped so a blocked or absent script can't affect the app.
- **UTM-tagged share links.** `withUTM(url, params)` appends UTM params (kept before any
  `#fragment`) to the card and quiz LinkedIn share URLs, so shared traffic attributes in
  Umami. Card shares carry the entry id as `utm_content`.

### Fixed
- **Card header on phones.**

  **Why:** the wide "✨ Guess a new name using AI" pill sat in a `flex-shrink:0` group pinned
  top-right, so on a narrow card it kept its full width. It wrapped the title onto two lines
  and pushed the status badge and the category onto rows of their own, which is three rows
  spent on a joke button.

  **What:** at `≤640px` the right-hand group now collapses into the card flow
  (`display:contents`): the compact action icons stay pinned beside the title and the pill
  drops to its own full-width
  row underneath. `.row-head-left` grows from `flex-basis:0` so a wide title never bumps the
  icons onto a separate line (regression seen on badge-only cards like deprecations). The
  override lives at the end of the stylesheet so it wins the cascade over the base
  `.row-head-right` rule - media queries add no specificity.

## 2026-07-19 (card header reflow; click-to-copy correction fix)

### Fixed
- **Clicking a card title no longer mislabels an old name as the current one.**

  **Why:** clicking a *former* name (a `"renamed"` card) or a *deprecated* name copied
  "Actually, it's called '<that name>' now", which presents the superseded name as the current
  one. The site's whole job is telling people what a thing is called now, and this told them
  the opposite.

  **What:** a former-name title now
  copies the name it actually became (`Actually, "X" is the old name - it's "Y" now.`), and
  deprecated titles - previously not clickable at all - now copy `Actually, "X" is
  deprecated - use "Y" now.` (or just "…is deprecated." when nothing replaced it). Current
  names and features are unchanged. Each former/deprecated card carries its resolved current
  name (`data-current`, via `currentNameOf`) so the correction points forward; `.dep-name`
  gained a pointer cursor now that it's clickable.

### Changed
- **Card header reflowed.** The title now leads the card (moved above the metadata row). Its
  first row groups the name with its status badge (`current` / `former name`) and category
  tag on the left, and pins the **✨ AI-guess** pill together with the copy-link and
  share-on-LinkedIn icons to the top-right. The date / rename-history line ("current since …
  · Renamed to …") drops to its own row beneath. Previously the meta row led and the action
  icons sat bottom-right.
- Rendering split into `.row-head-left` / `.row-head-right`; `.cat` was un-scoped from
  `.row-meta` so the category tag keeps its chip styling in the header; the mobile rule that
  stacked the odds pill under the title is gone - the pill now wraps within the header's left
  group as the card narrows.

## 2026-07-18 (one card per name - the rename-split)

### Changed
- **Every historical name is now its own card.**

  **Why:** old names lived as bare strings inside another card's `lineage` array. That gave
  them no source, no fact, no deep link, and no place in search, the filter counts, or the
  timeline. On a site whose entire subject is the names things used to have, the old names were
  the one thing you could not look up.

  **What:** the `lineage` array is gone. A rename now creates a new `"current"` card and
  freezes the old one as a `"renamed"` card, linked by a single **`successorId`**.
  Predecessors are derived - any card whose `successorId` points here - so a card shows its
  whole history in both directions as linked, jump-to cards. 50 entries became **71 cards**.
- **Unified link model**: `successorId` replaces both `lineage` and the deprecation
  `replacementId`. New per-card fields: `name`, `from`, `to`, `state` (`current`/`renamed`).
- **Cards** now show a state badge (`current` / `former name`), a **Successor** and
  **Predecessors** section of linked cards, and self-contained facts. Every one of the 21
  new frozen cards got its own researched, verified fun-fact and community/internet links.
- Validator, card rendering, NAV, filters (Renamed 19→40), timeline (each name counts at
  its own year), search, and the quiz were all migrated to the new model.

### Reference links (earlier the same day)
- **Every entry carries verified reference links** - `official` (docs), plus researched
  `community` and `internet` links, rendered as classified chips. Nothing fabricated; each
  URL was fetch-checked.

## 2026-07-18 (facts over pricing; icon card actions)

### Changed
- **`price` → `fact`.** The per-entry line is now a real-but-fun fact *about the feature*
  (what it does, how it works, its rename history, a documented quirk or codename) instead
  of a tongue-in-cheek pricing quip. All 43 entries rewritten; rendered as a `.row-fact`
  line (💡) and carried into the share blurb. `fact` is the new required field - validator,
  [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and the
  `add-databricks-entry` agent guide updated to match.
- **Card actions are now an icon toolbar** in each card's **bottom-right** corner (the
  conventional spot). "copy card" is replaced by **share on LinkedIn**; the copy-link and
  source links became icon buttons alongside it.

### Mobile
- On phones the top search bar now takes its own full-width row so it's no longer squeezed
  by the menu and action buttons.

## 2026-07-18 (new field - funny-but-accurate pricing)

### Added
- **Every entry now carries a `price`** - a deadpan one-liner on what the thing costs,
  rendered as a `.row-price` line on each card and appended to the "copy card" blurb. The
  jokes are ours; the billing facts underneath are real and sourced (DBUs, SKU tiers like
  DLT Core/Pro/Advanced and SQL Warehouse Classic/Pro/Serverless, the ~$0.70/DBU serverless
  premium, egress, "included at no additional cost", etc.). Fact-checked against official
  Databricks / Microsoft Learn docs and the pricing pages.
- `price` is now a **required** field (validator enforces a non-empty string); documented in
  [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and the
  `add-databricks-entry` agent guide.

### Changed
- **Genie Code** pricing corrected: reflects the July 8, 2026 move of Genie products to
  pay-as-you-go (per-user free monthly LLM allowance, then DBUs) - it is no longer "no
  additional cost."
- **Lakehouse//RT** pricing corrected: it has a *public* serverless-DBU rate (30% intro
  discount through Jan 2027), not "contact your account team."
- **Clean Rooms** pricing corrected: there is a per-collaborator platform fee on top of the
  in-room compute - the room is not free.
- **No isolation shared** pricing corrected: no discounted DBU rate; the DBUs cost the same.

## 2026-07-18 (new feature - Lakehouse//RT)

### Added
- **Lakehouse Real-Time (Lakehouse//RT)** - a `feature` entry for Databricks' new serverless
  real-time analytics engine (powered by *Reyden*), delivering sub-second SQL reads on Unity
  Catalog tables. Announced June 16, 2026; currently in Beta (`status: preview`). Filed under
  **Compute / BI** and wired into the **SQL Warehouses** rail section.

## 2026-07-18 (harder quiz - multiple funny predictions)

### Changed
- **`prediction` is now an array** of funny-but-plausible next names (2–3 per entry, e.g.
  `dlt` → "Genie Pipelines", "Lakeflow Agentic Pipelines", "Unity Pipelines") instead of a
  single string. Validator now requires a non-empty array of non-empty strings.
- **The quiz is harder**: each question seeds its wrong answers with the asked product's
  *own* fake future names - the most tempting distractors - before filling from every other
  real and predicted name in the dataset.
- **Cards show "AI guesses"**: the "✨ AI guess" button now reveals the whole shortlist
  ("AI guesses: A, B, or C") drawn from the same `prediction` array.
- The "New" button suggestion picks a random name from the array each time.

## 2026-07-18 (shareable quiz badges)

### Added
- **A badge page per quiz result** - `badges/<n>-of-5/` for every score 0–5. Each shows a
  stylized Databricks-style **certification crest** (hexagon medallion + ribbon, "REBRICKED
  CERTIFIED") with a **5-star rating** (n filled) and a funny achievement (e.g. 5/5 =
  "Keeper of the Renames", 0/5 = "Rip Van Rebrand"), rendered as a screen inside the app
  chrome (sidebar rail + top bar) with Open Graph tags. The crest, stars, score, and card
  border follow one ascending tier ladder - Stone → Bronze → Silver → Gold → Platinum →
  Diamond (0→5) - so the colour reads the rank. Generated by
  [`scripts/build_badges.py`](scripts/build_badges.py) (rerun after editing the copy); the
  folders are committed so there's still no deploy-time build.
- **A 1200×630 `og.png` per badge** rendered from an inline card (via headless Edge/Chrome
  at build time), so the LinkedIn/Twitter preview shows the actual badge image, not just
  text. `og:image`/`og:url` are absolute (base `https://rebricked.org`).
- The **stacked-brick Rebricked logo** now serves as the favicon everywhere (replacing the
  🧱 emoji tab icon) and appears as the wordmark on the badge pages and the og image.
- The **wordmark** now sets "RE" in an inverted chip - **RE**bricked - in the sidebar,
  the badge pages, and the og image (the "re-" of re-named/de-pre-cated).
- The quiz results screen gains a **"See your badge ↗"** link, and each badge page's
  "Take the quiz" button carries the score back as a `?quiz=` challenge.

### Changed
- **The LinkedIn share now links to the badge page** instead of a bare `?quiz=` URL, so the
  shared post previews the badge. The share button is now shown **only once a round is
  finished** (it used to appear after the first answer, which had no badge page to link to).

## 2026-07-18 (the "New" button gag - name predictions)

### Added
- **`prediction` field** on every rename and feature entry (29 of them) - a deliberately
  fictional *next* name for the product ("Genie Two", "Solid Clustering", "Workspaceless
  servers"…). It's the one made-up field in the schema; the validator allows it only as a
  non-empty string, warns if a deprecation carries one, and the UI always labels it as
  invented. Documented in CONTRIBUTING.md and AGENTS.md.
- **The "New" button now does the honest thing** - instead of creating anything, it opens
  an overlay explaining that around here products aren't created, they're renamed, and
  suggests a random product plus its predicted next name ("Suggest another" re-rolls,
  "see the entry" deep-links, "suggest yours" first asks you to type a name, then - via a
  rotating deadpan refusal - explains that naming is done to you, not by you).
  Focus-trapped like the quiz; Escape/scrim close it.
- **Clickable logo** - the Rebricked brand in the rail is now a button that returns Home
  (and closes the mobile rail).

### Changed
- Each rename/feature card shows a static **"~N% chance of another rename by <year>"**
  probability, plus an **"✨ AI prediction" button** that "thinks" for a beat and then
  reveals the made-up next name - "AI predicts: <prediction>" (respects
  `prefers-reduced-motion` by skipping the delay).

## 2026-07-18 (validation pass - fact-check fixes, CI gate restored, mobile nav)

Every entry was fact-checked against live official docs (36/42 confirmed as written,
6 corrected below), and the app/infra findings from the same audit were applied.

### Fixed (data - each verified against the cited source)
- **repos**: the Repos → Git folders rename happened **March 21, 2024**, not 2023
  (`renamedAt` and lineage now `2024-03`, per the March 2024 platform release notes).
- **vector-search**: the note claimed "renamed at GA on 2026-06-25" - the rename release
  note is dated June 1, 2026 and the service had been GA since May 2024.
- **uc-volumes**: GA was **February 22, 2024**, not "late 2023".
- **legacy-cli**: status → `legacy` - docs explicitly state no deprecation date or
  timeline has been established. Also fixed the "does no support" typo.
- **workspace-model-registry**: status → `legacy` - disabled for new UC-default accounts
  since April 2024, but docs describe deprecation as a future event.
- **hive-metastore**: the per-workspace re-enable applies only to accounts created before
  the December 2025 cutoff; new accounts have no restore path.
- Freshness: new SQL alerts GA'd May 2026; OAuth token federation GA'd Aug 26, 2025;
  ABAC GRANT policies entered Beta June 2026; bundles rename dated `2026-03`;
  legacy-dashboards upgrade-tool window is now past tense.

### Added
- **Mobile navigation** - a hamburger button and scrim; the rail was previously
  unreachable on narrow screens (nothing ever toggled `.sidebar.open`).
- **`legacy` deprecation status** (badge + "legacy since" wording) for things Databricks
  calls legacy without a formal deprecation.
- **Successor links** - deprecation cards link to the replacement's entry via
  `replacementId` (added the missing links: dbfs-mounts and dbfs-init-scripts →
  uc-volumes, pat → oauth-token-federation, no-isolation-shared → access-modes).
- **Shareable filter URLs** - rail section, category, lifecycle filter, and timeline year
  now serialize to `?s=` / `?cat=` / `?kind=` / `?year=` and restore on load.
- **CI validation restored** - `static.yml` runs `scripts/validate.py` before deploy
  (the step existed once and was lost in a workflow rework; docs claimed it still ran).
- **Validator hardening** - real month ranges, `removedAt ≥ deprecatedAt`, lineage
  chronology, category allow-list, future-`verified` rejection, `replacementId`
  integrity, and a NAV coverage cross-check against `app.js` (every entry must be
  reachable from the rail; every rail id must exist).

### Changed
- Five previously unreachable entries joined the rail: delta-lake, liquid-clustering,
  dbfs-mounts (Catalog), legacy-cli (Workspace), genie-code (Genie Agents).
- The footer "accurate as of" line is now driven by the newest `verified` date in the
  data instead of hardcoded prose.
- Mixed-precision dates ("2025" vs "2025-06") now sort correctly (bare years compare as
  mid-year); search highlighting no longer corrupts HTML entities; the quiz draws
  distractors from the whole dataset so questions always have 4 options; the roulette no
  longer writes an entry hash it isn't showing; the quiz dialog traps focus and restores
  it on close; `#search` gained a proper label; low-contrast metadata text was darkened
  to meet WCAG AA.
- Hardened `init()` - missing DOM elements and entries without `lineage` degrade
  gracefully instead of crashing the whole render.

## 2026-07-18 (fun pass - quiz, timeline, deep links)

A round of playful, no-dependency additions on top of the same data. No schema changes;
`databricks.json` and the validator are untouched.

### Added
- **Quiz mode** - an advertised "Take the quiz" call-to-action in the top bar opens an
  overlay that shows an old name and four current-name choices, tracks score + streak, and
  links straight to the matching entry. Draws its questions from renames (old → current) and
  deprecations that name a replacement.
- **Share on LinkedIn** - once you've answered a question the quiz shows a LinkedIn button
  that copies a ready-to-paste score brag and opens LinkedIn's share composer for the site.
- **Deep links / shareable URLs** - `#<entry-id>` opens a single entry on its own; `?q=<term>`
  reflects the search box. Each card gains a **link** action (copies the deep link) and a
  **copy card** action (a tidy 🧱 blurb for pasting into Slack/chat).
- **Year timeline** on Home - a small bar chart of changes per year; click a bar to filter,
  click again to clear.
- **"On this month" spotlight** on Home - surfaces a change from the current month (or the
  most recent one) with a "see it →" jump.
- **Brick confetti** 🧱 rains down when the roulette lands (respects
  `prefers-reduced-motion`).
- **Made-up odds gag** - each rename/feature card carries a deadpan, entirely-fictional
  "N% chance of another name by <year>" badge (deterministic per entry).
- **Rotating empty-state lines** so a no-results screen isn't the same joke every time.

## 2026-07-18 (auth, compute & editor entries)

Follow-up pass adding smaller-but-recognizable entries and refining one existing entry (33 → 42).
Every item fact-checked against a live doc; unverifiable candidates were deliberately left out.

### Added
- Deprecations (7): **Personal access tokens (PATs)** → OAuth (docs now title the page
  "(legacy)"); **Legacy SQL editor** → new SQL editor (retirement scheduled late July 2026);
  **Legacy SQL alerts** → new alerts; **Init scripts on DBFS** → UC volumes / workspace files
  (EOL 2023); **No isolation shared access mode** → Standard/Dedicated; **Legacy Databricks
  Connect** (≤12.2 LTS) → Spark-Connect-based Databricks Connect (13.3 LTS+).
- Renames (1): **Standard / Dedicated access modes** (formerly **Shared / Single user**),
  renamed March 2025, plus the new **Auto** mode.
- Features (2): **OAuth token federation** (the "kill the secret" replacement behind the PAT
  deprecation, Jan 2025) and **Databricks Clean Rooms** (GA on AWS/Azure, Feb 2025).
- Sidebar dots: **Workspace** → PATs + OAuth token federation + legacy Databricks Connect;
  **Compute** → access modes + no-isolation-shared + DBFS init scripts; **Catalog** → Clean
  Rooms; **SQL Editor** → legacy SQL editor; **Alerts** → legacy SQL alerts.

### Changed
- **Genie One** (formerly Databricks One) corrected: the rename happened in two steps
  (Databricks One → Genie in April 2026 → Genie One in June 2026), and the source now points at
  the docs page that explicitly states "Genie One was previously known as Databricks One" (the
  old source URL contained no rename wording).

### Notes
- Left out for lack of a firsthand-verifiable live doc: **Databricks-managed passwords / basic
  auth EOL** (both the AWS docs and Microsoft Learn pages failed to render actual content - the
  July 10, 2024 date is widely cited but I won't add what I couldn't read), and the **Partner
  Connect → Marketplace** sidebar consolidation (Partner Connect still ships as its own product,
  so it isn't a clean rename or deprecation).

## 2026-07-18 (platform release-notes sweep)

Swept every monthly platform release-notes page from July 2025 through July 2026 and added
nine verified entries (24 → 33). Each was fact-checked against its live source doc.

### Added
- Three renames:
  - **OpenSharing** (formerly **Delta Sharing**) - "Delta Sharing is now OpenSharing" (June 2026),
    a rebrand tied to open-sourcing the OpenSharing standard.
  - **Databricks ODBC Driver** (formerly **Simba Spark ODBC Driver**) - renamed February 2026;
    existing DSNs keep working while the legacy driver is installed.
  - **Lakeflow Pipelines Editor** (previously the **multi-file editor**) - Public Preview
    September 2025, GA May 2026; the doc URL still ends in `/multi-file-editor`.
- One deprecation: **Hive metastore** → Unity Catalog. Positioned as a legacy feature; accounts
  created after December 18, 2025 have no Hive metastore access by default.
- Five features: **Lakebase** (managed serverless Postgres/OLTP, GA Jan 2026), **Lakeflow
  Designer** (no-code visual ETL, GA Jun 2026), **Attribute-based access control (ABAC)** in
  Unity Catalog (GA Apr 2026), **Unity Catalog managed Iceberg tables** (GA May 2026), and
  **Serverless workspaces** (GA Jan 2026).
- Sidebar dots for the new entries: **Workspace** → Serverless workspaces; **Catalog** →
  OpenSharing + Hive metastore + ABAC + managed Iceberg; **Jobs & Pipelines** → Pipelines
  Editor; **Compute** → Lakebase; **SQL Warehouses** → ODBC Driver; **Visual Data Prep** →
  Lakeflow Designer.

### Notes
- Confirmed the existing **Databricks AI Search** entry against the June 2026 "Vector Search is
  now AI Search" rename - already correct, no change.
- Deliberately excluded from the sweep, to hold the catalog's bar: routine model-catalog
  retirements (e.g. Gemini 2.5 Flash, Claude Sonnet 4), UI-label-only tweaks (SQL section →
  Lakehouse), and niche schema/log-table deprecations. The "Lakeflow Declarative Pipelines →
  Lakeflow Spark Declarative Pipelines" (Nov 2025) claim was left out: the live `/ldp/` docs use
  fluid naming that contradicts a clean rename, and being confidently wrong is the one thing this
  project won't do.

## 2026-07-18 (features & lifecycle filter)

### Added
- **New features are now first-class - a third `kind`.** Alongside renames and deprecations,
  entries can be `kind: "feature"`: a genuinely new capability worth tracking on the timeline,
  with `introducedAt` and a `status` of `ga`/`preview`. Rendered in green with a `new`/`preview`
  badge. Seeded with three verified features: **Liquid Clustering** (GA on DBR 15.4 LTS),
  **Unity Catalog Volumes** (the replacement for DBFS mounts), and **Lakehouse Federation**.
- **Lifecycle filter** above the results: **All / Renamed / Deprecated & removed / New
  features**, each with a live count. Orthogonal to search, category chips, and rail sections;
  Home and the roulette reset it to All.
- Two verified deprecations, resolving items from the prior "pending" list:
  **Workspace Model Registry** → Models in Unity Catalog (stages replaced by aliases), and
  **Workspace Feature Store** → Feature Engineering in Unity Catalog (workspaces created
  before Aug 19, 2024 only).
- One verified rename: **Model Serving** (formerly **Serverless Real-Time Inference**) - the
  March 2023 release notes state "Model Serving, formerly Serverless Real-Time Inference, is
  now generally available" (March 7, 2023).
- Sidebar dots for the new entries: **Catalog** → UC Volumes + Lakehouse Federation,
  **AI/ML › Models** → Workspace Model Registry, **AI/ML › Features** → Workspace Feature
  Store, **AI/ML › Serving** → Model Serving.

### Changed
- `validate.py` gained a `feature` kind (required `name`/`introducedAt`, optional
  `ga`/`preview` status; warns on stray rename/deprecation fields) and validates `introducedAt`.
- `app.js` renders features (green accent, `featureTrail`, click-to-copy "yes, that's real"),
  adds the `kindOf` bucket + the lifecycle filter, and folds `introducedAt` into `changedAt`
  and the day-counter. `CONTRIBUTING.md` / `AGENTS.md` document the feature kind and filter.

### Notes
- **Validated an AI-generated "Databricks feature lifecycle" report and integrated only the
  verifiable parts.** Confirmed against live docs before adding: Workspace Model Registry,
  Workspace Feature Store, Liquid Clustering, UC Volumes, Lakehouse Federation, and the
  Serverless Real-Time Inference → Model Serving rename.
- **Deliberately excluded as unverifiable / fabricated:** the entire GenAI model-retirement
  table - it lists models that don't exist ("GPT-5.6 Sol", "GPT-5.5", "Gemini 3.5 Flash",
  "Claude Sonnet 4.6", "Gemini 3.1 Pro") with invented retirement dates. Also skipped for now:
  Jobs API 2.0/2.1 "deprecated" (the 2.2 doc documents behavior changes but does **not** call
  2.0/2.1 deprecated), Z-Order "deprecated" (still supported - captured instead as the Liquid
  Clustering feature it's recommended against), and the many governance/runtime claims (Hive
  metastore, no-isolation compute, SCIM, DBFS root, JDK/library removals, "Cluster → Compute",
  "DLT → Lakeflow Pipelines" wording) that are plausible but weren't each fact-checked to this
  repo's bar. They can be added later, one sourced entry at a time.

## 2026-07-18

### Added
- **Deprecations are now first-class.** Entries carry a `kind`: `"rename"` (default) or
  `"deprecation"`. A deprecation names the retired feature, its `replacement` (or none),
  `deprecatedAt`/`removedAt`, and a `status` of `deprecated`/`retired` - the opposite of a
  rename (a different thing takes over). Seeded with four sourced deprecations: **dbx** →
  Declarative Automation Bundles, **Legacy (Redash) dashboards** → AI/BI Dashboards (access
  ended Jan 12, 2026), **Legacy Databricks CLI** → the new Go-based CLI, and **DBFS mounts**
  → Unity Catalog volumes & external locations. This is a curated, sourced seed, not an
  exhaustive list - deprecations grow one sourced entry at a time, same as renames.
- Four rename entries, each fact-checked against its cited source before adding:
  - **Databricks SQL** (formerly **SQL Analytics**) - the May 26, 2021 SQL release notes
    state the rename outright, including the `sql-analytics-access` → `databricks-sql-access`
    entitlement migration.
  - **Delta Lake** (formerly **Databricks Delta**) - the proprietary feature was
    open-sourced under the new name at Spark + AI Summit, April 24, 2019.
  - **Supervisor Agent** (formerly **Agent Bricks: Multi-Agent Supervisor**) - docs read
    "Supervisor Agent (formerly Multi-Agent Supervisor, MAS)"; GA February 2026.
  - **Genie Code** (formerly **Databricks Assistant**) - the Assistant docs now live at the
    same `/notebooks/code-assistant` page retitled to Genie Code (March 2026). The `note`
    flags that the launch blog frames this as a new Genie-family member, not an explicit rename.
- Sidebar dots for the new entries where they belong: **SQL Editor** → Databricks SQL,
  **AI/ML › Agents** → Supervisor Agent. Delta Lake and Genie Code stay reachable via Home,
  category chips, and search.

### Changed
- Renamed the data file `renames.json` → **`databricks.json`** (it now holds renames *and*
  deprecations); updated the fetch in `app.js`, the path in `validate.py`, and all docs.
- `validate.py` branches on `kind` with per-kind required fields (rename vs deprecation) and
  validates `deprecatedAt`/`removedAt`/`status`.
- `app.js` renders deprecations with an amber accent, a `deprecated`/`retired` badge, and an
  "old → replacement" (or "retired - no direct replacement") trail; search, sort, the
  day-counter, and the copy-correction toast now span both kinds. Sidebar dots added for
  dbx (Jobs & Pipelines) and Legacy dashboards (Dashboards).
- Site copy reframed to "renamed **or** deprecated" (rebricked = **re**named or de**pre**cated).

### Notes
- Triaged a large community/LinkedIn-sourced rename list. Deliberately **excluded**:
  Lakehouse Platform → Data Intelligence Platform (a 2023 repositioning that added the
  DatabricksIQ engine, per Databricks' own framing - not a same-thing rename); global init
  scripts → base environments (a deprecation/replacement); UniForm compatibility modes and
  MLflow trace storage wording (archival/positioning, not renames). Skipped as already
  covered: Jobs → Lakeflow Jobs, DLT, Databricks Asset Bundles → DABs, SQL Endpoint → SQL
  Warehouse, Databricks One → Genie One, Genie → Genie Spaces.
- Resolved from the prior "pending verification" list: SQL Analytics → Databricks SQL and
  Databricks Assistant → Genie Code (both now added). Still pending: Feature Store → Feature
  Engineering in Unity Catalog, OLTP Database → Lakebase Postgres.

## 2026-07-18 (earlier)

### Added
- Initial project: static site (`index.html`, `app.js`, `styles.css`), `renames.json`
  dataset, `CONTRIBUTING.md`, and `LICENSE`.
- Schema/format validator [`scripts/validate.py`](scripts/validate.py) - the CI gate that
  blocks malformed or unsourced entries.
- GitHub Pages CI: validate `renames.json`, then deploy.
- `.gitignore` to exclude the `.claude` directory.
- Six new rename entries, each verified against Databricks / Microsoft Learn docs:
  Catalog Explorer (Data Explorer), AI/BI Dashboards (Lakeview), Declarative Automation
  Bundles (Databricks Asset Bundles), Genie Agents (Genie Spaces), Genie One
  (Databricks One), and Databricks AI Search (Mosaic AI Vector Search).
- **Databricks-console UI redesign**: dark sidebar rail with the brick logo and grouped
  nav sections (Home/SQL/Data Engineering/AI/ML) mirroring the real console, a light
  content area, and a sticky top search bar. Sidebar items whose rename is in the dataset
  carry a red dot and filter to that history on click.
- `AGENTS.md` (contributor/agent guide) and this `CHANGELOG.md`.

### Changed
- Validated the existing dataset against current sources; clarified the DLT entry's `note`
  to reflect that Databricks docs increasingly shorthand it to "Lakeflow pipelines".
- Updated the `workflows` entry to note the sidebar now groups it as "Jobs & Pipelines".
- Reworked `styles.css` around CSS variables: light default with a `data-theme="dark"`
  toggle; the sidebar rail stays dark in both themes.
- `app.js` now generates the sidebar from a `NAV` config and links renamed items to search.

### Notes
- Deliberately excluded from the dataset: `dbx` (a deprecation, not a rename) and
  MosaicML → Mosaic AI / Redash (an acquisition and an absorption, not product renames).
- Still pending verification before adding: Databricks Assistant → Genie Code,
  Feature Store → Feature Engineering in Unity Catalog, OLTP Database → Lakebase Postgres,
  SQL Analytics → Databricks SQL. _(Genie Code and Databricks SQL were verified and added
  later the same day - see the section above.)_

<!--
Template for the next day:

## YYYY-MM-DD
### Added
### Changed
### Fixed
### Removed
-->
