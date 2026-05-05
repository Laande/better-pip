# Better PiP

Another PiP extension, but better, i guess

## Features

- Automatically detects the best video on the current page
- Works across most video platforms and websites
- Supports multiple frames (`allFrames`)

## How it works

When you click the extension icon, it:

1. Scans all `<video>` elements on the page
2. Scores them based on:
   - Visibility in the viewport
   - Playback readiness
   - Video size
   - Playback state
3. Selects the most relevant video
4. Opens it in Picture-in-Picture mode

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the extension folder