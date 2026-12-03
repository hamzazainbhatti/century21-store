# Feature Ownership: `legacy-dev` and `dev`

`dev` was created from `legacy-dev`, but the branches are maintained
separately. Do not merge or automatically synchronize them; adapt requested
changes manually while preserving each branch's intended direction.

## Legacy behavior and direction

- **Visible scrollbar system:** Legacy styles scrollbars, reserves stable
  space on both sides, and shows the main scrollbar during activity before
  fading it after three idle seconds. Keep this as legacy behavior.
- **Theme and header behavior:** Legacy retains dark/light theme support and
  the header's scroll-responsive color changes, including the coordinated
  search tint.
- **Account controls:** Legacy uses separate desktop Login and Sign Up
  buttons, with a login icon at smaller sizes.
- **Announcement and utility bars:** Legacy renders the animated
  `AnnouncementBar`. Keep the `UtilityBar` component source in legacy for
  possible future locale needs, but it is not the active bar there.
- **Hero art direction:** Legacy uses its photo-background treatment and
  legacy CTA design. Preserve this direction rather than replacing it with
  `dev`'s centered shopping illustration and redesigned CTA.

## `dev` behavior and direction

- **Scrollbar-free presentation:** `dev` hides scrollbar visuals while
  retaining scrolling and removes the legacy idle-scrollbar behavior and
  reserved scrollbar gutters.
- **Compensating section insets:** `dev` adds 8px horizontal margins to
  several page/section containers; the Hero itself does not receive this
  margin. These insets restore side spacing previously provided by the
  scrollbar gutters. Legacy already reserves that space, so do not copy
  these margins into legacy without checking for doubled insets.
- **Utility bar:** `dev` renders `UtilityBar` as its active top bar and removes
  the `AnnouncementBar` component.
- **Account controls:** `dev` uses a combined “Signin / Register” account
  button instead of legacy's separate desktop Login and Sign Up buttons.
- **Header and Hero styling:** `dev` has its own search, cart, and navigation
  styling, and a distinct Hero treatment. These are not instructions to
  change legacy's art direction or controls.

## Navigation route status

The current `dev` navigation includes links to `/sales`, `/offers`,
`/best-selling`, and `/fullstars`, but `src/router.jsx` does not define
matching routes; those paths currently fall through to the not-found page.
