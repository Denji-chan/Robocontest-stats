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