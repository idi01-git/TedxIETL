# TEDxIETLucknow — Design Direction

## 1. Design summary

The current site presents TEDxIETLucknow as a cinematic, future-facing event about ideas moving through time. Its visual language combines:

- TEDx’s high-contrast black and red identity
- A condensed editorial display face for impact and urgency
- Monospace metadata that feels technical, archival, and event-oriented
- Cosmic space, faint grids, glows, and star fields to suggest possibility
- The `Kaalchakra` clock motif to connect the future-facing technology aesthetic to the theme of time and cycles
- Large atmospheric artwork of Lucknow and the TEDx “X” to keep the event rooted in place

The result should feel like a premium conference identity with a sci-fi editorial edge: controlled, bold, intelligent, and slightly mysterious.

## 2. Brand personality

### Desired qualities

- Bold, not loud
- Intelligent, not academic
- Futuristic, not sterile
- Local, not provincial
- Premium, not ornamental
- Energetic, but never chaotic

### Visual taste

The design prefers dark negative space, oversized type, precise alignment, quiet borders, sparse red accents, and slow atmospheric motion. Red is a signal color, not a background color to use everywhere. The page should feel like a stage in darkness where the next idea is about to appear.

### Avoid

- Generic startup gradients
- Too many competing glows
- Bright red body copy
- Decorative graphics without a relationship to time, ideas, Lucknow, or the TEDx mark
- Rounded, playful UI that conflicts with the editorial/technical tone
- Dense copy blocks above the fold
- Excessive uppercase text outside labels and display moments

## 3. Color system

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0A0A0A` | Primary page background and hero negative space |
| `--bg-card` | `#111111` | Elevated sections, cards, and theme surfaces |
| `--red` | `#EB0028` | TEDx accent, active states, CTAs, key words, topic markers |
| `--red-soft` | `rgba(235, 0, 40, 0.4)` | Glows, decorative lines, hover atmosphere |
| `--white` | `#FFFFFF` | Main headlines, primary labels, high-priority UI |
| `--text-muted` | `#999999` | Supporting copy, descriptions, secondary navigation |
| `--text-faint` | `#4A4A4A` | Watermarks, ghost type, low-priority decoration |
| `--border` | `rgba(255, 255, 255, 0.08)` | Card edges, section separators, quiet structure |

### Color rules

1. Keep most surfaces between `#050505` and `#111111`.
2. Use white for hierarchy and red for emphasis.
3. Keep red glows subtle; the glow should be felt before it is noticed.
4. Use borders at low opacity so layout is visible without becoming boxed-in.
5. Do not use muted gray for interactive text when contrast would become unclear.

## 4. Typography

### Font roles

| Role | Font | Treatment |
| --- | --- | --- |
| Display / hero / section titles | Bebas Neue | Uppercase, tight leading, large scale, occasional red emphasis |
| Body / navigation / controls | Inter | Sentence case for copy; medium or semibold for interaction |
| Metadata / labels / dates / technical detail | JetBrains Mono | Uppercase, tracked out, compact |
| Theme subtitle / editorial accent | Playfair Display | Italic serif, restrained use only |

### Current type scale

- Hero title: `clamp(56px, 8vw, 104px)` with approximately `0.9` line-height
- Section titles: roughly `clamp(40px, 6–7vw, 64–88px)`
- Theme title: up to `100px`
- Card titles: `24–26px` Bebas Neue
- Body copy: `13.5–16px`, generally `1.65–1.75` line-height
- Labels and metadata: `9–13px`, normally uppercase with `0.1–0.3em` tracking

### Type behavior

- Display typography is structural: it creates the composition, not just the heading.
- Keep display lines short and allow generous negative space around them.
- Use red on one word or phrase to establish a visual anchor.
- Do not use Bebas Neue for long copy.
- Use monospace for context, not for paragraphs.
- Keep body copy readable against the black surfaces; never rely on glow for legibility.

### Implementation note

`Playfair Display` is referenced by the theme and speaker styles but is not currently included in the Google Fonts import in `index.html`. Add it to the font import or replace the reference with an intentionally selected fallback. The design system assumes Playfair Display is loaded when the italic editorial subtitle is used.

## 5. Layout and composition

### Global composition

- Use a centered content width around `1180–1200px`.
- Desktop page padding is generally `48px`; mobile padding is `16–24px`.
- Let sections breathe with `96–128px` vertical padding on desktop and `64–88px` on mobile.
- Use asymmetry where it helps the story: text and clock visual, content and artwork, left/right timeline cards.
- Use full-bleed backgrounds with constrained content layers above them.

### Section rhythm

The current page follows this narrative:

1. Hero: identity, theme, date, and invitation
2. Stats: credibility and social proof
3. Theme: meaning of `Kaalchakra`
4. Speakers: human voices and expertise
5. Countdown: anticipation and urgency
6. Timeline: event journey and milestones
7. Sponsors: ecosystem and support
8. Venue: Lucknow context and physical destination
9. Footer: practical information and conversion

This order is strong. New sections should support the same movement from atmosphere → proof → meaning → people → action.

### Responsive behavior

- Desktop: preserve split compositions and generous art scale.
- Tablet: collapse complex split layouts early, around `1024px`.
- Mobile: stack content, reduce decorative density, keep the headline dominant, and remove non-essential clock/connective ornament.
- Never let decorative artwork push primary content below the first meaningful viewport.
- Mobile interactions should remain tap-friendly and should not depend on hover.

## 6. Component language

### Navigation

- Fixed, transparent-to-dark navigation over the hero.
- Logo is the strongest left anchor.
- Links are quiet by default and become white when active or hovered.
- Active state is a thin TEDx red underline.
- On mobile, use the existing three-line menu trigger and ensure it has a visible open state.

### Eyebrow labels

Use the existing pattern: a small red dot followed by tracked uppercase monospace text. Eyebrows establish context and should appear above major section titles, not above every small card.

### Buttons

- Primary: solid `#EB0028`, white text, compact radius, medium weight.
- Secondary: transparent, low-opacity white border, white text.
- Hover: small lift, stronger contrast, and restrained glow only where useful.
- Keep button heights around `48–50px` and horizontal padding around `24–26px`.
- Button labels should use clear action language: `Explore More`, `Know More`, `View All Speakers`.

### Cards

- Dark surfaces with subtle borders and medium corner radii (`8–16px`).
- Use red as a topic marker, edge, or hover state—not as a full card fill.
- Speaker cards should prioritize face/photo, name, role, then short bio.
- Keep card copy concise; the card is a doorway to the profile, not the full profile.

### Data and stats

- Large Bebas Neue number.
- Small, tracked label beneath it.
- Thin divider used as a quiet rhythm device.
- Keep the data row sparse and balanced; the numbers are proof points, not decoration.

### Timeline

The timeline’s circular clock center and alternating cards are a strong signature. On smaller screens, remove the connector geometry and turn it into a clear vertical sequence with a red edge marker.

### Footer

The footer should remain dense but calm: practical links, event information, newsletter signup, and licensing. The oversized red watermark is appropriate as a low-opacity closing gesture; it must remain behind content and never reduce contrast.

## 7. Imagery and graphic assets

### Existing asset roles

- `tedx-iet-lucknow-logo.png`: primary brand lockup
- `lucknow-museum-glow.png`: place-based hero atmosphere
- `hero-x-3d.png`: central TEDx/hero energy and depth
- `countdown-x-gradient.png`: secondary X motif for anticipation section
- `clock-face.png`, `clock-face1.png`, `clock-face-2.png`: Kaalchakra visual system and decorative clocks
- `clock-needle.png`: time movement and animated focal point

### Art direction

New imagery should feel nocturnal, architectural, and directional. Prefer:

- One dominant subject over busy collage
- Deep blacks with controlled red or warm amber light
- Architectural or mechanical forms tied to Lucknow or time
- Transparent-background objects when layering is needed
- High-resolution source artwork with soft edges that survive dark compositing

Do not generate new assets for decoration alone. Existing clock, X, and Lucknow assets already provide a coherent visual vocabulary. Generate only when a content gap exists, such as approved speaker portraits, a missing venue image, or a specific campaign visual.

## 8. Motion and interaction

The motion language is slow, atmospheric, and reveal-driven:

- Hero artwork breathes subtly.
- Star layers drift at long durations.
- Clock needles rotate continuously and slowly.
- Cards and stats rise into view on scroll.
- Buttons lift by approximately `1px` and may use a small magnetic cursor effect on desktop.
- Sponsor logos move continuously, with hover pause behavior.

### Motion rules

1. Motion should reveal hierarchy, not distract from it.
2. Use long, soft easings for atmospheric elements and `0.2–0.4s` transitions for controls.
3. Avoid simultaneous high-amplitude movement in more than one focal layer.
4. Respect `prefers-reduced-motion`; the current CSS/JS pattern should remain the standard.
5. Cursor trails and magnetic interactions are progressive enhancement, never required for usability.

## 9. Accessibility and quality bar

- Maintain readable contrast for all body text and controls.
- Every meaningful image needs useful alt text; decorative images should use empty alt text.
- Preserve visible keyboard focus states; do not allow the custom cursor rules to hide focus cues.
- Ensure the mobile menu is keyboard accessible and communicates expanded/collapsed state.
- Keep animations disabled or reduced for users who request reduced motion.
- Use real buttons for actions and real links for navigation.
- Avoid relying on color alone to indicate status or active state.
- Test long speaker names, missing images, and date changes without breaking layout.

## 10. Content and copy tone

Copy should be concise, confident, and idea-led. Use language that suggests movement and possibility without sounding like corporate hype.

Good: “A platform for the brightest minds to inspire, innovate, and ignite change.”

Prefer:

- Strong verbs
- Short paragraphs
- Concrete event information
- A little poetic language around `Kaalchakra`
- Clear calls to action

Avoid:

- Empty superlatives
- Long mission statements in UI cards
- Unexplained technical jargon
- Repeating “inspire”, “innovate”, and “impact” in every section

## 11. Implementation checklist

- [ ] Load the intended Playfair Display face or remove the unused reference.
- [ ] Keep the token names in `css/style.css` as the single source of truth for core colors and fonts.
- [ ] Prefer shared section, eyebrow, button, and container primitives over one-off variants.
- [ ] Keep desktop max-width near `1200px` and mobile horizontal padding between `16px` and `24px`.
- [ ] Preserve the black/red/white hierarchy across all new sections.
- [ ] Keep new decorative motion behind content and below the contrast threshold.
- [ ] Verify all new assets for file size, responsive cropping, and dark-background contrast.
- [ ] Run a reduced-motion pass before shipping.
- [ ] Replace placeholder speaker names, topics, and date text before launch.
- [ ] Fix text encoding issues visible in the current HTML output, such as malformed em dashes and arrows, before production.

## 12. One-line design test

If a new element does not feel like a precise signal appearing in a dark, intelligent, time-aware stage, it probably does not belong in this system.
