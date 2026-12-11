# Block catalog

Every CMS block the frontend provides. Check it before creating a block; update it when a block is added or gets a new variant.

| Block | CMS id | What it is | Layout | Variants | Used on |
| ----- | ------ | ---------- | ------ | -------- | ------- |
| HeroSearch | `hero-search` | Page hero: photo, title and search bar for villas/boats/experiences/services | Full-bleed photo with dark overlay; title top-left, tabs + search bar + trust row at the bottom. Mobile: compact search card that opens a full-screen panel | — (search, rating and highlights are optional) | Home |
| DestinationCards | `destination-cards` | Editorial cards linking to destinations | Header; 5 tall cards (image 4:5, name, text) per row. Mobile: horizontal scroll | background | Home |
| ListingCards | `listing-cards` | Villas, boats, experiences or services from the backend catalog | Header; optional tabs (one per catalog section) and destination filters; 3-column cards (image 10:7, eyebrow, name, summary, price). Mobile: horizontal scroll, CTA as full-width button | background · sources (2+ = tabs) · filterByDestination · limit 3/6 · CTA placement follows note/controls/header | Home (×3: villas, boats, experiences + services) |
| Steps | `steps` | Numbered "how it works" steps | Header; 3 columns with a top rule, big gold number, title, text; note with inline link. Mobile: rows, number on the left | background (night default) | Home |
| SplitFeature | `split-feature` | Photo half + text half with a divided list and CTAs | 2 columns, photo full-bleed. Mobile: photo on top | imageSide left/right · background (night default) | Home (weddings) |
| JournalHighlights | `journal-highlights` | A few journal articles | Header with link; 3 cards. Mobile: list with thumbnails | background | Home |
| Faq | `faq` | Questions and answers + FAQPage structured data | Header left (5/13), accordion right (8/13). Mobile: stacked | background (soft-cream default) | Home |
| CtaBanner | `cta-banner` | Closing call to action | Centered logo, title, text and up to 2 buttons over a darkened photo | image optional · showLogo | Home |
