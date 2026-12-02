# RoboContest Stats

Show your [RoboContest](https://robocontest.uz) progress on your GitHub profile.

A card that shows how many problems you have solved on each difficulty level: **Easy, Medium, Hard, Expert**.

```md
![RoboContest Stats](https://robocontest-stats.vercel.app/api?user=USERNAME&theme=denji)
```

> **Unofficial project.** Not affiliated with or endorsed by RoboContest.

---

## Table of contents

- [Quick start](#quick-start)
- [Options](#options)
- [Themes](#themes)
- [Examples](#examples)
- [Deploy your own](#deploy-your-own)
- [Local development](#local-development)
- [How it works](#how-it-works)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Quick start

### 1. Find your username

Open your RoboContest profile. The username is the last part of the URL:

```
https://robocontest.uz/profile/webguru
                               ^^^^^^^
                               username
```

Your profile must be visible without logging in.

### 2. Add the card to your README

Open the `README.md` of your **profile repository** (the repository named exactly like your GitHub username) and add:

```md
![RoboContest Stats](https://robocontest-stats.vercel.app/api?user=USERNAME)
```

Replace `USERNAME` with your RoboContest username.

### 3. Commit

That's it. GitHub will load the card the next time someone opens your profile.

---

## Options

Add options to the URL as query parameters:

```
https://robocontest-stats.vercel.app/api?user=USERNAME&theme=denji
```

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `user`    | yes      | none    | Your RoboContest username |
| `theme`   | no       | `dark`  | Card theme: `dark`, `light` or `denji` |

An unknown `theme` value falls back to `dark`.

---

## Themes

| Theme   | Description |
|---------|-------------|
| `dark`  | GitHub dark colors, with green, orange, red and purple levels |
| `light` | GitHub light colors, with the same level colors |
| `denji` | Pure black background, white text, levels in white and gray |

Try them:

```md
![dark](https://robocontest-stats.vercel.app/api?user=USERNAME&theme=dark)
![light](https://robocontest-stats.vercel.app/api?user=USERNAME&theme=light)
![denji](https://robocontest-stats.vercel.app/api?user=USERNAME&theme=denji)
```

---

## Examples

### Basic

```md
![RoboContest Stats](https://robocontest-stats.vercel.app/api?user=USERNAME)
```

### Link the card to your RoboContest profile

```md
[![RoboContest Stats](https://robocontest-stats.vercel.app/api?user=USERNAME&theme=denji)](https://robocontest.uz/profile/USERNAME)
```

### Switch automatically between GitHub light and dark mode

```md
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://robocontest-stats.vercel.app/api?user=USERNAME&theme=dark">
  <source media="(prefers-color-scheme: light)" srcset="https://robocontest-stats.vercel.app/api?user=USERNAME&theme=light">
  <img alt="RoboContest Stats" src="https://robocontest-stats.vercel.app/api?user=USERNAME&theme=dark">
</picture>
```

### Place it next to other cards

GitHub removes most CSS from READMEs, so use a table or HTML attributes:

```md
<p align="center">
  <img height="200" alt="RoboContest Stats" src="https://robocontest-stats.vercel.app/api?user=USERNAME&theme=denji">
  <img height="200" alt="GitHub Stats" src="https://github-readme-stats.vercel.app/api?username=GITHUB_USERNAME&theme=dark">
</p>
```

### Use it in any Markdown page

The endpoint returns a normal SVG image, so it also works in blog posts, wikis, issues and any page that accepts images.

---

## Deploy your own

The public instance can hit its rate limits when many people use it. Hosting your own copy is free and takes about two minutes.

### Option A: one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_GITHUB_USERNAME/robocontest-stats)

### Option B: manual

1. **Fork** this repository.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and select your fork.
4. Click **Deploy**. No environment variables are needed.
5. Use your new address in the README:

```md
![RoboContest Stats](https://YOUR-PROJECT.vercel.app/api?user=USERNAME)
```

---

## Local development

Requirements: **Node.js 18 or newer**.

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/robocontest-stats.git
cd robocontest-stats
npm install
```

Generate a card as a file:

```bash
node preview.js USERNAME denji
```

This creates `preview.svg` in the project folder. Open it in your browser.

Run the API locally with the Vercel CLI:

```bash
npm i -g vercel
vercel dev
```

Then open `http://localhost:3000/api?user=USERNAME&theme=denji`.

### Project structure

```
robocontest-stats/
├── api/
│   └── index.js        # HTTP endpoint (returns the SVG)
├── lib/
│   ├── fetchStats.js   # reads the profile data from robocontest.uz
│   └── renderCard.js   # draws the SVG and defines the themes
├── preview.js          # local test script
├── package.json
├── LICENSE
└── README.md
```

### Add a new theme

Open `lib/renderCard.js` and add an entry to `THEMES`:

```js
mytheme: {
  bg: "#000000", border: "#262626", text: "#ffffff", muted: "#a3a3a3",
  box: "#0a0a0a", boxStroke: "#1f1f1f", error: "#ffffff",
  levels: { easy: "#ffffff", medium: "#c4c4c4", hard: "#8c8c8c", expert: "#5e5e5e" },
  labelColored: false, trackOpacity: 0.3,
},
```

Then use it with `&theme=mytheme`.

---

## How it works

```
README  →  /api?user=USERNAME  →  fetch robocontest.uz profile  →  build SVG  →  image
```

1. GitHub loads the image from your Vercel endpoint.
2. The endpoint requests the public profile page of the user.
3. It reads the difficulty statistics from the page data.
4. It draws the card as an SVG and returns it.

Responses are cached for **1 hour**, so a card may be up to an hour behind your real progress. GitHub also caches images on its own proxy, so changes can take a little longer to appear.

---

## Troubleshooting

| Problem | What to do |
|---------|------------|
| Card shows **User not found** | Check the username spelling. It is the part after `/profile/` in your RoboContest URL |
| Card shows **Stats not found** or **Page structure changed** | RoboContest may have changed its site. Please [open an issue](../../issues) |
| Card shows **RoboContest error** | RoboContest may be temporarily down. Try again later |
| Numbers look outdated | Wait up to an hour for the cache, or add a dummy parameter such as `&v=2` to the URL to refresh it |
| Image does not load in README | Make sure the URL has no spaces, and that your Vercel deployment is working. Open the URL directly in your browser to test |

---

## Contributing

Issues and pull requests are welcome. Ideas for improvement:

- more themes
- extra stats (rating, rank, solved languages, activity graph)
- a compact card layout

Please keep changes small and test them with `node preview.js` before opening a pull request.

---

## Disclaimer

This project reads publicly visible profile data from robocontest.uz. It is an independent, unofficial tool. If the RoboContest team asks to limit or stop this kind of access, please respect that.

## License

[MIT](LICENSE)