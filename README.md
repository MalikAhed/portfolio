# Portfolio World

[Portfolio](https://malikahed.github.io/portfolio/) · [Work index](https://malikahed.github.io/portfolio/?view=work) · [GitHub](https://github.com/MalikAhed)

I’m Malik Abuallatta, a full-stack developer and computer engineering student
in Gaza. I build web apps that keep working when a connection drops and tools
that help developers understand failures.

## Open source

I contributed three merged pull requests to [REA](https://github.com/morluto/rea),
a project with over 500,000 stars in December 2026.

| Pull request                                        | What changed                                                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [#14685](https://github.com/morluto/rea/pull/14685) | Added periodic Vitest progress reports so an interrupted CI job still shows active files.             |
| [#19551](https://github.com/morluto/rea/pull/19551) | Logged individual test file events between reports and reserved time for cleanup and artifact upload. |
| [#19552](https://github.com/morluto/rea/pull/19552) | Carried explicit command outcomes through the CLI so successful data can include error-shaped fields. |

## Selected work

- [Dukkan POS](https://github.com/MalikAhed/dukkan-pos) handles Arabic checkout and offline sales records for small shops.
- [StockThink](https://github.com/MalikAhed/stockthink) reviews games with Stockfish running in the browser.
- [WeatherAPI SDK](https://github.com/MalikAhed/WeatherAPI-sdk) is a TypeScript client built with Voxgig SDKGen.
- [Cube Burger](https://github.com/MalikAhed/cube-burger-site) uses responsive product photography and interactive menu transitions.

This site uses native HTML, CSS and JavaScript with an optional Three.js
camera journey. The compact view keeps the work and contribution links
available without WebGL or JavaScript. The cinematic view includes local
interactive samples for two private learning projects.

## Run locally

Use Node.js 22, then:

```bash
npm ci
npm run dev
```

## Validate

```bash
npm run check
```

This checks formatting, linting, and the production build. Pushes to `main`
deploy the built site to GitHub Pages.

Implementation details and scene rules live in
[`docs/architecture.md`](docs/architecture.md).

## License

Original contributions by Malik Abuallatta are licensed under the
[MIT License](LICENSE). Third-party code, adaptations, dependencies, and assets
retain their existing licenses and notices. This license does not grant new
rights to third-party material.
