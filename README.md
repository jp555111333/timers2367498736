# Routine Timer

A work and rest interval timer. Build routines, save them, and run them with a live countdown.
Work is red-orange, rest is teal.

- Runs entirely in the browser. No sign-in, no accounts, nothing sent anywhere.
- Works offline after the first visit.
- Routines are saved in the browser on each device. Use "Back up or move routines" to copy them between devices.

## Putting it on GitHub Pages

1. Create a new public repository (for example `routine-timer`).
2. Choose "uploading an existing file" and drag in everything from this folder, including the `fonts` folder. Commit.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute or two the timer is at `https://YOUR-USERNAME.github.io/routine-timer/`.

## Updating later

Upload the new files over the old ones. If you change anything, also change `routine-timer-v1` in `sw.js` to a new name (v2, v3, ...) so every device drops its old saved copy.
