<p align="center">
  <a href="https://pcbuildplanner.pages.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/wordmark-dark.png" />
    <img src=".github/readme/wordmark.png" alt="PC Build Planner" width="340" />
  </picture>
  </a>
</p>

<p align="center"><em>Will these parts work together?</em></p>

<p align="center">
  <a href="https://pcbuildplanner.pages.dev"><img src="https://img.shields.io/badge/live-pcbuildplanner.pages.dev-24292f?style=flat" alt="live: pcbuildplanner.pages.dev" /></a>
  &nbsp;
  <a href="https://pages.cloudflare.com"><img src="https://img.shields.io/badge/hosted%20on-Cloudflare%20Pages-f38020?style=flat" alt="hosted on: Cloudflare Pages" /></a>
  &nbsp;
  <a href="https://github.com/devmaster404/pcbuildplanner/actions/workflows/deploy.yml"><img src="https://github.com/devmaster404/pcbuildplanner/actions/workflows/deploy.yml/badge.svg" alt="Deploy" /></a>
  &nbsp;
  <img src="https://img.shields.io/badge/compatibility-checks-24292f?style=flat" alt="compatibility: checks" />
  &nbsp;
  <img src="https://img.shields.io/badge/no-tracking-24292f?style=flat" alt="no: tracking" />
</p>

<p align="center">
  <a href="https://pcbuildplanner.pages.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/hero-dark.jpg" />
    <img src=".github/readme/hero.jpg" alt="PC Build Planner homepage" width="100%" />
  </picture>
  </a>
</p>

**PC Build Planner** checks a CPU, graphics card, chipset, memory and power supply against each other: socket, memory type, overclocking, peak power and launch price, with nothing guessed.

<table>
  <tr>
    <td width="50%"><img src=".github/readme/desktop-1.jpg" alt="PC Build Planner on desktop" /></td>
    <td width="50%"><img src=".github/readme/desktop-2.jpg" alt="PC Build Planner on desktop, further down" /></td>
  </tr>
</table>
<p align="center">
  <img src=".github/readme/phone-1.jpg" alt="PC Build Planner on a phone" width="24%" />
  &nbsp;&nbsp;
  <img src=".github/readme/phone-2.jpg" alt="PC Build Planner on a phone, further down" width="24%" />
</p>

## Try it

**[pcbuildplanner.pages.dev](https://pcbuildplanner.pages.dev)**, free, in any browser.

<details>
<summary>Run it locally</summary>

```bash
npx serve .
```

</details>

## How it works

1. **Socket and memory.** The chipset list follows the CPU socket: AM5 and LGA1851 take DDR5, AM4 takes DDR4, LGA1700 boards come in either.
2. **Overclocking.** Unlocked CPUs on boards that can’t overclock them (B760, B860, B840, A620) are flagged.
3. **Power.** CPU limit plus the card’s board power plus 75 W, with a supply recommended at 80% load or less.
4. **Prices.** US launch prices (MSRP) only.

## The pieces

| Path | What it is |
| --- | --- |
| `data.js` | CPUs, cards, chipsets and their published figures. |
| `calc.js` | Compatibility and power maths. |
| `app.js`, `pcb.css` | The interface. |
| `test.mjs` | Rule checks. |

## Deploys

Every push to `main` runs [`deploy.yml`](.github/workflows/deploy.yml), which builds the site (`copies the web files into _site/`) and publishes it to the `pcbuildplanner` Cloudflare Pages project with Wrangler. The site lives at [pcbuildplanner.pages.dev](https://pcbuildplanner.pages.dev).

## Common Questions

**Are power figures measured?**  
No. They are planning estimates from published limits.

<sub>Made by RTX Studios. More: [Days Until](https://github.com/devmaster404/days-until) · [App Dock](https://github.com/devmaster404/app-dock) · [BeatMyUI](https://github.com/devmaster404/beatmyui) · [By The Second](https://github.com/devmaster404/bythesecond) · [Higher or Lower](https://github.com/devmaster404/higherorlower) · [Inflation Time Machine](https://github.com/devmaster404/inflationtime) · [Laptop Finder](https://github.com/devmaster404/laptopfinder) · [Rigscope](https://github.com/devmaster404/rigscope) · [Salary Compare](https://github.com/devmaster404/salarycompare) · [The Cage](https://github.com/devmaster404/thecage) · [Who Knows](https://github.com/devmaster404/whoknows-app).</sub>
