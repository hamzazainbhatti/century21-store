# Feature Ownership: `legacy-dev` and `dev`

`dev` was created from `legacy-dev`, so `legacy-dev` is the source/upstream
branch in their Git ancestry and `dev` is derived/downstream. The feature
categories below describe intended ownership, not Git ancestry or remote
tracking. Keep the branches separate; manually adapt a requested feature to
the other branch when asked, without merging or automatically synchronizing.

## Legacy-only features (`legacy-dev`)

- **Dark/light mode:** Redux theme state and CSS overrides, with the switch
  enabled in the current legacy worktree. See `src/state/theme/themeSlice.js`,
  `src/state/store.js`, `src/index.css`, and
  `src/componenets/Header/componenets/DarkModeSwitch.jsx`.
- **Scroll-responsive header:** Header and control colors invert on scroll,
  and the search tint follows the header colors. See
  `src/componenets/Header/Header.jsx` and
  `src/componenets/Header/componenets/Search.jsx`.
- **Separate login and sign-up controls:** Desktop has distinct buttons;
  smaller screens use the login icon. The current legacy worktree has this
  version in `src/componenets/Header/componenets/SignupLoginUser.jsx`.
- **Announcement bar:** The current legacy worktree renders the animated
  `AnnouncementBar` from `src/componenets/AnnouncementBar.jsx`.

## Dev-only features (`dev`)

- **Utility bar:** Support/contact links, navigation links, login, and locale
  selection. Its component is `src/componenets/UtilityBar.jsx`; `dev` renders
  it from `src/App.jsx`.
- **Combined account button:** The header uses one “Signin / Register” button
  with “Orders & Account” text instead of separate desktop login and sign-up
  buttons. See `src/componenets/Header/componenets/SignupLoginUser.jsx` on
  `dev`.

