# Peter's Guitar Class — peterguitarclass.com

Static HTML site hosted on GitHub Pages.

## Styles (Tailwind CSS)

Tailwind CSS **v3.4.17** is built into a static file `assets/tailwind.css`
(it is no longer loaded from `cdn.tailwindcss.com`). Every page links it with
`<link rel="stylesheet" href="assets/tailwind.css">`.

- Theme settings (colours `wood` / `ember`, fonts) live in `tailwind.config.js`.
- Tailwind input file: `src/tailwind.css`.
- `assets/tailwind.css` is committed to the repo, because GitHub Pages serves the files as they are.

### Rebuild CSS after changing classes in any `.html` / `.js` file

```bash
npm install          # first time only
npm run build:css    # = npx tailwindcss -i ./src/tailwind.css -o ./assets/tailwind.css --minify
```

After rebuilding, bump the `?v=...` in `<link href="assets/tailwind.css?v=...">` on every page, so phones do not keep the old CSS from cache.

While editing you can keep it rebuilding automatically:

```bash
npm run watch:css
```

Then commit the updated `assets/tailwind.css` together with your HTML changes.
If you add a new Tailwind class and forget to rebuild, that class will have no effect on the live site.
