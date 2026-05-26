# HyprNewTab

A minimal Chrome new tab extension inspired by Hyprland workspaces. It gives you a clean task board made of window-style panels, with each panel keeping its own todo list.

## Features

- Replaces the Chrome new tab page
- Create, rename, duplicate, and delete task windows
- Add, edit, complete, and remove tasks
- Clear completed tasks per window
- Progress indicators for each window
- Saves data locally in the browser
- Responsive layout for desktop and smaller screens

## Install Locally

1. Open Chrome and go to `chrome://extensions`.
2. Enable `Developer mode`.
3. Select `Load unpacked`.
4. Choose the `todohomepage` folder from this repository.
5. Open a new tab to use HyprNewTab.

## Project Structure

```text
todohomepage/
  index.html
  main.js
  manifest.json
  styles.css
```

## Development

This extension is built with plain HTML, CSS, and JavaScript. No build step is required.

Open `todohomepage/index.html` directly in a browser for quick UI testing, or load `todohomepage` as an unpacked extension in Chrome to test the new tab override.

## License

MIT
