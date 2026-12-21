# madhugokul.com

Madhu Gokul's personal universe: essays, thought process, principles,
quotes and experiences. A minimalist static site (Jekyll) on GitHub Pages.
Blank slate, begun December 2026.

## How publishing works

Madhu shares content in chat with Muse; Muse publishes it here as
markdown. Formats:

| Form | Where | Filename |
|---|---|---|
| Essay | `_posts/` | `YYYY-MM-DD-short-title.md` |
| Principle | `_principles/` | `topic-short-title.md` |
| Thought process | `_thoughts/` | `YYYY-MM-DD-short-title.md` |
| Experience | `_experiences/` | `YYYY-MM-DD-short-title.md` |
| Quote | `_data/quotes.yml` | append an entry |

Front matter for every piece:

```yaml
---
title: "Title"
topic: grief        # anger | grief | chronic-pain | resilience | acceptance (optional; drives colour + mood picker)
image: "https://…"  # optional Margin side image (licensed, muted, matched to text)
image_alt: "…"      # image_credit / image_credit_url for attribution
lede: "One quiet line shown in listings."
date: 2026-12-20    # essays / thoughts / experiences
order: 1            # principles only: position within the topic room
---
Body in markdown.
```

Unpublished format examples live in `_principles/_example.md`,
`_thoughts/_example.md`, `_experiences/_example.md` (`published: false`).

## Topics & colours

Defined in `_data/topics.yml` — one quiet, desaturated colour per emotion.
Add a topic there, plus a page in `topics/<slug>.md`, and it appears in
the mood picker and Principles index automatically.

## Mood entry (no login)

The homepage asks how a visitor is arriving. Picking a mood surfaces
matching principles, thought process, quotes, essays and experiences
(in that order), shifts the accent colour, and remembers the choice in
the visitor's own browser `localStorage` only (`mg-mood`). It can be
changed or cleared on the homepage. No accounts, no server, no tracking.

## Do not break

- `CNAME` must contain exactly `madhugokul.com`.
- `_config.yml` `url` must stay `https://madhugokul.com`.
