# Catify Chrome Extension

Catify is a fun Chrome Extension built with Manifest V3 that replaces every image on the current webpage with a random cat image from The Cat API.

## Features
- **Replace Images**: Swaps all `<img>` elements with random cats.
- **Restore Images**: Restores the original images of the page.
- **Dynamic Loading**: Uses `MutationObserver` to automatically replace new images loaded via infinite scroll or dynamic content.
- **Modern UI**: A beautifully styled popup with orange theme, animations, and rounded corners.
- **Smooth Transitions**: CSS fade-in animations when images are replaced or restored.

## How to Install (Developer Mode)

1. Clone or download this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click the **Load unpacked** button.
5. Select the folder containing these extension files.
6. The Catify extension should now appear in your browser!

## Files Structure
- `manifest.json`: Configuration for Manifest V3, declaring permissions (`activeTab`, `scripting`).
- `popup.html`: The markup for the extension's popup UI.
- `popup.css`: Styling for the popup UI (modern, responsive, orange theme).
- `popup.js`: Logic to handle button clicks and injecting the content script.
- `content.js`: Injected script that replaces and restores images on the webpage and sets up the observer.
- `README.md`: This file.

## API Used
- [The Cat API](https://thecatapi.com/): Free API used to fetch random cat images.

Enjoy browsing the web with cats! 🐱
