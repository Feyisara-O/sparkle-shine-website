# Image Prompts — Sparkle & Shine Cleaning Co.

Every `<img>` element in `index.html` already points at its intended file path in `/assets/` (e.g. `src="assets/img-hero-01.jpg"`) and carries an `alt` attribute beginning with a unique Prompt ID (e.g. `IMG-HERO-01`). Generate each image with your preferred AI tool (Midjourney, DALL·E 3, Adobe Firefly, Flux, etc.) using the prompts below, export at the specified aspect ratio, and save the file into `/assets/` using the exact filename already referenced in `src=""` — no HTML edits required once the file is in place.

Until a real file exists at a given path, the image gracefully falls back to a neutral CSS placeholder pattern (no broken-image icon, no layout shift) via the site's built-in fallback handling.

**Brand style guardrails applied to every prompt below:** natural daylight or warm interior lighting, no visible brand logos on cleaning products (use generic/unbranded bottles), diverse cleaning staff in clean teal-and-white uniforms, candid documentary feel rather than posed stock-photo feel, color grade leaning toward the site's emerald/sky-blue/white palette where props allow (towels, bottle caps, uniform trim).

---

## IMG-HERO-01

- **Filename:** `assets/img-hero-01.jpg`
- **Location in site:** Hero section, right-side card
- **Aspect Ratio:** 16:11
- **Subject:** A professional cleaner in a crisp teal-and-white uniform wiping down a white marble kitchen countertop in a bright, modern home. She holds an unbranded eco-friendly spray bottle.
- **Lighting:** Soft natural window light from the left, warm and inviting mood.
- **Composition:** Eye-level shot, shallow depth of field, subject slightly off-center following the rule of thirds.
- **Style:** Photorealistic editorial photography, shot on a 50mm-equivalent lens.

---

## IMG-KITCHEN-BEFORE-01

- **Filename:** `assets/img-kitchen-before-01.jpg`
- **Location in site:** Before/After gallery, "Kitchens" filter, before layer
- **Aspect Ratio:** 16:9
- **Subject:** A realistically messy but not disgusting residential kitchen counter — scattered mail, a few dirty dishes, light dust on the stovetop.
- **Lighting:** Slightly dim overhead lighting, neutral color temperature.
- **Composition:** Wide angle, no people, camera framing must exactly match IMG-KITCHEN-AFTER-01 for a seamless comparison slider.
- **Style:** Documentary photography, neutral color grade.

## IMG-KITCHEN-AFTER-01

- **Filename:** `assets/img-kitchen-after-01.jpg`
- **Location in site:** Before/After gallery, "Kitchens" filter, after layer
- **Aspect Ratio:** 16:9
- **Subject:** The same kitchen counter now spotless — polished stovetop, empty clear counters, a folded microfiber cloth neatly placed to one side.
- **Lighting:** Bright natural daylight streaming in.
- **Composition:** Identical camera angle and framing to IMG-KITCHEN-BEFORE-01.
- **Style:** Photorealistic, bright and inviting color grade.

---

## IMG-BATHROOM-BEFORE-01

- **Filename:** `assets/img-bathroom-before-01.jpg`
- **Location in site:** Before/After gallery, "Bathrooms" filter, before layer
- **Aspect Ratio:** 16:9
- **Subject:** A realistic residential bathroom with visible water spots on the mirror and light soap scum on glass shower doors, slightly cluttered counter with toiletries.
- **Lighting:** Neutral, slightly flat overhead lighting.
- **Composition:** Wide angle, no people, framing must match IMG-BATHROOM-AFTER-01.
- **Style:** Documentary-style realistic photography.

## IMG-BATHROOM-AFTER-01

- **Filename:** `assets/img-bathroom-after-01.jpg`
- **Location in site:** Before/After gallery, "Bathrooms" filter, after layer
- **Aspect Ratio:** 16:9
- **Subject:** The same bathroom now streak-free — crystal clear mirror, gleaming tile and glass, neatly rolled fresh white towels on the counter.
- **Lighting:** Bright, clean, evenly lit.
- **Composition:** Identical camera framing to IMG-BATHROOM-BEFORE-01.
- **Style:** Photorealistic, crisp and fresh color grade.

---

## IMG-LIVING-BEFORE-01

- **Filename:** `assets/img-living-before-01.jpg`
- **Location in site:** Before/After gallery, "Living Rooms" filter, before layer
- **Aspect Ratio:** 16:9
- **Subject:** A lived-in residential living room with light dust visible on a shelf, a slightly cluttered coffee table with magazines, throw pillows askew on the sofa.
- **Lighting:** Soft ambient daylight.
- **Composition:** Wide angle, no people, framing must match IMG-LIVING-AFTER-01.
- **Style:** Realistic documentary photography.

## IMG-LIVING-AFTER-01

- **Filename:** `assets/img-living-after-01.jpg`
- **Location in site:** Before/After gallery, "Living Rooms" filter, after layer
- **Aspect Ratio:** 16:9
- **Subject:** The same living room now tidy and fresh — visible vacuum lines on the rug, fluffed and aligned throw pillows, clear coffee table.
- **Lighting:** Bright, airy natural light.
- **Composition:** Identical camera framing to IMG-LIVING-BEFORE-01.
- **Style:** Photorealistic, warm and welcoming color grade.

---

## IMG-OFFICE-BEFORE-01

- **Filename:** `assets/img-office-before-01.jpg`
- **Location in site:** Before/After gallery, "Offices" filter, before layer
- **Aspect Ratio:** 16:9
- **Subject:** A realistic modern open-plan office space after a busy week — light dust on desk surfaces, a slightly overfull trash bin, faint smudges on glass partition walls.
- **Lighting:** Fluorescent overhead office lighting.
- **Composition:** Wide angle, no people, framing must match IMG-OFFICE-AFTER-01.
- **Style:** Documentary-style realistic photography.

## IMG-OFFICE-AFTER-01

- **Filename:** `assets/img-office-after-01.jpg`
- **Location in site:** Before/After gallery, "Offices" filter, after layer
- **Aspect Ratio:** 16:9
- **Subject:** The same open-plan office now spotless — clear polished desks, streak-free glass partitions, empty clean trash bins.
- **Lighting:** Crisp, bright, evenly lit.
- **Composition:** Identical camera framing to IMG-OFFICE-BEFORE-01.
- **Style:** Photorealistic, clean corporate color grade.

---

## IMG-TEAM-01 (optional — for future About/Team section)

- **Location in site:** Not yet placed; reserved for a future trust/team section
- **Aspect Ratio:** 1:1
- **Subject:** A diverse, friendly team of four professional cleaners in matching teal-and-white uniforms standing beside a clean unmarked service van.
- **Lighting:** Golden-hour outdoor lighting.
- **Composition:** Candid genuine smiles, not overly posed, medium group shot.
- **Style:** Editorial documentary photography.

## IMG-OG-SOCIAL-01 (optional — social share preview)

- **Location in site:** `og:image` meta tag for social link previews
- **Aspect Ratio:** 1200×630 (1.91:1)
- **Subject:** Wide-format hero-style image showing a cleaner mid-task in a bright modern kitchen, with subtle emerald/sky-blue color accents in props (cloth, bottle cap).
- **Lighting:** Bright, editorial, high-key lighting.
- **Composition:** Clean negative space reserved on one side for a logo overlay.
- **Style:** Photorealistic editorial style.

---

## Production Notes

- Export "before/after" pairs at **identical camera framing** — mismatched angles break the comparison slider illusion.
- Export as optimized WebP (with JPEG fallback) at the aspect ratios above to preserve Core Web Vitals performance.
- The site's CSS already reserves the correct aspect ratio and sizing for every image slot via `.responsive-img` and its context classes (`.img-hero`, `.img-ba`, etc.), so dropping a real file into `src=""` will not shift layout.
