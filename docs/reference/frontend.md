# Frontend contracts

[`www/app.js`](../../www/app.js) is a single IIFE, no dependencies, roughly 2,500 lines. It fetches
`databricks.features.json` at boot and renders everything client-side. This page documents the parts
you can break from outside the file.

Match the surrounding style when editing: small named helper functions, and **every data string
escaped** through the existing `escapeHtml` / `escapeAttr` helpers.

## The `NAV` rail

Near the top of `app.js`. An array of groups, each `{ label, items }`; an empty group label renders
the unlabelled top block.

| Item shape | Renders as | Behaviour |
|---|---|---|
| `{ label, icon, ids: [...] }` | rail item with a dot | filters the list to those entries |
| `{ label, icon }` | rail item, no dot | shows an honest empty state |
| `{ label, icon, home: true }` | Home | clears every filter, shows everything |
| `{ label, icon, href }` | an anchor | navigates away (the Learn item) |

`icon` keys into the `ICONS` map: the inner markup of a 24x24 SVG, paths only, stroke and fill from
CSS.

**This is a validated contract.** `validate.py` greps the `ids:` arrays out of `app.js` and fails if
an entry is in no section, or if `NAV` names an id that is not in the data. See
[how-to/add-a-sidebar-section.md](../how-to/add-a-sidebar-section.md).

`build_badges.py` renders the same rail for the generated pages, which have no JS runtime, by
**parsing `NAV` and `ICONS` out of `app.js`** at build time (`load_rail()`), so the two can no
longer drift. It depends on the one-item-per-line formatting of both blocks - keep that shape.

**`NAV` is the *Databricks* rail.** A generated page wears its own vendor's console, and
[`scripts/chrome.py`](../../scripts/chrome.py) owns them all: `VENDOR_RAILS` maps a vendor to its
nav, and a vendor with no SPA to parse (Snowflake) declares one there instead. The validated
contract above runs for every vendor that has a rail, not just this one.

## What is derived, never stored

The data stores the minimum; the UI calculates the rest. Changing any of these means changing the
calculation, not adding a field.

| Derived | From |
|---|---|
| predecessors of a card | every card whose `successorId` points at it |
| the full lineage chain | walking `successorId` forward and predecessors backward |
| feature vs rename tip | `introducedAt` present vs `from` present |
| the status badge | `status.value` via `STATUS_BADGE_CLASS`; an `active` card shows **no** badge |
| the maturity pill | the **last** element of `releases` |
| the filter bucket | `bucketOf()` |
| the year timeline segments | `changedAt()` per entry, bucketed |
| "days since the last change" | the newest `changedAt()` in the dataset |

## The status filter

Three buttons at the top of the results, driven by `FILTERS`, orthogonal to search, chips, rail
section, and year. Keys come from `bucketOf()` and match the badge each card shows, **not** the raw
`status.value`:

| Key | Button label | Contains |
|---|---|---|
| `current` | **Latest** | everything in use now: standalone features *and* current rename tips |
| `deprecation` | **Legacy** | `deprecated`, `legacy`, `retired` |
| `renamed` | **Renamed** | superseded former names only |

The distinction that matters: unticking **Latest** hides both a feature that shipped last month and
the current name of a 2019 product that got renamed, because both are names you can use today. Home
and the roulette reset the filter to all three. `BUCKET_ORDER` sets both the button order and the
sort order within a year.

> The button labels in the code are **Latest / Legacy / Renamed**. Some prose elsewhere in the repo
> calls them Active / Deprecated / Renamed, after the underlying `status` values. The code is the
> truth.

## Routing

Deep links are read once at boot by `applyRoute()` and written back by `writeURL()`.

| Parameter | Effect |
|---|---|
| `#<entry-id>` | opens that single entry |
| `?id=<entry-id>` | the same, in the query string. **The crawler- and share-safe form**, because LinkedIn and most link previews drop the fragment |
| `?q=<term>` | fills the search box and clears the section |
| `?s=<section label>` | selects that rail section by its label |
| `?cat=<category>` | selects a category chip |
| `?kind=<a,b,c>` | comma-separated filter buckets; an empty value means none selected |
| `?year=<YYYY>` | selects a timeline year |
| `?quiz=<score>-<total>` | shows the "beat this score" challenge banner from a shared badge link |

An id that is not in the data is ignored rather than erroring, so a stale shared link degrades to the
home view.

## Cards

`what.note` is the description with a link glyph to `what.link`. Each `fact` entry is its own row.
Date fields render as the date plus a link glyph to their `link`. `limitations` renders as a
"Limitations" line. `prediction` values are always labelled as invented. Every card can copy its own
link or a paste-ready blurb.

The maturity pill sits in the top-right corner on a cool-hue ramp (violet -> indigo -> blue ->
green); an announced-but-unreached stage renders "<Stage> soon" with a dashed border; an entry with no
`releases` shows no pill. The full timeline is in the tooltip.

## The Home extras

- **Year timeline**, a stacked bar chart of changes per year, coloured by the same three buckets and
  synced live to the filter. Clicking a bar filters by year. A second lens (`tlView = "stage"`) shows
  current release maturity instead of changes over time.
- **A sponsor banner** in the `#spotlight` slot at the top of Home, a **random-entry roulette** with brick confetti, and a deadpan "days
  since the last change" counter.
- **The quiz**, in two modes: *Associate* (guess the current name, 5 questions) and *Professional*
  (name the feature from its definition, 10 questions). Distractors are built from real former names
  in the same rename chain and from `prediction` values, which is what makes them hard. The result
  links to `/badges/<n>-of-5/` for sharing.

## Styling

[`www/styles.css`](../../www/styles.css) - CSS variables under `data-theme="light"` / `data-theme="dark"`,
**dark by default** - a saved choice in `localStorage` (`rebricked-theme`) wins. The app sets it
in a head script before first paint, and every generated page (entry, hub, guide, badge) does the
same through `THEME_BOOT` from `build_badges.py`, so following the Learn item or an entry link
never flips the theme. The rail is pixel-identical on both: the New button and every rail item pin
a whole-pixel `line-height` (18px), because they are `<button>`s in the app and `<a>`s on the
generated pages, and a button's default `normal` line-height differs from an anchor's inherited
1.55. Keep new rail chrome on the same rule.

The app's sidebar rail is always dark. A **generated** page additionally carries
`<html data-vendor="<vendor>">`, and a vendor may redefine the rail and accent tokens wholesale
under `:root[data-vendor="..."]` - `/snowflake/` swaps in Snowsight's light rail and Snowflake
blue, in both themes. Note that `build_entries.py` inlines its own `<style>` block *after* the
`styles.css` link, so a vendor rule that has to beat one of those selectors needs more than equal
specificity (`.hub-doc.sf-home h1`, not `.sf-home h1`) - not an `!important`.

Status colours are three dedicated tokens, each with a dark
value: `--c-active` (green), `--c-renamed` (slate), `--c-deprecated` (amber). The brand red
(`--accent`) is chrome only, never a status.

## Conventions that are not negotiable

- **No runtime dependencies.** No framework, no bundler, no JS toolchain.
- **Escape everything** from the data through `escapeHtml` / `escapeAttr`.
- **Analytics can never throw into a user path.** New tracking goes behind the guarded `track()`
  helper; see [analytics-events.md](analytics-events.md).

The shared top bar on generated pages links to `/about/` through a `?` icon button
(`#about-top`), as does the app top bar. The markup lives in two places that must match:
`TOPBAR` in `build_badges.py` and the hand-written `www/index.html`.

## Card share composer

The card's LinkedIn action opens a local composer with an editable post and a PNG preview 1200 pixels wide and at least 630 pixels tall. The image and post text show the complete rename chain in order, or the selected entry for other statuses; the image grows to fit the timeline and description. Down arrows and struck-through names lead to the last name on a dark band. The footer carries the site logo and domain. The post starts with `@Databricks` and describes the latest rename or lifecycle event. It ends with `#Databricks #DataEngineering #Rebricked` after the source link. It uses the last entry’s description and includes any documented replacement. The post text always links to the production site, including when composed on localhost. Readers can download the image and copy the post text independently; the action does not publish or open LinkedIn.
