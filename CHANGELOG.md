# Changelog

## 2026-12-24

### Fixed mobile donate-card clipping, made Donate buttons jump straight to it, and hid placeholder defender cards on mobile

The embedded PayPal "giving campaign" iframe on `/thedefenders` had a fixed
`height="400"` HTML attribute. CSS already shrank its *width* responsively
(`max-width: 100%`), but the height never grew to match on narrow viewports,
and `scrolling="no"` meant any content that didn't fit was silently clipped
instead of scrollable. Gave it more room on mobile and a scrollable fallback:

`src/components/BackThisPitch/BackThisPitch.js:449`
```jsx
<iframe
  className="backthis-pitch__donate-card"
  src="https://www.paypal.com/giving/campaigns?campaign_id=9XZJPF6JWSVYS"
  title="PayPal donate campaign card"
  frameBorder="0"
  width="382"
  height="400"
  scrolling="auto"
></iframe>
```

`src/components/BackThisPitch/BackThisPitch.scss:1235-1237`
```scss
.backthis-pitch__donate-card {
  height: 480px;
}
```

The "Donate" (header) and "Donate Now" (hero) buttons linked to
`#backthis-pitch-ask`, the top of the whole campaign section — on mobile that
left the visitor scrolled to the funding-category cards, with the actual
PayPal box another screen or two further down. Gave the donate box its own id
and pointed both buttons at it directly, plus `scroll-padding-top` so the
fixed header doesn't cover it on arrival:

`src/components/BackThisPitch/BackThisPitch.js:177,202,443`
```jsx
<a className="backthis-pitch__donate-btn backthis-pitch__donate-btn--header" href="#backthis-pitch-donate">Donate</a>
...
<a className="backthis-pitch__donate-btn backthis-pitch__donate-btn--hero" href="#backthis-pitch-donate">Donate Now</a>
...
<div className="backthis-pitch__animate backthis-pitch__donate" id="backthis-pitch-donate">
```

`src/components/BackThisPitch/BackThisPitch.scss:14-17`
```scss
html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}
```

Also hid the three "Coming Soon!" placeholder cards in "Meet the Defenders"
on mobile, so the grid there only shows Phil and Kayla's real cards until the
rest are lined up:

`src/components/BackThisPitch/BackThisPitch.js:272-278`
```jsx
{defenders.map((defender, index) => (
  <div
    className={`backthis-pitch__animate backthis-pitch__defender-card${
      defender.name === 'Coming Soon!' ? ' backthis-pitch__defender-card--placeholder' : ''
    }`}
    key={index}
  >
```

`src/components/BackThisPitch/BackThisPitch.scss:1239-1241`
```scss
.backthis-pitch__defender-card--placeholder {
  display: none;
}
```

## 2026-12-10

### Added a fixed header and a Substack signup widget to /thedefenders

The hero video on `/thedefenders` showed a generic photo (`IMG_9535.JPG`, via a CSS
`background-image` behind the video) until the video actually started playing.
Replaced it with a real poster frame extracted from the hero video itself via
`ffmpeg` (saved as `public/videos/120626-highlight-2-poster.jpg`), plus a small
CSS spinner overlay that fades out once the video reports it's playing.

`src/components/BackThisPitch/BackThisPitch.js:139-150`
```jsx
<div className="backthis-pitch__hero" id="backthis-pitch-top">
  <video
    ref={heroVideoRef}
    className="backthis-pitch__hero-video"
    src="/videos/120626-highlight-2.mp4"
    poster="/videos/120626-highlight-2-poster.jpg"
    autoPlay
    muted
    loop
    playsInline
    onPlaying={() => setIsHeroVideoPlaying(true)}
  />
  {!isHeroVideoPlaying && <div className="backthis-pitch__hero-spinner" />}
```

`src/components/BackThisPitch/BackThisPitch.scss:198-216`
```scss
.backthis-pitch__hero-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  border: 3px solid rgba($white, 0.3);
  border-top-color: $white;
  border-radius: 50%;
  animation: backthis-pitch-spin 0.9s linear infinite;
}

@keyframes backthis-pitch-spin {
  to {
    transform: rotate(360deg);
  }
}
```

The now-unused `heroImage` field was removed from this page's own data file
(`src/data/backthis-pitch.js`) — `IMG_9535.JPG` itself is kept, since the other
sponsorship pitch pages still use it as their hero background.

Also added a fixed header (brand link, anchor nav to each section, and a "Join
the Email List" CTA), matching the main site's `Navbar` pattern but scoped to this
page's own charcoal/blue palette and Anton/Inter type.

`src/components/BackThisPitch/BackThisPitch.js:129-137`
```jsx
<header className="backthis-pitch__header">
  <a className="backthis-pitch__header-brand" href="#backthis-pitch-top">The Defenders</a>
  <nav className="backthis-pitch__header-links">
    {navLinks.map((link) => (
      <a className="backthis-pitch__header-link" href={link.href} key={link.label}>{link.label}</a>
    ))}
  </nav>
  <a className="backthis-pitch__header-cta" href="#backthis-pitch-join">Join the Email List</a>
</header>
```

`src/components/BackThisPitch/BackThisPitch.js:49-56`
```js
const navLinks = [
  { label: "Mission", href: "#backthis-pitch-mission" },
  { label: "Tone", href: "#backthis-pitch-tone" },
  { label: "Track Record", href: "#backthis-pitch-track-record" },
  { label: "Creator", href: "#backthis-pitch-creator" },
  { label: "Audience", href: "#backthis-pitch-audience" },
  { label: "The Ask", href: "#backthis-pitch-ask" },
]
```

Finally, added the same Substack embed widget already used on the main site's
Contact section to this page's closing CTA (it previously only linked out to
Substack, with no inline signup form), placed above the Email/Instagram/Substack
links, and reworked the CTA copy to point at it.

`src/components/BackThisPitch/BackThisPitch.js:356-374`
```jsx
<div className="backthis-pitch__section backthis-pitch__cta backthis-pitch__section--light" id="backthis-pitch-join">
  <div className="backthis-pitch__animate backthis-pitch__cta-content">
    <p className="backthis-pitch__kicker">Let's Go</p>
    <h2 className="backthis-pitch__title">Turn Inspiration Into Action</h2>
    <p className="backthis-pitch__cta-subtext">
      The campaign is launching soon. If you believe in protecting the wild places that
      bring us together, I'd love to have you involved. Join the email list below to be
      the first to know when it goes live, reach out to learn more, or help bring this
      vision to life.
    </p>
    <div className="backthis-pitch__cta-embed">
      <p className="backthis-pitch__cta-embed-title">Join the Email List</p>
      <iframe src="https://jamcaudill.substack.com/embed" width="480" height="320" style={{ border: '1px solid #EEE', background: 'white' }} frameBorder="0" scrolling="no" title="Join the email list"></iframe>
    </div>
    <div className="backthis-pitch__cta-links">
      <a className="backthis-pitch__cta-link" href="mailto:j.caudill7177@gmail.com">Email</a>
      <a className="backthis-pitch__cta-link" href="https://www.instagram.com/jam.caudill/" target="_blank" rel="noreferrer">Instagram</a>
      <a className="backthis-pitch__cta-link" href="https://substack.com/@jamcaudill" target="_blank" rel="noreferrer">Substack</a>
    </div>
  </div>
</div>
```

## 2026-11-13

### Added a standalone /stays page listing all three package tiers

The Packages section on the homepage was simplified to a single Custom tier on
2026-10-24, dropping the Story (3–4 nights) and Signature (5+ nights) tiers
entirely. Rather than re-adding them to the homepage, gave them a dedicated page at
`/stays` with all three tiers side by side, following the existing
`react-router-dom` route pattern used by `/sponsorship`.

`src/index.js:21`
```jsx
<Route path="/stays" element={<Stays />} />
```

`src/components/Stays/Stays.js:10-39`
```js
const stays = [
  {
    id: "1",
    name: "Story",
    nights: "3–4",
    deliverables: [
      "50 professional photos",
      "6 clips for marketing & stories",
      "1 short-form reel (15–30 sec)",
    ],
  },
  {
    id: "2",
    name: "Signature",
    nights: "5+",
    deliverables: [
      "50–100 professional photos",
      "10 professional clips for whitelabel marketing",
      "1 personalized reel documenting the full experience",
    ],
    featured: true,
  },
  {
    id: "3",
    name: "Custom",
    nights: "Flexible",
    custom: true,
    description: "Bigger stay, more content, or something specific in mind? Let's build a package around your space and goals.",
  },
];
```

## 2026-11-10

### Reworked the generic sponsorship pitch into a standalone page at /sponsorship

Previously `SponsorshipPitch` lived at `/sponsorship/:slug`, looked up by slug in an
array with a single "australia" entry, and still had its original Vintage Surf
cream/orange styling plus unfilled placeholders (`[BRAND] × Jamie Caudill` in the
hero, a TODO story paragraph). Simplified the route and the data shape, restyled to
match the Outerknown/Zeal Optics family, and rewrote the copy to focus on adventure
storytelling rather than environmental advocacy.

`src/index.js:20`
```jsx
<Route path="/sponsorship" element={<SponsorshipPitch />} />
```

`src/data/sponsorship-pitches.js:1`
```js
// Generic, brand-agnostic sponsorship pitch for the Australia road trip —
// lives at /sponsorship as-is, and doubles as the template to fork when
// pitching a specific brand (see ZealOpticsPitch, PatagoniaPitch,
// SunBumPitch, OuterknownPitch, SurfriderPitch for forks).
const sponsorshipPitch = {
  destination: "Australia",
  dates: "December 2026",
  storyAngle: "A van trip from Brisbane down the coast — surfing, camping, and documenting the people and places worth protecting along the way.",
  story: [
    "Fly into Brisbane and work my way down the coast by van, camping and surfing along the way, connecting with the people and places worth protecting, and filming the work it takes to give them a voice. Structured as a documentary series — two to three episodes per country (Australia, New Zealand, and beyond) — tied together into a single throughline by the end.",
  ],
  ...
}
```

Dropped the brand placeholder and the "[BRAND]" bug in the hero kicker (this page
doesn't name one sponsor), and dropped the "The Defenders" project badge for the
same reason.

`src/components/SponsorshipPitch/SponsorshipPitch.js:112`
```jsx
<p className="pitch__hero-kicker">Open For Sponsorship</p>
```

Restyled from the Vintage Surf cream/orange palette to match
`OuterknownPitch.scss`'s charcoal/blue palette and Anton display type, so the generic
page and its per-brand forks read as one consistent template.

Also rewrote "The Format" section's copy: removed the "3 to 4 partner
organizations" volunteer-NGO framing and replaced it with copy centered on
connecting outdoor adventure to nature, mindfulness, health/fitness, and
sustainability, and swapped the activism-themed Galadriel quote for a John Muir one
that fits the new tone.

`src/components/SponsorshipPitch/SponsorshipPitch.js:236-249`
```jsx
<div className="pitch__section pitch__format">
  <p className="pitch__kicker">The Format</p>
  <h2 className="pitch__title">The Throughline</h2>
  <p className="pitch__format-text">
    Every stop on this trip starts with the activity — a surf session, a
    climb, a day in the snow — and follows wherever it leads: time in
    nature, a mindfulness practice, the physical challenge of pushing your
    body, or a closer look at how the people living there relate to wild
    places.
  </p>
  <p className="pitch__format-text">
    I want to tell stories that connect outdoor adventure — surfing,
    climbing, skiing — to nature, mindfulness, health and fitness, and
    sustainability.
  </p>
```

Finally, removed the Mission section's "Maroon Belles" family-history paragraph
(and the now-dead marker/link logic in the component that only existed to
hyperlink it), leaving the Mission section with just the trip-logistics paragraph.

## 2026-10-29

### Added a direct sponsorship pitch page for Outerknown, compressed carousel images, synced the Contact CTA

New route at `/sponsorship/outerknown`, forked from `SurfriderPitch` with the same
styling/structure but reframed around the trip itself (van, Brisbane, Australia then
New Zealand) rather than wilderness conservation, pitching Outerknown's focus on
quality/sustainability over fast fashion. Adds a short autoplaying, looping history
video and a Waves & Wifi badge alongside the Surfrider/Deep Sea logos in Past
Collaborations; CTA links swapped to Email/Instagram/Substack (dropped WhatsApp to
avoid scraper spam).

`src/index.js:8,19`
```jsx
import OuterknownPitch from './components/OuterknownPitch/OuterknownPitch';
...
<Route path="/sponsorship/outerknown" element={<OuterknownPitch />} />
```

`src/components/OuterknownPitch/OuterknownPitch.js:243`
```jsx
<video src="/videos/outerknown-ok.mp4" poster="/videos/outerknown-ok-poster.jpg" controls loop autoPlay muted playsInline />
```

Bug caught after publishing: the pillars/tone-tile carousel images were raw camera
exports (1080-2000px long edge, 9.2MB combined for 12 files) despite rendering in
~160-320px tiles, making the pitch pages slow to load. Downsized to max 960px long
edge at JPEG quality 68 via `sips`, bringing the total to ~1.0MB (roughly 9x smaller)
with no visible quality loss.

Also replaced the WhatsApp link with Substack in the main site's Contact section
(`src/components/Contact/Contact.js:40`), matching a swap already made on `main`, to
keep this branch in sync.

```jsx
<a className="contact__link" href="https://substack.com/@jamcaudill" target="_blank" rel="noreferrer">Substack</a>
```

### Added a direct sponsorship pitch page for Surfrider Foundation

New route at `/sponsorship/surfrider-foundation`, forked from the generic
`SponsorshipPitch` template into its own `SurfriderPitch` component/stylesheet/data
file so copy, palette, and section order could diverge freely without touching the
other pitch page.

`src/index.js:7,17`
```jsx
import SurfriderPitch from './components/SurfriderPitch/SurfriderPitch';
...
<Route path="/sponsorship/surfrider-foundation" element={<SurfriderPitch />} />
```

The mission copy was reframed from a single feature-length documentary into an
episodic format — one nonprofit per episode, tied together by the end — with the
same format continuing into a New Zealand leg right after Australia.

`src/data/surfrider-pitch.js:8`
```js
"... Rather than one feature-length film, I'm structuring it as a series — three to
four episodes, each centered on a different nonprofit — and tying them together into
a single throughline by the end. Told through the lens of surfing and waterpeople.",
```

The "Our History" section's past-collaboration case studies can now show either a
single static cover image or an auto-rotating Swiper of photos — used for the new
Outdoor Alliance × Surfrider Ocean Beach photoshoot (7 photos, no manual arrows, just
autoplay) alongside the existing Paddle Out for #DefendTheDeep card.

`src/components/SurfriderPitch/SurfriderPitch.js:285-297`
```jsx
{collab.photos ? (
  <Swiper
    className="surfrider-pitch__case-study-image surfrider-pitch__case-study-swiper"
    modules={[Autoplay]}
    loop={true}
    autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
  >
    {collab.photos.map((photo, index) => (
      <SwiperSlide key={index}>
        <img src={photo} alt={collab.title} />
      </SwiperSlide>
    ))}
  </Swiper>
) : (
  <img className="surfrider-pitch__case-study-image" src={collab.cover} alt={collab.title} />
)}
```

Also dropped the "Proof of Work" content-numbers section and the Letter of
Invitation/visa ask (tourist visa for now, so no longer the thing to lead with),
reworked the sponsorship asks into Gear & Product / Financial Support / Contacts
(introductions to local wilderness defenders) under a new "The Ask" heading, linked
the Maroon Belles mention to its source article, and removed the "Get in touch if you
would like to collaborate!" line from the shared About Me bio (`src/data/about-me.js`)
used across all three pitch pages.

Bug caught while reviewing the tone-tile carousel: each tile had a `box-shadow` the
pillar tiles didn't, and it bled through the Swiper's clip boundary from the
off-screen looped slide, showing up as a dark smear on the left edge against the
section's white background.

`src/components/SurfriderPitch/SurfriderPitch.scss:298-302`
```scss
.surfrider-pitch__tone-tile {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 4px;
}
```

A few of these polish passes (trimmed ask copy, "Collaborations" wording, a Swiper
gutter-padding fix so looped slides don't peek into the nav-arrow gutter) were carried
back to the generic `SponsorshipPitch` page as well.

## 2026-10-28

### Switched sponsorship pitch carousels to Swiper, fixed a mobile overflow bug, filled in real content

Replaced the hand-rolled `overflow-x: auto` scroll track for the pillars section with
the `swiper` library (added as a dependency), reused the same pattern for the new
Color Palette & Tone section's tone tiles, and added manual prev/next arrows to both
on top of the existing autoplay.

`src/components/SponsorshipPitch/SponsorshipPitch.js:149-169`
```jsx
<Swiper
  className="pitch__pillars"
  modules={[Autoplay, Navigation]}
  spaceBetween={24}
  slidesPerView={4}
  loop={true}
  navigation={true}
  autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
  breakpoints={{
    0: { slidesPerView: 2 },
    640: { slidesPerView: 3 },
    900: { slidesPerView: 4 },
  }}
>
  {pillars.map((pillar) => (
    <SwiperSlide className="pitch__pillar" key={pillar.label}>
      <img src={pillar.image} alt={pillar.label} />
      <span className="pitch__pillar-label">{pillar.label}</span>
    </SwiperSlide>
  ))}
</Swiper>
```

The nav arrows are bare chevrons (no circle/background) positioned outside the
carousel images rather than overlapping them, colored per section for contrast —
cream on the coral pillars section, coral on the cream tone-tiles section.

`src/components/SponsorshipPitch/SponsorshipPitch.scss:176-208`
```scss
.pitch__pillars,
.pitch__tone-tiles {
  max-width: 1100px;
  width: 100%;
  padding: 0 2.75rem;
  box-sizing: border-box;

  .swiper-button-next,
  .swiper-button-prev {
    width: 24px;
    height: 24px;
    margin-top: -12px;
    background: none;
    transition: opacity .2s ease-in-out;

    &::after {
      font-size: 1.2rem;
      font-weight: 700;
    }

    &.swiper-button-disabled {
      opacity: .3;
    }
  }

  .swiper-button-prev {
    left: 0;
  }

  .swiper-button-next {
    right: 0;
  }
}
```

Bug caught while testing mobile widths: `html`'s sitewide `display: flex;
justify-content: center;` pattern (`src/App.scss`) means a child's width is
shrink-to-fit rather than pinned to the viewport. That's normally invisible, but the
pillars carousel's real content is wider than the screen, and its unclamped width
bubbled all the way up through `.pitch__about` to `.pitch`, blowing the whole page out
to ~748px on a 390px phone (confirmed directly via `body.scrollWidth`). Fixed by
anchoring `.pitch` to the real viewport instead of a percentage of a shrink-to-fit
ancestor.

`src/components/SponsorshipPitch/SponsorshipPitch.scss:19-22`
```scss
.pitch {
  width: 100vw;
  max-width: 100vw;
}
```

Also filled in real audience numbers and an Instagram insights screenshot (replacing
the `[FOLLOWER COUNT]` / `[REACH]` placeholders and the "drop in a screenshot" note
from the previous entry), added an adventure-section story paragraph, and swapped in
final trip photos for the About/pillars/tone sections.

## 2026-10-26

### Added a brand sponsorship pitch page at /sponsorship/:slug

Built on branch `sponsorship-pitch-page` (not merged to `main`, so it won't hit
production). Standalone page, unlinked from the main site, for sending brands a
tailored pitch per upcoming adventure. Reintroduced `react-router-dom` (previously
removed as unused) to give it a real, directly-linkable route; reuses real bio,
portfolio metrics, and brand-partner content from existing data files, with
bracketed placeholders (`[DESTINATION]`, `[DATES]`, `[FOLLOWER COUNT]`, etc.) for
trip specifics and audience numbers that still need to be filled in before sending.

`src/index.js:1-19`
```js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SponsorshipPitch from './components/SponsorshipPitch/SponsorshipPitch';

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/sponsorship/:slug" element={<SponsorshipPitch />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
```

`src/data/sponsorship-pitches.js:1`
```js
const sponsorshipPitches = [
  {
    slug: "australia",
    destination: "[DESTINATION]",
    dates: "[DATES]",
    storyAngle: "[STORY ANGLE]",
    heroImage: require('../images/DSC04162.jpg'),
    audience: {
      followers: "[FOLLOWER COUNT]",
      platform: "[PRIMARY PLATFORM]",
      reach: "[REACH]",
    },
    contentFormats: [ /* ... */ ],
  },
]
```

New page component + stylesheet: `src/components/SponsorshipPitch/SponsorshipPitch.js`
(256 lines) and `SponsorshipPitch.scss` (572 lines) — 8 sections (hero, bio/content
pillars, audience, the adventure, proof-of-work metrics, deliverables, partnership/ask,
closing CTA), styled with the site's existing Cormorant Garamond + cream/dark palette.

Bug caught during review: the closing CTA section's GSAP scroll-triggered fade-in
never fired because the section was shorter than the viewport's trigger threshold —
fixed by matching `Contact.scss`'s `min-height: 60vh` pattern.

`src/components/SponsorshipPitch/SponsorshipPitch.scss:474-477`
```scss
.pitch__cta {
  min-height: 60vh;
  justify-content: center;
}
```

## 2026-10-24

### Simplified Packages to a single Custom tier

Removed the "Story" and "Signature" tiers, leaving only the custom tier, and added
a layout modifier so the lone card doesn't stretch to the old 3-card width.

`src/data/packages-data.js:1`
```js
const packagesData = [
  {
    id: "1",
    name: "Custom",
    nights: "Flexible",
    custom: true,
    description: "Bigger stay, more content, or something specific in mind? Let's build a package around your space and goals.",
  },
]
```

`src/components/Packages/Packages.js:38`
```jsx
<div className={`packages__cards${packagesData.length === 1 ? " is-single" : ""}`}>
```

`src/components/Packages/Packages.scss:45-47`
```scss
.packages__cards.is-single {
  max-width: 420px;
}
```
