# Accessibility baseline

The pull request accessibility check uses axe against the main pages. A later design refresh will handle visual issues. This file records what was deferred so the first pipeline can land with a green baseline.

## Fixed in the pipeline pull request

These were trivial markup fixes. They do not change colors, layout, or copy.

- The store notify field now has an accessible name.
- The calendar year menu now has a label.
- Calendar previous and next buttons now have accessible names.
- The unused hidden calendar export button is hidden from assistive technology.
- The calendar app and calendar FAQ pages now use header, main, and footer landmarks.
- Menu buttons now declare `type="button"`.

## Deferred

These remain on the current pages and are ignored by the automated check until the design refresh:

- Color contrast on dark gold and stone text, including footer copy, labels, and muted calendar text. Fixing this needs color changes, which are out of scope for the pipeline work.
- Broader visual accessibility work such as skip-link styling, focus rings, and heading structure on decorative sections.

The check still fails on new issues such as missing names, missing labels, missing language, and missing landmarks.

## Other deferred items

- `calendar.html` has a content section without a heading. The official HTML checker reports this as a warning, not an error.
- The calendar FAQ "About & FAQ" link currently points at the site About page. That is existing navigation, not a broken file link.
- The contact form and store notify form still show a local success message only. Wiring a real form handler is separate work.
