# Itshoo Tab

**Itshoo Tab** is a custom new tab extension.

<p align="center">
  <img src="./docs/assets/banner.svg" alt="Itshoo Tab banner" width="100%" />
</p>

---

## Project Overview

Itshoo Tab is a minimalist, developer-focused browser new tab extension designed to replace the standard new tab page with a clean, high-performance command center. It combines essential daily utilities—such as an interactive live clock, search router, and a single-focus task tracker-with a sophisticated dark-mode aesthetic featuring a neural particle canvas, custom SVG background, and a GitHub contribution graph.

The project is built entirely with vanilla web standards and structured for simplicity and speed.

**Itshoo Tab covers:**

- Seamless analog and digital clock integration with real-time updates.
- Dynamic time-based greeting tailored to the user.
- LocalStorage-backed daily focus/ticket tracker that automatically resets each day.
- Global keyboard navigation and command shortcuts (Zen mode, search focus, JSON formatter).
- Instant search routing with custom shortcut bangs for documentation, repositories, and platforms.

---

## Features

- Live analog clock with smooth second-dot tracking and forward-layered digital display.
- Interactive neural network canvas background with mouse proximity tracking and gold synapses.
- Mathematical perfectly smooth wavy background generator.
- Quick-launch search bar supporting standard queries and shortcut bangs (`!gh`, `!yt`, `!li`).
- Persistent daily focus input field with automatic midnight clearing.
- Infrastructure status indicator cluster for system monitoring.
- Built-in raw JSON formatter modal for inspecting and debugging payloads.
- Zen mode toggle to strip away animations and focus purely on active tasks.

---

## Customize the Contribution Graph

By default, the GitHub contribution graph displays **ITSHOO** as a pixel-art pattern.

Want to display your own name or a custom word instead? You can easily personalize it!

1. Open the JavaScript file containing the `generateGithubGraph()` function.
2. Locate the `wordPattern` array.
3. Replace the existing patterns with your own pixel-art letters.
4. Each column is represented by an array of **7 binary values**:
   - `1` = Filled square.
   - `0` = Empty square.
5. Add a comment before each letter's pattern to keep your code organized.
6. Save your changes and reload the extension.

**A few things to keep in mind:**
- Keep each letter 7 pixels high.
- Add an empty column (`[0, 0, 0, 0, 0, 0, 0]`) between letters for spacing.
- Make sure your complete pattern fits within the available graph width.

**Have fun customizing it! Make the contribution graph yours.**

---

## Tech Stack

### Frontend

- HTML5
- CSS3 (Variables, Glassmorphism, Flexbox layout)
- Vanilla JavaScript (ES6+)

### Architecture & Extensions

- Chrome Extension Manifest V3
- LocalStorage API for client-side state persistence

---

## Project Structure

The project maintains a clean folder layout separating core extension files from documentation and local assets.

```text
ItshooTab/
├── docs/
│   └── assets/
│       ├── banner.svg
│       └── icon.png
├── index.html
├── style.css
├── script.js
└── manifest.json
