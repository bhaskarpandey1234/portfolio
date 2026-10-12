# Assembly intro verification

## Implementation

- A typed GSAP state machine (`prelude → storm → forming → awaiting-click → bursting → complete`) stages the landscape, directional token storm, three orbit layers, persistent CTA, burst, and hero handoff.
- The native dialog starts closed in server HTML. JavaScript opens it on every normal reload, while direct section links and reduced motion bypass it.
- Skip, Escape, Enter, and Space dismiss or activate the intro. No session flag is written; the replay policy is full-page-load only.
- Timeline context, animation frame, watchdog fallback, particle loop, and listeners are cleaned up. Hidden tabs pause playback. Initialization or asset failure restores the page.
- The scene includes an aria-live status and an accessible summary; the central sphere and CTA become keyboard-focusable only in the waiting phase.
- Existing header and hero interactions are retained; their independent entrance animations no longer run beneath the intro.

## Workflow record

This is a replacement of existing UI. The existing-UI route was used: Impeccable critique and manual polish (engine unavailable), design-taste-frontend for composition, and emil-design-eng for motion review. The new-UI creation chain was not used for this replacement. No extra tone operator was layered onto the approved concept.

| Before | After | Why |
| --- | --- | --- |
| Card stack with independent hero entrance | Directional technology constellation and coordinated handoff | The animation communicates the developer's stack before the hero appears |
| Overlay could cover server-rendered content | Closed native dialog until initialized | No JavaScript is needed to access the underlying page |
| Once-per-session playback | Normal reload playback | Returning visitors still see the intended branded arrival |
| Card-specific assembly styles | Orbit paths, luminous glyphs, radial aura, and particles | Give the intro a mystical but token-driven visual language |
| Expanded stage produced horizontal scrolling | Viewport-bounded constellation with horizontal overflow clipped | Expansion cannot introduce a sideways scrollbar |

## State and interaction matrix

| State / input | Expected result | Implementation check |
| --- | --- | --- |
| Normal full-page load | Plays the cinematic sequence and stops at `awaiting-click` | GSAP timeline + `data-phase` |
| `storm` / `forming` | Tokens enter left/right/top/bottom and settle into layers | Typed token registry and entry vectors |
| Click / Enter / Space while waiting | Runs one coordinated burst and reveals hero | Guarded `triggerBurst` + focusable controls |
| Skip or Escape | Closes immediately and restores scroll | Native dialog cancel + skip handler |
| Duplicate burst input | Ignored after first trigger | `burstStartedRef` and phase guard |
| Hidden tab | Pauses timeline and resumes when visible | `visibilitychange` listener |
| Hash navigation / reduced motion | Bypasses intro and reveals portfolio | Early bypass path |
| Asset or setup failure | Skips intro without trapping visitor | Image `onError` and guarded setup |
| Mobile | Smaller travel and particle count; no horizontal overflow | Compact vectors, 72 particles, bounded scene |

## Verification results

- Static source verification completed for the state machine, local landscape/SVG assets, keyboard focus management, reduced-motion path, watchdog fallback, cleanup, and body-scroll restoration.
- `npm run lint` passed.
- `npx tsc --noEmit` passed.
- `npm run build` passed after the final accessibility patch (Next 16.3.6, route `/` statically generated).
- `git diff --check` is clean apart from the repository's normal LF/CRLF conversion warnings.

## Limits of verification

- Reduced-motion bypass and no-JavaScript fallback were source-reviewed; this environment did not expose media emulation or JavaScript disabling.
- Native dialog supplies modal focus isolation. Keyboard paths are source-verified; a full assistive-technology pass was not performed.
- Desktop/tablet/mobile layout and light/dark treatment were source-reviewed; live visual capture is still recommended before release.
- Existing navigation progress behavior was retained, not comprehensively retested in this intro replacement.

## Checks

ESLint, TypeScript (`tsc --noEmit`), production build, and `git diff --check` passed. Git reports only the repository's normal LF/CRLF conversion warnings.
