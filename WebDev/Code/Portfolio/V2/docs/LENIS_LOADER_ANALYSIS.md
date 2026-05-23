# Lenis.dev loading screen – analysis

Reference: [Lenis – Scroll smooth or die trying](https://www.lenis.dev/)

## What it is

The Lenis site uses a **splash/loader** that appears before the main content. It’s built around one main element: the word **“LENIS”** as a large, animated title, with a short line like **“scroll to explore”** below. The rest of the UI is minimal (no progress bar, no extra graphics).

---

## Structure

1. **Full-viewport overlay**  
   Covers the screen (fixed, full width/height), dark background, high z-index so it sits above the page.

2. **Hero text: “LENIS”**  
   - One word, uppercase.  
   - Very large type (often 10–20vw or similar so it scales with viewport).  
   - Centered (or slightly off-center for layout).  
   - Acts as the only real “content” of the loader.

3. **Secondary line**  
   - Short phrase, e.g. **“scroll to explore”**.  
   - Smaller, lighter weight, lower contrast so it doesn’t compete with “LENIS”.  
   - Placed under the main word.

4. **No progress bar**  
   Loader doesn’t show percentage or a filling bar; it’s time- or event-based and then fades out.

---

## Typography

- **“LENIS”**: Heavy weight (700–900), often a condensed or neutral sans (e.g. system or a clean grotesque). Uppercase, tracking tight or normal.  
- **“scroll to explore”**: Lighter (300–500), smaller size, sometimes letter-spaced or all caps.  
- Color: usually single color (white or near-white) on dark (#0a0a0a–#111), sometimes a very subtle gradient or glow on the main word.

---

## Animation (concept)

The “LENIS” text is what makes it feel like a **loading screen** rather than a static title:

1. **Letter-by-letter or word reveal**  
   - Letters (or the whole word) start hidden or off-position (e.g. opacity 0, translateY, or clip-path).  
   - They animate in with a small stagger (e.g. 40–80ms per letter) so “LENIS” appears to build on screen.  
   - Often done with:
     - **CSS**: each letter in a `<span>`, `animation-delay` per child.  
     - **GSAP + SplitText**: split into chars, then `from` animation with stagger.  
     - **Clip-path / mask**: one element with a revealing mask instead of per-letter.

2. **“scroll to explore”**  
   - Fades in after the title (or with a short delay).  
   - Sometimes a light motion (fade + small translateY).

3. **Exit**  
   - When loading is done, the overlay fades out (opacity + sometimes a short scale or blur).  
   - Transition ~0.6–1s so it doesn’t feel abrupt.

So the “LENIS” part is: **big type + staggered reveal (or single reveal) + minimal copy + fade-out**.

---

## Tech stack (typical)

- **Layout**: Centered flex/grid.  
- **Text**: One `<h1>` (or div) for “LENIS” with letters in `<span>`s for stagger, or one element with a mask.  
- **Motion**: CSS keyframes + `animation-delay`, or GSAP timeline.  
- **Timing**: `setTimeout` or a fixed duration (e.g. 2–3s) then hide loader and optionally enable scroll.

---

## Summary

| Aspect        | Lenis loader style                                      |
|--------------|----------------------------------------------------------|
| Content      | One word (“LENIS”) + “scroll to explore”                 |
| Typography   | Large, heavy main word; small, light subline             |
| Animation    | Staggered letter (or word) reveal; subline fades in      |
| Exit         | Overlay fades out over ~0.6–1s                           |
| Extra UI     | No progress bar, no spinners                             |

This keeps the loader minimal and brand-focused: the name is the only statement, and the motion makes it feel like a short intro rather than a “waiting” screen.
