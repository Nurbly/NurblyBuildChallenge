# NurblyBuildChallenge
Landing page for the Nurbly Build Challenge.

To publish, open Settings, then Pages, and set it to deploy from the `main` branch, `/ (root)` folder.
To change the Register, sponsor, rules, Discord and contact links, edit the constants at the top of `site.js`. Both pages use them. Leave `DISCORD_URL` empty to hide the Discord mention.

## Analytics and tracking links

The site counts visits with [Umami](https://umami.is), which sets no cookies. It stays off until `ANALYTICS_ID` in `site.js` holds the website ID from the Umami dashboard. Only visits on `build.nurbly.com` are counted, so a local preview sends nothing. Visitors whose browser sends Do Not Track are left out.

Give every place you post the challenge its own tagged link. `utm_source` says who, `utm_medium` says what kind of placement, and `utm_campaign` is optional and tells two versions apart.

| Where | Link |
|---|---|
| Reddit ad | `https://build.nurbly.com/?utm_source=reddit&utm_medium=paid&utm_campaign=ad-a` |
| A creator | `https://build.nurbly.com/?utm_source=creator-name&utm_medium=creator` |
| A newsletter | `https://build.nurbly.com/?utm_source=newsletter-name&utm_medium=newsletter` |
| A contest listing | `https://build.nurbly.com/?utm_source=studentcompetitions&utm_medium=listing` |
| A sponsor's post | `https://build.nurbly.com/?utm_source=sponsor-name&utm_medium=sponsor` |
| Outreach email | `https://build.nurbly.com/?utm_source=email&utm_medium=outreach&utm_campaign=clubs` |
| The nurbly.com banner | `https://build.nurbly.com/?utm_source=nurbly&utm_medium=banner` |
| Discord | `https://build.nurbly.com/?utm_source=discord&utm_medium=social` |
| A flyer's QR code | `https://build.nurbly.com/?utm_source=flyer&utm_medium=print` |

Use lowercase letters, digits, dots, dashes and underscores. The site drops any other character and cuts each value at 40 characters. A link with no `utm_source` counts as untagged.

`cad-competition.html` is the page for people who find the challenge through a search. Search results can't carry a tagged link, so the page names itself with `data-source` on its `<html>` tag. Anyone who arrives there from outside the site without a tag counts as `cad-competition-page`.

A tagged visit does three things.

1. Umami files the visit under its tags.
2. Clicks on Register, Discord and the sponsor link are recorded as `register-click`, `discord-click` and `sponsor-click`. Each click carries the tag (or `untagged`) and the part of the page the link sits in.
3. The Register link opens the form with "How did you hear about the challenge" already answered as Other with the tag, such as `reddit/paid/ad-a`. The response sheet then shows which link each team came from. The entrant can still change the answer.

`REGISTER_SOURCE_FIELD` in `site.js` holds that question's entry ID. If the question is deleted and remade in the form, it gets a new ID. Update the constant, or leave it empty to stop the prefill.

The tags follow the visitor between the landing page and the rules page inside the link itself. Nothing is stored in the browser, so a visitor who leaves and comes back later by typing the address counts as untagged.

## Rules and share image

The official rules live in `rules.html`. When the rules change, update its "Last updated" date and check that the landing page's hero facts, prizes, dates, stage deadlines and judging still match. Check `cad-competition.html` too, where each answer restates a rule.

When you add a page, list it in `sitemap.xml`.

The link preview image is `assets/share.png` (1200 by 630). It repeats the prize total and the start date, so rebuild it when either changes. Edit `tools/share-image.html`, then run this from the repo root in PowerShell.

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --user-data-dir="$env:TEMP\share-image-profile" --screenshot="$PWD\assets\share.png" "file:///$($PWD.Path.Replace('\','/'))/tools/share-image.html"
```

`assets/hero-square.png` (1200 by 1200) is the same design for contest listing sites that want a square picture. It repeats the stage count and the start date, so rebuild it when either changes. It leaves the prize total out, because those sites have a prize field of their own. Edit `tools/hero-image.html`, then run this.

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,1200 --virtual-time-budget=8000 --user-data-dir="$env:TEMP\share-image-profile" --screenshot="$PWD\assets\hero-square.png" "file:///$($PWD.Path.Replace('\','/'))/tools/hero-image.html"
```
