# Expressive UI

A small, dependency-free CSS and JavaScript design language featuring springy shape-morphing buttons, button groups, split buttons & menus, segmented controls, toolbars, navigation bars, a magnifying dock, FAB menus, stretchy switches, chips, text fields, sliders, wavy progress indicators, shape-morphing loaders, cards, dialogs, snackbars, dynamic color themes (including monochrome), and light/dark mode.

Inspired by Material 3 Expressive. *Not an official Google library.*

---

## Quick Start

Copy the `src/` folder into your project, load the fonts and stylesheet, and include `expressive.js`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,500,0..1,0&display=block">
  <link rel="stylesheet" href="src/expressive.css">
</head>
<body class="ex-app">
  <button type="button" class="ex-btn">Save</button>
  <button type="button" class="ex-btn ex-tonal" data-ex-toast="Hello!">Say hello</button>

  <script src="src/expressive.js"></script>
</body>
</html>
```

Open `index.html` in a browser to see every component in action.

---

## Project Structure

```text
expressive-ui/
├── index.html          # Full interactive demo page
├── src/
│   ├── expressive.css  # Design tokens, layout helpers, component styles & motion
│   └── expressive.js   # Wires up data-ex-* attributes, springs, ripples & animations
├── LICENSE             # MIT License
└── README.md
```

---

## How to Use Each Feature

### 1. Theming & Light/Dark Mode

Expressive UI uses CSS `oklch()` colors and `light-dark()`. You can switch between any hue (`0`–`360`), monochrome mode, and light/dark mode at runtime with a circular View Transition reveal.

#### Color Swatches & Theme Toggle

```html
<div class="ex-row">
  <button type="button" class="ex-swatch" style="--c:295" data-ex-color="295" aria-pressed="true" aria-label="Violet"></button>
  <button type="button" class="ex-swatch" style="--c:250" data-ex-color="250" aria-pressed="false" aria-label="Blue"></button>
  <button type="button" class="ex-swatch" style="--c:155" data-ex-color="155" aria-pressed="false" aria-label="Green"></button>
  <button type="button" class="ex-swatch" style="--c:40"  data-ex-color="40"  aria-pressed="false" aria-label="Orange"></button>
  <button type="button" class="ex-swatch" style="--c:355" data-ex-color="355" aria-pressed="false" aria-label="Pink"></button>
  <button type="button" class="ex-swatch" data-ex-color="mono" aria-pressed="false" aria-label="Monochrome"></button>

  <button type="button" class="ex-btn ex-tonal ex-iconbtn" data-ex-theme aria-label="Toggle light or dark">
    <i class="ex-icon" aria-hidden="true">contrast</i>
  </button>
</div>
```

#### Permanent Theme Defaults

- **Custom hue:** `:root { --ex-h: 155; }`
- **Monochrome:** `<html data-mono>`
- **Force light or dark:** `<html data-theme="light">` or `<html data-theme="dark">`

---

### 2. Buttons

Buttons automatically include press feedback, ripple effects, jelly bounce on release, and smooth border-radius morphing.

#### Variants

```html
<button type="button" class="ex-btn">Filled</button>
<button type="button" class="ex-btn ex-tonal">Tonal</button>
<button type="button" class="ex-btn ex-tertiary">Tertiary</button>
<button type="button" class="ex-btn ex-elevated">Elevated</button>
<button type="button" class="ex-btn ex-outlined">Outlined</button>
<button type="button" class="ex-btn ex-text">Text</button>
<button type="button" class="ex-btn ex-square"><i class="ex-icon" aria-hidden="true">edit</i>Square</button>
```

#### Sizes

```html
<button type="button" class="ex-btn ex-xs ex-tonal">Extra small</button>
<button type="button" class="ex-btn">Small (default)</button>
<button type="button" class="ex-btn ex-md"><i class="ex-icon" aria-hidden="true">send</i>Medium</button>
<button type="button" class="ex-btn ex-lg ex-tertiary">Large</button>
<button type="button" class="ex-btn ex-xl">XL</button>
```

#### Icon & Toggle Buttons

Add `data-ex-toggle` and `aria-pressed="false"` to make any button toggleable. Icons automatically fill (`FILL: 1`) and bounce when pressed.

```html
<button type="button" class="ex-btn ex-iconbtn ex-narrow ex-tonal" aria-label="Back">
  <i class="ex-icon" aria-hidden="true">arrow_back</i>
</button>
<button type="button" class="ex-btn ex-iconbtn" aria-label="Add">
  <i class="ex-icon" aria-hidden="true">add</i>
</button>
<button type="button" class="ex-btn ex-iconbtn ex-wide ex-tertiary" aria-label="Play">
  <i class="ex-icon" aria-hidden="true">play_arrow</i>
</button>
<button type="button" class="ex-btn ex-tonal" data-ex-toggle aria-pressed="false">
  <i class="ex-icon" aria-hidden="true">favorite</i>Toggle
</button>
```

---

### 3. Button Groups

In an `.ex-group`, the pressed button stretches horizontally with a spring animation.

```html
<div class="ex-group">
  <button type="button" class="ex-btn ex-tonal" aria-label="Previous">
    <i class="ex-icon" aria-hidden="true">skip_previous</i>
  </button>
  <button type="button" class="ex-btn">
    <i class="ex-icon" aria-hidden="true">play_arrow</i>Play
  </button>
  <button type="button" class="ex-btn ex-tonal" aria-label="Next">
    <i class="ex-icon" aria-hidden="true">skip_next</i>
  </button>
</div>
```

---

### 4. Segmented Control

Add `data-ex-select` to get a sliding selection pill that tracks the active button (`aria-pressed="true"`).

```html
<div class="ex-segmented" data-ex-select>
  <button type="button" class="ex-btn" aria-pressed="true">Day</button>
  <button type="button" class="ex-btn" aria-pressed="false">Week</button>
  <button type="button" class="ex-btn" aria-pressed="false">Month</button>
</div>
```

---

### 5. Split Button & Menu

Connect a trigger button to an `.ex-menu` panel using `data-ex-menu="id"`. Pressing `Escape` or clicking outside automatically closes any open menu.

```html
<div class="ex-split">
  <button type="button" class="ex-btn" data-ex-toast="Saved">
    <i class="ex-icon" aria-hidden="true">save</i>Save
  </button>
  <button type="button" class="ex-btn" data-ex-menu="save-menu" aria-expanded="false" aria-label="More save options">
    <i class="ex-icon" aria-hidden="true">keyboard_arrow_down</i>
  </button>
  <div class="ex-menu" id="save-menu">
    <button type="button" data-ex-toast="Saved a copy">Save a copy</button>
    <button type="button" data-ex-toast="Exported">Export</button>
  </div>
</div>
```

---

### 6. Slider, Wavy Progress & Shape-Morphing Loader

- **Slider:** Use `.ex-slider` on an `<input type="range">`. Optionally link an output element with `data-ex-output="id"`.
- **Wavy Progress:** Add `data-ex-wave="slider-id"` to an `<svg class="ex-wave">` with two `<path>` children (track and animated wave).
- **Shape-Morphing Loader:** Add `<svg class="ex-loader" viewBox="-50 -50 100 100">` with one `<path>` child.

```html
<output id="level">60%</output>
<input type="range" class="ex-slider" id="range" value="60" data-ex-output="level" aria-label="Level">

<svg class="ex-wave" data-ex-wave="range" aria-hidden="true">
  <path stroke="var(--ex-secondary)"/>
  <path stroke="var(--ex-primary)"/>
</svg>

<svg class="ex-loader" viewBox="-50 -50 100 100" role="img" aria-label="Loading">
  <path/>
</svg>
```

---

### 7. Switches & List

`.ex-switch` provides a stretchy thumb whose cross icon morphs into a checkmark. Pair it with `.ex-list` and `.ex-item` for grouped settings rows.

```html
<div class="ex-list">
  <label class="ex-item">
    <i class="ex-icon" aria-hidden="true">wifi</i>
    <span class="ex-grow">Wi-Fi</span>
    <span class="ex-switch">
      <input type="checkbox" role="switch" checked>
      <span></span>
    </span>
  </label>
  <label class="ex-item">
    <i class="ex-icon" aria-hidden="true">bluetooth</i>
    <span class="ex-grow">Bluetooth</span>
    <span class="ex-switch">
      <input type="checkbox" role="switch">
      <span></span>
    </span>
  </label>
</div>
```

---

### 8. Chips

Filter chips use `.ex-btn.ex-outlined.ex-chip` with `data-ex-toggle`. When selected, the corner radius morphs and a checkmark animates in.

```html
<div class="ex-row">
  <button type="button" class="ex-btn ex-outlined ex-chip" data-ex-toggle aria-pressed="true">Music</button>
  <button type="button" class="ex-btn ex-outlined ex-chip" data-ex-toggle aria-pressed="false">Travel</button>
  <button type="button" class="ex-btn ex-outlined ex-chip" data-ex-toggle aria-pressed="false">Cooking</button>
</div>
```

---

### 9. Text Field

A filled text field with a floating label and an animated bottom indicator. Keep `placeholder=" "` (a single space) so CSS `:placeholder-shown` detects when the field has text.

```html
<div class="ex-field">
  <input id="name" placeholder=" ">
  <label for="name">Name</label>
</div>
```

---

### 10. Dialog & Snackbar

- **Dialog:** Add `data-ex-dialog="id"` to open any native `<dialog class="ex-dialog">`.
- **Snackbar:** Add `data-ex-toast="message"` to show a toast notification for 2.5 seconds.

```html
<button type="button" class="ex-btn" data-ex-dialog="confirm">Open dialog</button>
<button type="button" class="ex-btn ex-tonal" data-ex-toast="This is a snackbar">Show snackbar</button>

<dialog class="ex-dialog" id="confirm">
  <h2>Delete this draft?</h2>
  <p>This is only a demo.</p>
  <form method="dialog" class="ex-row" style="justify-content:center">
    <button class="ex-btn ex-text">Cancel</button>
    <button class="ex-btn">Delete</button>
  </form>
</dialog>
```

---

### 11. Cards

Interactive cards lift and morph their border radius on hover/press. Combine `.ex-card` with `.ex-tonal` or `.ex-tertiary`.

```html
<div class="ex-cards">
  <button type="button" class="ex-card ex-tonal" data-ex-toast="Morning walk opened">
    <i class="ex-icon" aria-hidden="true">hiking</i>
    <span><b>Morning walk</b><br>3.2 km, 41 minutes</span>
  </button>
  <button type="button" class="ex-card ex-tertiary" data-ex-toast="Focus mix opened">
    <i class="ex-icon" aria-hidden="true">headphones</i>
    <span><b>Focus mix</b><br>24 tracks</span>
  </button>
</div>
```

---

### 12. Toolbar & Navigation Bar

Both components use `data-ex-select` for the sliding selection pill. In `.ex-navbar`, add `.ex-pill-target` to the icon so the pill centers behind the icon rather than the whole button.

```html
<div class="ex-toolbar" data-ex-select>
  <button type="button" class="ex-btn" aria-pressed="true" aria-label="Bold">
    <i class="ex-icon" aria-hidden="true">format_bold</i>
  </button>
  <button type="button" class="ex-btn" aria-pressed="false" aria-label="Italic">
    <i class="ex-icon" aria-hidden="true">format_italic</i>
  </button>
  <button type="button" class="ex-btn" aria-pressed="false" aria-label="Underline">
    <i class="ex-icon" aria-hidden="true">format_underlined</i>
  </button>
</div>

<nav class="ex-navbar" data-ex-select>
  <button type="button" aria-pressed="true">
    <i class="ex-icon ex-pill-target" aria-hidden="true">home</i>Home
  </button>
  <button type="button" aria-pressed="false">
    <i class="ex-icon ex-pill-target" aria-hidden="true">search</i>Search
  </button>
  <button type="button" aria-pressed="false">
    <i class="ex-icon ex-pill-target" aria-hidden="true">person</i>Profile
  </button>
</nav>
```

---

### 13. Floating Action Button (FAB) Menu

A fixed action button that rotates its icon and staggers open a stack of `.ex-fab-actions`.

```html
<div class="ex-fab">
  <div class="ex-fab-actions" id="create">
    <button type="button" class="ex-btn" data-ex-toast="New message">
      <i class="ex-icon" aria-hidden="true">chat</i>Message
    </button>
    <button type="button" class="ex-btn" data-ex-toast="New photo">
      <i class="ex-icon" aria-hidden="true">photo_camera</i>Photo
    </button>
  </div>
  <button type="button" class="ex-btn ex-fab-main" data-ex-menu="create" aria-expanded="false" aria-label="Create">
    <i class="ex-icon" aria-hidden="true">add</i>
  </button>
</div>
```

---

### 14. Magnifying Dock

A fixed bottom dock that smoothly magnifies icons as the pointer moves across them and hops when selected.

```html
<div class="ex-dock" data-ex-select role="toolbar" aria-label="Dock">
  <button type="button" class="ex-dock-item" aria-pressed="true" aria-label="Home">
    <i class="ex-icon" aria-hidden="true">home</i>
  </button>
  <button type="button" class="ex-dock-item" aria-pressed="false" aria-label="Mail">
    <i class="ex-icon" aria-hidden="true">mail</i>
  </button>
  <button type="button" class="ex-dock-item" aria-pressed="false" aria-label="Settings">
    <i class="ex-icon" aria-hidden="true">settings</i>
  </button>
</div>
```

---

## Data Attributes Reference

| Attribute | Purpose |
|---|---|
| `data-ex-select` | Single-choice group with a sliding selection pill (segmented control, toolbar, navbar, dock) |
| `data-ex-toggle` | Turns a button or chip into an on/off toggle (include `aria-pressed="false"`) |
| `data-ex-toast="text"` | Displays a snackbar message |
| `data-ex-menu="id"` | Toggles an `.ex-menu` or `.ex-fab-actions` panel by ID |
| `data-ex-dialog="id"` | Opens a `<dialog>` element by ID |
| `data-ex-color="250"` / `"mono"` | Switches the accent hue (0–360) or enables monochrome mode |
| `data-ex-theme` | Toggles between light and dark mode |
| `data-ex-output="id"` | Syncs an `.ex-slider` value (`value%`) to an output element |
| `data-ex-wave="id"` | Links an `.ex-wave` SVG progress indicator to an `.ex-slider` by ID |

---

## JavaScript API

`expressive.js` exposes `window.Expressive`:

```js
Expressive.toast('Saved');        // Show a snackbar message
Expressive.setColor(250);         // Set hue (0-360)
Expressive.setColor('mono');      // Switch to monochrome
Expressive.toggleTheme();         // Toggle light / dark mode
Expressive.init(container);       // Re-initialize dynamically added components (defaults to document)
```

---

## Accessibility & Browser Support

- **Reduced motion:** Automatically respects `prefers-reduced-motion: reduce`.
- **Keyboard & focus:** Visible focus rings on `:focus-visible`, `Escape` closes open menus, and native `<dialog>` support.
- **Browser support:** Recent Chrome, Edge, Safari, and Firefox (uses CSS `light-dark()`, `oklch()`, and `linear()` easing). The circular reveal animation on theme/color changes runs where View Transitions (`document.startViewTransition`) are supported.

## License

MIT
