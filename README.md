# Havenwood 🌿

**A peaceful, playable 3D world for exploration, ambient sound, and gentle productivity.**

> Wander through a quiet forest valley, sit beside the lake, listen to an original soundscape, and make progress in your own notebook.

## Created by

**Shihab Patowary**  
GitHub: [@shihabpatowary163-bit](https://github.com/shihabpatowary163-bit)  
Project repository: [shihabpatowary163-bit.github.io](https://github.com/shihabpatowary163-bit/shihabpatowary163-bit.github.io)  
Website: [https://shihabpatowary163-bit.github.io/](https://shihabpatowary163-bit.github.io/)

The website link will display the project after the GitHub Pages deployment has completed successfully.

---

## Contents

- [About the project](#about-the-project)
- [Features](#features)
- [How to play](#how-to-play)
- [Productivity guide](#productivity-guide)
- [Sound and music guide](#sound-and-music-guide)
- [Technology used](#technology-used)
- [How the code is organised](#how-the-code-is-organised)
- [Run the project on your computer](#run-the-project-on-your-computer)
- [Publish the project on GitHub Pages](#publish-the-project-on-github-pages)
- [Test the website](#test-the-website)
- [Performance and troubleshooting](#performance-and-troubleshooting)
- [Current limitations](#current-limitations)

## About the project

Havenwood is a small open-world relaxation and productivity experience built as a browser application. It is not a conventional dashboard. The main interface is a 3D valley that the player can explore. In the world, the player can find a notebook desk, sit beside the lake, and collect glowing memory shards.

The first release uses procedural 3D scenery and locally generated audio. This keeps the project self-contained: it does not require a paid backend, an account system, external music files, paid 3D assets, or API keys.

## Features

### Explore the valley

- A stylised forest, green valley, mountains, lake, waterfall, bridge, cabin, small hut, flowers, and lakeside bench.
- A small third-person character with a backpack.
- Smooth follow-camera movement.
- Five glowing memory shards to discover.
- A desk interaction that opens the productivity notebook.

### Change the atmosphere

- Automatic day/night progression or a manually selected time.
- Clear, rain, fog, and snow weather options.
- Optional atmospheric particle effects.
- Low, medium, and high graphics settings.
- Adjustable camera drag sensitivity.

### Relax with sound

The built-in sound player offers seven original, browser-generated soundscapes:

1. **Window Seat** — gentle lo-fi-style ambient tones.
2. **Softly, Slowly** — soft piano-style tones.
3. **Rain on the Roof** — filtered rain noise.
4. **Morning Canopy** — forest-inspired ambience and gentle tones.
5. **Blue Hour** — slow ocean-like waves.
6. **The Little Hearth** — fireplace-inspired crackling ambience.
7. **After the Fireflies** — quiet night ambience.

These sounds are synthesised in the browser using the Web Audio API. They are not commercial recordings or redistributed copyrighted music tracks.

### Make gentle progress

- Add, complete, and delete personal tasks.
- Track three starter daily habits. Habit checkmarks reset when the local calendar day changes.
- Use the 15-, 25-, or 45-minute focus timer.
- Earn 10 glow points for completing a task.
- Earn 25 glow points for completing a focus session.
- Earn 25 glow points for finding a memory shard.
- Gain a new level for each 100 glow points.
- Unlock four notebook milestones.

### Save your progress

Settings, tasks, habits, collected shards, glow points, focus-session count, music selection, and volume are saved in the browser's local storage. Your progress remains on the same browser and device unless its site data is cleared.

## How to play

### Start the game

1. Open the website in a modern desktop or mobile browser.
2. Select **Enter the valley** on the welcome screen.
3. Wait briefly for the 3D world to finish loading.
4. Start exploring. The controls are shown on the screen.

### Desktop controls

| Action | Control |
|---|---|
| Walk forward | `W` or `↑` |
| Walk backward | `S` or `↓` |
| Walk left | `A` or `←` |
| Walk right | `D` or `→` |
| Run | Hold `Shift` while moving |
| Look around | Click and drag on the 3D world |
| Interact with a nearby object | Press `E` |
| Open your notebook | Select the Notebook button, or press `E` near the desk |

### Mobile controls

| Action | Control |
|---|---|
| Move | Drag the on-screen virtual joystick |
| Run | Press and hold **RUN** |
| Look around | Swipe across the 3D world |
| Interact | Tap the on-screen **Interact** prompt when it appears |
| Open notebook | Tap **Notebook** |

**Mobile tip:** If the joystick does not respond, touch and drag from inside its circular pad. Release your finger to stop moving. For camera movement, swipe on the world area rather than on a menu or control.

### Interact with the world

- **Cabin desk:** Walk close to the desk until the interaction prompt appears, then press `E` or tap **Interact** to open the notebook.
- **Lakeside bench:** Walk close to the bench and interact to sit. Interact again to stand up.
- **Memory shards:** Find a glowing shard, approach it, and interact to collect it. Each shard can be collected once per browser save.
- **Notebook button:** The on-screen Notebook button can open the productivity panel without walking to the desk.

## Productivity guide

Open **The notebook** and choose one of its three tabs.

### Tasks

1. Type a task into the text field.
2. Select the add button to save it.
3. Select the circle beside a task to mark it complete.
4. Select the delete icon to remove a task.
5. Completing an unfinished task awards 10 glow points. Marking it incomplete again does not award points a second time.

### Focus timer

1. Open the **Focus** tab.
2. Choose 15, 25, or 45 minutes.
3. Select **Begin focus**.
4. Pause or reset the timer whenever needed.
5. When the timer reaches zero, the session is recorded and 25 glow points are awarded.

The focus timer runs while the page is open. It is not a background notification service and does not continue reliably if the browser closes or the page is suspended.

### Habits

- The notebook starts with three suggested habits: drink water, stretch, and read.
- Tap a habit to mark it complete or incomplete.
- The habit progress ring shows the completed share of the listed habits.
- Habit checkmarks reset automatically when the browser's local date changes.

### Levels and milestones

Glow points are added to your journey total. Every 100 points advances the level by one. The notebook also displays four milestones: completing a task, finishing a focus session, finding three memory shards, and completing all listed habits.

## Sound and music guide

1. Select the Play button in the music player. Browsers require a user action before starting audio.
2. Choose a soundscape from the track selector.
3. Use Previous and Next to change tracks.
4. Adjust the volume slider to set the sound level.
5. Select Pause to suspend the soundscape.

The soundscapes are generated with oscillators, filters, gain nodes, and filtered noise using the browser's native Web Audio API. No Howler.js library or external audio file is used in this version. If audio is unavailable, check that the browser supports Web Audio and that the tab is not muted.

## Technology used

Havenwood is built with JavaScript and JSX. Its 3D scene is rendered with WebGL through Three.js and React Three Fiber.

| Technology | Version in this project | Purpose |
|---|---:|---|
| React | 18.3.1 | Builds the interface from reusable components and manages application state. |
| React DOM | 18.3.1 | Mounts the React application in the browser. |
| Vite | 6.0.5 | Development server and production build tool. |
| `@vitejs/plugin-react` | 4.3.4 | React/JSX support in Vite. |
| Three.js | 0.171.0 | 3D scene, geometry, materials, lighting, camera, and WebGL rendering. |
| React Three Fiber | 8.17.10 | Connects Three.js scene objects and render loop to React components. |
| `@react-three/drei` | 9.122.0 | Provides useful React Three Fiber helpers, including the loading indicator. |
| `lucide-react` | 0.468.0 | Interface icons. |
| Web Audio API | Browser built-in | Generates the original ambient soundscapes locally. |
| CSS | Native browser technology | Styles the interface, layout, panels, HUD, and responsive behaviour. |
| `localStorage` | Browser built-in | Saves user settings and progress on the current device/browser. |
| GitHub Actions | GitHub-hosted workflow | Installs dependencies, builds the site, and publishes it to GitHub Pages. |
| Node.js | 20 or newer | Runs the development tools and build scripts. |
| npm | Bundled with Node.js | Installs the project's JavaScript packages. |

### How the main systems work

- **3D environment:** The scene is assembled from Three.js geometry and materials in `World.jsx`. Trees and other scenery are generated procedurally instead of downloaded as large model files.
- **Character and camera:** The player component reads keyboard or joystick input, updates the character position, checks nearby interactive objects, and smoothly moves the camera to follow the player.
- **Lighting and weather:** The lighting component changes sky colour, fog, and light intensity based on the time of day and weather selection. Rain and snow use lightweight particle geometry.
- **Sound engine:** `audioEngine.js` creates and connects Web Audio nodes for each soundscape. The master gain node controls volume.
- **Productivity:** React state manages tasks, habits, timer state, XP, and progress. The reusable persistence hook saves selected values to `localStorage`.
- **Deployment:** Vite builds the application into static files in `dist/`. The GitHub Actions workflow publishes that folder to GitHub Pages.

## How the code is organised

```text
havenwood/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automatic GitHub Pages deployment
├── index.html                 # Browser entry HTML and page metadata
├── package.json               # Dependencies and npm scripts
├── vite.config.js              # Vite and GitHub Pages asset configuration
├── README.md                   # This documentation
└── src/
    ├── main.jsx                # Starts the React application
    ├── App.jsx                 # Main app state, 3D canvas, HUD, and panels
    ├── data.js                  # Soundscape, starter habit, and collectible data
    ├── styles.css               # All application styling and responsive rules
    ├── hooks/
    │   └── usePersistedState.js # React state synchronised with localStorage
    ├── game/
    │   ├── World.jsx            # 3D world, player, camera, lighting, and weather
    │   └── audioEngine.js       # Procedural Web Audio sound engine
    └── components/
        ├── Hud.jsx              # Game HUD, music player, and mobile joystick
        ├── ProductivityPanel.jsx# Tasks, focus timer, habits, and milestones
        └── SettingsPanel.jsx    # Graphics, time, weather, effects, sensitivity
```

### Important code areas to customise

| If you want to change... | Edit this file |
|---|---|
| World layout, trees, cabin, lake, bridge, player, or camera | `src/game/World.jsx` |
| Starting soundscape names and collectible positions | `src/data.js` |
| Sound generation, tone, filters, and ambient effects | `src/game/audioEngine.js` |
| Tasks, focus timer, habits, and milestone interface | `src/components/ProductivityPanel.jsx` |
| Game HUD, music controls, and mobile joystick | `src/components/Hud.jsx` |
| Graphics, time, weather, and camera sensitivity controls | `src/components/SettingsPanel.jsx` |
| App state, XP rewards, and saved settings | `src/App.jsx` |
| Colours, typography, spacing, and responsive layout | `src/styles.css` |
| Browser title and page metadata | `index.html` |

## Run the project on your computer

### 1. Install the required software

Install the following:

- **Node.js 20 or newer:** [https://nodejs.org/](https://nodejs.org/)
- **Visual Studio Code (recommended):** [https://code.visualstudio.com/](https://code.visualstudio.com/)
- **Git (recommended for publishing):** [https://git-scm.com/](https://git-scm.com/)

After installing Node.js, open Terminal (macOS/Linux) or PowerShell (Windows) and check the versions:

```bash
node --version
npm --version
```

The Node.js version should be 20 or newer.

### 2. Download and extract Havenwood

1. Download the Havenwood ZIP archive from the project files.
2. Extract the ZIP to a folder on your computer.
3. Open the extracted `havenwood` project folder in Visual Studio Code.
4. Make sure you can see `package.json`, `index.html`, `vite.config.js`, and the `src` folder at the project root.

Do not run npm commands from a parent folder that does not contain `package.json`.

### 3. Install the dependencies

In Visual Studio Code, open **Terminal → New Terminal**. Confirm the terminal is inside the `havenwood` folder, then run:

```bash
npm install
```

This reads `package.json` and downloads the React, Three.js, Vite, and other required packages into `node_modules/`. You normally do not need to create or edit `node_modules` yourself.

### 4. Start the development website

Run:

```bash
npm run dev
```

Vite prints a local address, usually:

```text
http://localhost:5173/
```

Open that address in Chrome, Edge, Firefox, or another modern browser. Keep the terminal running while you use the development website. Press `Ctrl + C` in the terminal to stop the server.

### 5. Create and preview the production build

Run the production build:

```bash
npm run build
```

Vite compiles the website and writes the deployable static site to the `dist/` folder. To preview that production build locally, run:

```bash
npm run preview
```

Open the preview address printed in the terminal. Always run `npm run build` and fix any reported errors before publishing.

## Publish the project on GitHub Pages

The supplied repository is:

**[https://github.com/shihabpatowary163-bit/shihabpatowary163-bit.github.io](https://github.com/shihabpatowary163-bit/shihabpatowary163-bit.github.io)**

Because the repository name follows the `username.github.io` format, GitHub Pages can publish it as a user website at:

**[https://shihabpatowary163-bit.github.io/](https://shihabpatowary163-bit.github.io/)**

The project already includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It installs the packages, runs the Vite production build, and deploys the generated `dist/` folder.

### Before you upload

**Important:** If this GitHub repository already contains a website or other files, download a backup or create a branch before replacing anything. Uploading Havenwood over an existing site can replace its homepage and supporting files. Do not use `git push --force` to solve a push problem.

### Method A — GitHub website and browser upload

1. Open the repository: [shihabpatowary163-bit.github.io](https://github.com/shihabpatowary163-bit/shihabpatowary163-bit.github.io).
2. Sign in to the GitHub account that owns the repository.
3. Check the repository's existing files. Back up anything you need to keep.
4. If the repository is empty, select **Add file → Upload files**.
5. Extract the Havenwood ZIP on your computer.
6. Upload the *contents* of the `havenwood` folder. The repository root should contain `index.html`, `package.json`, `vite.config.js`, `README.md`, `.github/`, and `src/`. Do not upload only the ZIP file, and do not accidentally create `havenwood/havenwood/src/` nesting.
7. Enter a commit message such as `Add Havenwood web game`.
8. Select **Commit changes** to the `main` branch.
9. If GitHub's browser uploader does not preserve the hidden `.github` folder, use Method B (Git) or GitHub Desktop to add the workflow file.
10. Continue to the **Enable GitHub Pages** steps below.

For an existing repository, the safer approach is to clone it first, back up its current contents, then copy Havenwood's files into the cloned repository while preserving the `.git` folder. Review the changes before committing.

### Method B — Git command line (recommended)

**Step 1: Clone your repository**

Open Terminal or the VS Code terminal and run:

```bash
git clone https://github.com/shihabpatowary163-bit/shihabpatowary163-bit.github.io.git
cd shihabpatowary163-bit.github.io
```

If the repository is empty, Git may show an empty-repository message. That is normal. If it already contains files, keep a backup before replacing or merging anything.

**Step 2: Copy the Havenwood project files**

Copy the *contents* of the extracted `havenwood` folder into the cloned `shihabpatowary163-bit.github.io` folder. The `package.json` file must be directly inside the cloned repository root. Keep the `.git` directory that Git created. If your operating system hides dot-folders, make sure `.github/workflows/deploy.yml` and `.gitignore` are copied too.

**Step 3: Install and test**

```bash
npm install
npm run dev
```

Open the local URL and test the game. Stop the development server with `Ctrl + C`, then run:

```bash
npm run build
```

**Step 4: Commit and push the project**

```bash
git add .
git commit -m "Add Havenwood relaxation and productivity world"
git branch -M main
git push -u origin main
```

If Git reports that the remote contains commits you do not have, stop and reconcile the repository history first. Do not force-push over the remote repository.

### Enable GitHub Pages

1. Open the repository on GitHub.
2. Select **Settings**.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Push a commit to the `main` branch. The included workflow also supports a manual run from the **Actions** tab using **Deploy Havenwood to GitHub Pages → Run workflow**.
6. Open the repository's **Actions** tab.
7. Select the latest **Deploy Havenwood to GitHub Pages** workflow run.
8. Wait for both the build and deploy jobs to finish successfully.
9. Return to **Settings → Pages** and open the published website link.
10. Visit [https://shihabpatowary163-bit.github.io/](https://shihabpatowary163-bit.github.io/) and test it on desktop and mobile.

### If your default branch is not `main`

The included workflow listens for pushes to `main`. If your repository uses a different default branch, either rename the branch to `main` in GitHub or edit `.github/workflows/deploy.yml` and change `branches: [main]` to the branch you actually use. Commit and push the workflow change.

### GitHub Pages deployment settings

- **Source:** GitHub Actions.
- **Workflow:** `.github/workflows/deploy.yml`.
- **Build command:** `npm run build`.
- **Published folder:** `dist/`.
- **Node version in workflow:** 20.
- **Vite base path:** `./` (relative asset paths, suitable for the supplied GitHub Pages setup).

You do not need to upload the `node_modules/` or `dist/` folders to GitHub. GitHub Actions creates them during deployment. The `.gitignore` file excludes them from Git.

## Test the website

After starting the local site or opening the published site, use this checklist:

1. Enter the valley and move with `W`, `A`, `S`, `D` and the arrow keys.
2. Hold `Shift` while moving to run.
3. Drag the 3D world to rotate the camera.
4. Resize the browser to a phone-sized viewport and test the joystick, RUN control, and swipe camera movement.
5. Walk to the cabin desk and press `E` to open the notebook.
6. Add a task, complete it, mark it incomplete, and delete it.
7. Start a focus timer, pause it, reset it, and complete a short test session if you want to verify the reward.
8. Toggle the daily habits and refresh the page to check that they are saved.
9. Find and collect a glowing memory shard. Confirm that glow points increase.
10. Walk to the lakeside bench, sit down, and stand up again.
11. Start a soundscape after a click, change tracks, adjust the volume, and pause/resume playback.
12. Change graphics quality, time of day, weather, effects, and camera sensitivity.
13. Refresh the page and confirm that saved settings and progress remain.
14. Run `npm run build` and confirm that the `dist/` folder is generated.
15. After deployment, check the browser console for errors and test the live site on an Android phone if available.

## Performance and troubleshooting

### The game is slow or the phone gets hot

- Open **World settings** and set graphics quality to **Low**.
- Turn **Ambient effects** off.
- Close other demanding browser tabs.
- Use a current version of Chrome, Edge, Firefox, or Safari with WebGL enabled.

Low graphics quality reduces the number of trees and particles, lowers the render pixel ratio, and disables shadows/antialiasing where configured.

### The screen is blank

- Confirm that the browser supports WebGL.
- Try a current browser version and update the device's graphics drivers where applicable.
- Run `npm install` and `npm run dev` again if testing locally.
- Check the browser developer console for a specific error message.
- Confirm that the GitHub Actions build and deploy jobs both completed successfully.

### Music does not start

- Select Play manually; browsers block automatic audio playback until a user gesture.
- Check the browser tab and device volume.
- Try another soundscape and confirm that Web Audio is supported by the browser.

### GitHub Pages shows a 404 or an old version

- Check that **Settings → Pages → Source** is set to **GitHub Actions**.
- Check the latest workflow run in the **Actions** tab.
- Confirm the workflow file exists at `.github/workflows/deploy.yml` in the repository root.
- Confirm that the workflow is listening to the branch you are pushing to.
- Wait for deployment to finish, then hard-refresh the website or open it in a private/incognito window.

## Current limitations

- **One compact world:** This release contains one valley. The components are separated so more environments can be added in future versions.
- **Stylised procedural graphics:** The scenery is generated from code and uses a low-poly aesthetic. It is not a photorealistic world with scanned textures or high-detail external character models.
- **Generated ambient audio:** The soundscapes are procedural sound designs rather than full-length recorded music tracks.
- **Local-only data:** There are no user accounts, cloud synchronisation, multiplayer features, or cross-device saves. Browser storage is specific to the current browser and device.
- **Focus timer behaviour:** The timer is designed for an open, active page. It does not provide reliable background alerts after the page is closed or suspended.
- **Build verification:** The source and project configuration were prepared for Vite. Run `npm install` and `npm run build` locally or let GitHub Actions perform the production build. A successful GitHub Actions run is the final deployment check.

## Credits and licensing

Created by **[Shihab Patowary](https://github.com/shihabpatowary163-bit)**.

Havenwood's 3D scenery and ambient audio in this release are generated by the project's own code at runtime. The project does not bundle external music recordings or paid 3D asset packs. The JavaScript packages listed in `package.json` are third-party open-source dependencies and remain subject to their respective licences.

No formal project-wide open-source licence file is included in this release. If you intend to distribute, sell, or accept contributions to the source code, add a suitable `LICENSE` file and review the licences of all dependencies and any assets added later.

---

**Havenwood — a quieter kind of progress.** 🌿
