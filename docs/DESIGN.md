# Design notes — the "Kivu" identity

These notes describe the visual system of the site. They double as the concept text for a design-award submission.

## Concept

The site is built from the landscape of Bukavu, on the south shore of Lake Kivu: volcanic dark ground, the glow of magma, the lake, and the hills between them. Every visual element comes from that one idea.

- **The mark ("Pont").** A single unbroken line draws the F and runs on into the M. The M's two peaks are the hills above the lake; the arch between them is a gateway. The short cream stroke is the F's crossbar, and the lake-coloured dot under the arch is the person the software is built for. Files: `public/brand/`, component: `components/brand/logo.tsx`.
- **Contour lines.** Procedural, topographic rings like a depth map of the lake (`KivuContours` in `components/illustrations.tsx`). They turn very slowly behind the portrait and frame the contact section.
- **Horizon.** The footer closes on the two hills, a rising sun and drifting lake waves (`HillsHorizon`), under the name set very large.

## Palette

| Token        | Dark            | Light           | Role                          |
| ------------ | --------------- | --------------- | ----------------------------- |
| `background` | volcanic ink    | warm paper      | page                          |
| `accent`     | magma `#FF6A3D` | deep magma      | actions, highlights           |
| `accent-3`   | ember gold      | ochre           | middle of gradients           |
| `accent-2`   | lake `#3FE0D0`  | deep lake       | secondary, data, "the person" |

All colours are OKLCH tokens in `app/globals.css`; components never hard-code them (except the brand files and the OG image, which can't read CSS).

## Typography

- **Bricolage Grotesque** (display, variable width/optical size) for headings, set tight and slightly condensed.
- **Instrument Serif italic** for the accent words of each heading, filled with the magma-to-lake gradient.
- **Geist / Geist Mono** for text and labels.

## Motion

- First visit per browser session: the mark draws itself, a counter runs to 100, the curtain lifts (CSS only, no JavaScript needed). Hero entrances wait for it through the `--intro` variable.
- Headings slide up word by word as they enter the viewport.
- Hero: layered parallax (contours, sun, portrait, labels move at different depths), spinning name badge, floating labels.
- Mouse users get a two-part cursor that grows on links and buttons, and magnetic main buttons.
- Film grain over the whole page.
- Everything respects `prefers-reduced-motion`: the intro, the grain, the cursor and the parallax switch off.

## Photo

`public/images/felicien-cutout.webp` is the portrait with the background removed and a light, honest retouch (white balance, highlight recovery on the forehead, soft shadow lift, light sharpening); the face itself is not altered. `felicien-portrait.jpg` and `felicien-avatar.jpg` place the same retouch on a studio backdrop in the brand colours.
