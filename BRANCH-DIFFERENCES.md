# Feature Ownership: `legacy-dev` and `dev`

`dev` was created from `legacy-dev`. They are maintained as separate
directions; changes should be adapted manually rather than automatically
merged or synchronized.

## `legacy-dev`

- **Scrollbar and spacing:** Keeps the styled scrollbar, stable side gutters,
  and the scrollbar that fades after three seconds of inactivity.
- **Announcement bar:** Shows the animated `AnnouncementBar` across screen
  sizes. The `UtilityBar` source remains available in the branch but is not
  rendered.
- **Theme and header:** Keeps dark/light mode and scroll-responsive header
  colors, including the search tint. Desktop has separate Login and Sign Up
  controls; smaller screens use a login icon.
- **Search and navigation:** Search has a non-button icon on the left. The
  responsive navigation preserves legacy underlines and dims an open dropdown
  without adopting `dev`'s open-state background.
- **Product cards and reel:** Product cards support image selection, color
  swatches, pricing and descriptions, with configurable corner rounding. The
  rotating product reel pauses while hovered. The cards display an Add to Cart
  control, but it is not connected to cart behavior yet.
- **Hero:** Uses a photo background, a translucent content panel, and the
  legacy text and CTA direction rather than `dev`'s centered shopping
  illustration.

## `dev`

- **Scrollbar and spacing:** Hides scrollbar visuals while retaining scroll
  behavior, and removes the legacy idle-scrollbar behavior and stable gutters.
  Several page sections and the footer add 8px side margins to replace that
  spacing; the Hero itself does not. Do not copy these margins into legacy
  without checking for doubled insets.
- **Utility bar:** Renders `UtilityBar` at the `lg` breakpoint and above,
  including locale selection and phone-number copy feedback. The
  `AnnouncementBar` component is removed from this branch.
- **Theme and account controls:** Removes the dark/light theme system and uses
  one combined Signin / Register account control instead of legacy's separate
  desktop buttons.
- **Search and navigation:** Search uses a trailing search button. Navigation
  uses open-state backgrounds and different responsive link placement: Best
  Selling moves from MORE to a direct link at `lg`, while other links appear
  directly at wider breakpoints.
- **Hero:** Uses a centered shopping illustration, decorative wordmark,
  gradient treatment, and `dev`'s own CTA styling.

## Navigation route status

The router in both branches defines the home page and product routes, then
falls through to the not-found page for other paths. In `dev`, navigation
links to `/sales`, `/offers`, `/best-selling`, and `/fullstars` do not have
matching routes. In `legacy-dev`, `/offers`, `/best-selling`, and `/fullstars`
also have no matching routes; its Sales link points to `/best-selling`.

## Shared behavior

Both branches retain the product reel and category navigation. Their product
card implementations, header presentation, top bar, scrollbar behavior, and
Hero art direction differ; preserve those branch-specific choices when
adapting a feature.
