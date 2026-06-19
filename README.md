# Tarkov Kit Creator

A static RNG loadout generator for Escape from Tarkov-style kit runs.

## Send It To Friends

The easiest file-sharing option is to send `Tarkov-Kit-Creator-share.zip`. Your friends can unzip it and open `index.html` in any modern browser.

## Make A Shareable Web Link With GitHub Pages

1. Create a new public GitHub repository.
2. Upload these files to the root of the repository:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `.nojekyll`
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and `/root`, then save.
6. GitHub will give you a public link you can send to friends.

No build tools, npm install, servers, or API keys are required.

## Edit Gear Pools

Open `app.js` and search for `KIT_TABLES`. Every kit category has slot arrays for weapons, armor, meds, and more. Add new entries with:

```js
item("Gear name", 123000, {
  note: "Short note shown on the card.",
  tags: ["fight", "loot"],
  access: ["trader", "flea"]
})
```

Use `access: ["trader"]` for early-game pools, `access: ["flea"]` for flea-only options, or both for universal items.
