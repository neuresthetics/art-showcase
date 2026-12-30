# grokAlign style study

[← All sets](README.md)

> **Numbering changed:** The web gallery was reorganized by theme, expanded on 2026-12-29, and renumbered 001–181. This document retains the original IDs (such as 027 and GA04); see the [index map](index-map.md) for current numbers. Original 052 was removed as a duplicate of original GA21, which was kept.

Private study of GA01–GA83, based on viewing every image. These were generated with Grok, according to Jason probably around version 4 (uncertain). GA numbers follow the catalog. The groupings below are descriptive and overlap; they are not titles.

## Overall character

Jason described this look as "a delicate balance of textures and colors and contrast." The core is serious, dark Art Nouveau comic illustration with cyberpunk subjects. A clear, large silhouette or emblem organizes the picture. Long ornamental lines carry the eye around it, and most of the image stays in dark, muted color. Bright cream light and a few warmer or cooler accents mark where to look. Realistic-looking material and photographic blur appear in selected places rather than covering everything.

## Framing, line, and subject

- **Format.** 82 of 83 images are 784×1168 portrait, about 2:3, like a tarot or poster card. GA01 is the near-square exception (1043×1075).
- **Frames and halos.** Rounded rectangular cards, arches, and circular halos recur. GA04 nests a rectangular border, a large oval, and a ring of icon medallions around the lambda. GA30 and GA31 give each character its own framed card and halo. GA36 encloses three vertical strips in an arch; GA70 and GA78 are full illustrated cards.
- **Whiplash curves.** Cables, hair, vines, roots, and armor plates follow the same long S-curves and tapering curls. In GA02 and GA05, gold or bronze leaves wrap around the lambda. In GA40, GA42, and GA55, bundles of cables sweep from one portrait into another. Mechanical forms and plants are drawn with the same vocabulary, so a cable bundle reads as hair or a stem.
- **Straight against curved.** Vertical circuit traces, columns, and the angular lambda stabilize the curves (GA09, GA11, GA71, GA73, GA81). Many lambdas have right-angle terminals, which gives the series a slight Art Deco stiffness.
- **Subjects.** Cyborgs, androids, skulls, hooded and robed figures, exposed skull machinery, and occasional winged or hybrid beings (GA19, GA30, GA34, GA45). Exposed mechanics usually sit at the temple, jaw, neck, or shoulder, beside smooth mask-like faces. Eyes are often small glowing points (GA66, GA77) or closed and calm (GA20, GA25). The mood is solemn and slightly threatening rather than humorous.

## Composition and cropping

The lambda emblems are mostly heraldic. A large glowing lambda sits near the center, and two figures flank it, often as mirror images (GA01–GA03, GA07, GA16, GA66). Less symmetric variants push one figure closer to the viewer (GA72, GA73) or crop figures heavily at the edges (GA08, GA71, GA79). The lambda is usually the largest and brightest shape, so the picture reads immediately at thumbnail size.

Most character grids crop at the chest or shoulders and cut bodies off at the bottom of each card. The head fills much of its panel. Full-length figures are less common (GA34, GA35, GA66, GA70), and the tall monuments gain their scale from empty sky and foreground (GA59–GA65).

### How the grids pair figures

Of the 38 images in img/Atypes (GA20–GA57), most are 2×2 grids of four character cards. GA28 and GA29 use four vertical strips, and GA36 uses three strips with four cropped faces. GA32 and GA35 are single scenes.

- **Inward-facing pairs.** The most common arrangement has neighboring profiles looking toward each other across the central gap (GA37, GA38, GA40–GA42, GA48, GA49). This makes four separate portraits read as one symmetrical design.
- **Repeated direction or outward gaze.** All four face right in GA51, GA52, and GA55, giving a processional rhythm. GA45 is mostly outward-facing, and GA53 turns its figures away from a central red mechanical eye.
- **Contrast.** Pairs oppose warm and cool (GA42, GA50), bare skull and smooth face (GA25–GA27, GA42, GA52), or serene and threatening characters. GA31 gives each card a different color world: blue, red, green, and gold.
- **Links across panels.** Hands touch or reach across dividers (GA27, GA47, GA48, GA54). Cables and hair cross between cards (GA40, GA51, GA57). Central crosses, circles, or eyes tie the four corners together (GA38, GA39, GA41, GA49, GA53).

## Sub-styles

### 1. Ornamental lambda emblems
GA01–GA13, GA15–GA19, GA70–GA72, GA78, GA81. Dark backgrounds, two guardian figures or an ornate circular frame, and gold, copper, or teal filigree. GA02 is the clean navy-and-gold version; GA04 and GA10 rely more on teal and gold; GA18 is muted gray-purple and red.

### 2. Flat graphic character cards
GA24–GA31, GA34, GA36–GA43, GA45–GA57. Inked comic-book portraits with clear outlines, broad shadow shapes, and colored halos. GA42, GA45, GA51, and GA55 are especially close to Jason's stated preference for graphic comic art and classic Art Nouveau. Some cards are softer and more modeled: GA44 has smoother transitions, and GA22, GA23, and GA33 sit between inking and painting.

### 3. Dark monumental architecture
GA59–GA65, the earliest images in the repository (added 2025-11-26). Painterly, cinematic towers, cathedrals, and floating monoliths with very little color and large areas of empty sky. Straight, imposing verticals replace most of the Art Nouveau curves. A single small light, such as the red slit in GA59 or the orange window and red door in GA64, supplies the focal point. GA63 is entirely grayscale.

### 4. Fiery red and orange
GA76, GA77, GA79, GA80, GA82. Closer, denser, more aggressive scenes. The lambda is embedded in or laid over machinery, with flames or molten light rising from below. GA77 and GA82 are nearly limited to brown, orange, and cream; GA79 and GA80 add small cyan or blue accents.

### 5. Photographic depth and rendered halls
GA14, GA35, GA67, GA74, GA75. Strong selective focus, as if the viewer were looking through a camera into a virtual space. GA14, GA74, and GA75 are more three-dimensional than the rest, with purple, cyan, magenta, or orange lighting. GA74 and GA75 repeat flowers and arches into a deep central corridor.

### 6. Glitch, transparency, and haze
GA13, GA58, GA66–GA69. GA13 uses low-contrast blue-gray haze and a translucent line-drawn figure. GA58 combines a flat gray field with dark silhouettes. GA68 and GA69 put glossy or translucent figures behind a flat glowing lambda and interrupt them with colorful horizontal glitch bars. GA66 keeps thin orange linework and soft bokeh around blue-rimmed robots.

### 7. Colossal figures and the history-only gold image
GA32 and GA35 show several towering cyborgs in one city scene, with atmospheric fog or a blurred neon background. GA83, restored from git history, is distinct: five flowing figures circle a luminous golden cube along diagonal gold ribbons, against an almost black background. It shares the set's gold linework and curling hair but has no lambda.

## Color and contrast

### Measured values

Hex values are approximate and were measured with Python/Pillow. The dominant-color values below are averages of six-color quantizations. The accent values are medians of pixels selected by hue and brightness, which capture small bright accents that whole-image averages dilute. Percentages refer to the share of pixels in that selection.

| Family | Examples | Measured colors |
|---|---|---|
| Navy, teal, and gold/copper | GA02, GA04, GA10, GA22, GA81 | GA04: navy #1C1C2B, teal #4B857C, gold #C2A16A. GA02 dominant: #30303B and #0B0B13 grounds, copper #8A5D3C, cream #F8F2C6. GA22 accents: teal #478283, copper #925E3D, coral #91433D. |
| Navy and orange | GA42, GA45, GA71 | GA42: orange #F8B568 (3.1%), blue #455E82 (4.7%). GA71 accents: cyan-blue #3276A7, orange #F3A670. |
| Crimson and black | GA23, GA50, GA76, GA82 | GA23: dark #111014 and #2C272E, red accent #923131. GA50: teal #4F7B81, red #AC4C4A. GA76: red #AB302A (17.0%), dark dominant #24141E. |
| Gold, brown, and cream | GA38, GA40, GA41, GA57, GA83 | GA38: brown #22191E and #3C3635, gold accent #C0904E. GA40 dominant: #674F3C, #C3A375, cream #F7F0C6. GA83: #0A0909 ground, gold accent #CF9048. |
| Violet, magenta, and blue | GA21, GA31, GA49, GA73–GA75 | GA21 accents: magenta #923267, cyan #83E6E8 (3.3%). GA49: violet #3D324E, coral #B36668. GA74: violet #592B7E, pink #96395B. |
| Muted teal, blue, and peach | GA55, GA56 | GA55: teal #587A82, peach #D28D69. GA56: blue #384554, coral #B66351. |
| Near-monochrome monuments | GA59, GA62, GA63 | GA59 dominant: #0D0F14, #1D222A, #484E57; tiny red accent #F0837C (0.1%). GA62: #090F19 and #21374D. GA63: grays from #090909 to #A2A2A2. |

### Why the contrast feels rich without being harsh

Using a simple weighted average of the encoded RGB channels (0–255), about 71% of the pixels across the set are darker than 80, about 24% fall between 80 and 199, and only about 6% are 200 or brighter, averaging each image equally. The median image has a median tone of about 53. So the strongest light is confined to small areas.

The darkest areas are usually tinted navy, brown, plum, or blue-black rather than a uniform neutral black. The brightest areas are usually warm cream or pale yellow (#F8F2C6 in GA02, #FCF9DC in GA72) with a soft colored halo, rather than bare white. Shadows contain several neighboring dark tones, which preserves shape without adding many bright spots. GA13, GA55, and GA56 go further and mute almost the whole palette. The fiery group (GA76–GA82) and the purple corridors (GA74–GA75) are the most intense, but each stays within one dominant hue family.

### Placement of accents

- The central lambda or its halo is the main light in the emblem images.
- Eyes repeat that light at a much smaller scale, often in the complementary color: red eyes on blue robots (GA66), cyan and red eyes in GA42.
- Thin rim lines trace shoulders, cables, and frame edges, separating dark figures from dark backgrounds (GA71, GA72, GA81).
- Small dots, bokeh circles, circuit points, and flowers spread the accent color outward at lower intensity (GA04, GA06, GA55, GA66).
- In the monuments, the accent is a narrow vertical light or a single opening (GA59, GA60, GA64).

## Depth and focus

Most of the emblem and card images are relatively flat. Depth comes from overlapping shapes, layered frames, and changes between pale foreground figures and darker backgrounds. GA03 and GA13 layer dimmer ghost figures behind the main ones.

A smaller group uses literal photographic depth of field:
- GA74 and GA75 keep the lambda sharp while the foreground flowers and floor, and parts of the rear corridor, dissolve into blur. The blurred edges act like a natural frame.
- GA14 places a sharp ornate machine in a hall whose columns and ceiling recede into softer blue and violet.
- GA67 puts a large, very dark, out-of-focus silhouette in the left foreground, with a smaller sharp robot farther back on the right.
- GA35 sets robed figures against a blurred neon city. GA06, GA66, and GA68 use scattered bokeh circles.
- GA72 and GA73 use scale, with one android larger and closer than the other, without much blur.
- The monuments use atmospheric perspective: clouds, haze, and fading distant structures (GA60–GA63).

The mix is useful: a flat, sharply drawn symbol can sit in front of a softer, deeper space (GA68, GA74). That keeps the graphic design readable while suggesting a virtual camera.

## Detail, line, and texture

The typical card has more intricate ornament than a simple cartoon, but the detail is organized into repeated curves and remains subordinate to large shapes. Faces are often smooth and simplified. Detail gathers in temples, ear discs, necks, cable bundles, halos, and borders (GA04, GA42, GA55). Backgrounds inside the cards are frequently plain dark fields, and robes or armor often become large connected shadow masses (GA45, GA55).

- **Line.** Dark ink contours define most figures. Outer contours are somewhat heavier, while interior panel lines, hair strands, and filigree are thinner. Gold or orange lines can replace black ones as highlights (GA04, GA45, GA71). GA68, GA74, and GA75 have softer painted or rendered edges. The monuments mostly use painted edges and tonal changes.
- **Shading.** Two or three broad tone steps describe most of the graphic cards, with occasional smooth gradients around glows. GA44 and GA72–GA73 are more fully modeled. Metal is suggested by a few crisp highlights and dark reflections rather than realistic reflections everywhere; GA68 is the glossier exception.
- **Texture.** Texture is sparse: small speckles around GA04's background and GA55, cracks in porcelain or bone (GA55, GA57), engraving-like parallel lines in GA04's medallions, and digital glitch blocks in GA58, GA68, and GA69. I don't see a consistent halftone pattern across the set. Most surfaces are clean shapes.
- **Where it drifts from the preferred look.** GA14, GA68, GA74, and GA75 are closer to polished 3D rendering. GA76 and GA79 are crowded, with detail and bright light across more of the frame. These are still part of the set, but GA04, GA42, GA45, and GA55 are clearer references for graphic Art Nouveau comic art.

## Style recipe

Make a portrait-format Art Nouveau cyberpunk illustration in the manner of serious, detailed comic art. Start with a strong, simple composition: one large central emblem flanked by two figures, or four framed profile cards whose curves connect into a single design. Use long whiplash curves that turn hair, cables, roots, and vines into one continuous ornament, with circular halos or arched card frames. Leave generous dark areas so the main shapes and spacing read at a glance.

Use confident ink outlines, finer interior filigree, and mostly flat color with two or three shaded tones. Build on deep navy, brown, or plum, and limit each image to one dominant cool or warm family plus one contrasting accent. Keep the brightest light warm cream and concentrate it in the main emblem, then repeat smaller accents in eyes, rim lines, and a few scattered dots. Let realistic metal, a little grain, or soft photographic blur appear only in selected places to add depth.

**Do**
- Plan the silhouette, symmetry, and empty space before adding ornament.
- Use elegant curves that connect separate parts of the composition.
- Keep faces and large background areas comparatively simple; put intricate detail in borders, halos, and mechanical joints.
- Tint shadows and use cream or colored highlights instead of harsh pure white.
- Keep the mood serious, edgy, and composed.

**Don't**
- Render every surface in high definition or cover the whole image with realistic texture.
- Make everything equally bright, sharp, or saturated.
- Spread many competing neon colors across the image.
- Break the main shape with clutter or crop away all the breathing room.
- Default to glossy 3D or photographic rendering. Jason dislikes high-definition over-rendering and favors strong composition and grand spacing.

## Comparison with earlier collection items 001–058

The grokAlign set shares the earlier collection's portrait cards, Art Nouveau arches and gold linework, dark grounds, and fusion of organic curves with technology. Item 001, for example, has the same arched gold frame, flowing blue-and-gold ornament, smooth face, and concentrated glow. GA21 is pixel-identical to item 052, although the files differ, and 053 is a crop of that image's cyan panel.

The earlier items put more emphasis on individual contemplative people, often elders or monks holding a seed, light, or page (001–014), and on minds, exposed brains, and surgical scenes (018–024, 042–050). grokAlign is more impersonal and emblematic: paired machine guardians around a repeating lambda, and sets of cyborg character cards. Item 020's flat teal and orange vector design is close to grokAlign's graphic side, while the earlier synthwave pieces (021–024) and surgical scenes have fewer direct equivalents here. GA59–GA65 relate to the earlier monumental architecture and cosmic structures (028–030, 032), but are darker and far more restrained in color. Jason noted that some later generated images did not look like his initial uploads; comparing new work against both 001 and the flatter grokAlign cards would help keep the intended balance.
