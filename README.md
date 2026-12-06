# I Support TVK

A responsive, single-page supporter website for **Tamilaga Vettri Kazhagam (TVK)**, built as a
plain HTML/CSS/JavaScript project. No frameworks, package install, or build step are required.

![I Support TVK preview](preview.png)

## Run it locally

From the project root:

```powershell
python -m http.server 4173 --directory isupporttvk
```

Then open <http://127.0.0.1:4173>.

You can also open `isupporttvk/index.html` directly in a browser for a quick look, though a local
server is recommended for fonts, sharing, and anchor navigation.

## What is included

| File                    | Purpose                                                                  |
| ----------------------- | ------------------------------------------------------------------------ |
| `index.html`            | All page content and inline SVG graphics                                 |
| `assets/css/styles.css` | Design system, layout, animations and responsive rules                   |
| `assets/js/main.js`     | Mobile menu, scroll reveals, active navigation, modal form, share button |
| `assets/favicon.svg`    | Browser icon                                                             |
| `assets/og-image.svg`   | Editable source for the social preview card                              |
| `assets/og-image.png`   | Social preview image (1200 × 630)                                        |
| `preview.png`           | Desktop preview screenshot                                               |
| `.nojekyll`             | Tells GitHub Pages not to run Jekyll                                     |
| `_headers`              | Security headers for Cloudflare Pages/Netlify                            |
| `robots.txt`            | Allows search engines to index the site                                  |

### Sections

- Full-height hero with a typographic campaign poster
- Values marquee
- The movement + Thirukkural 972 feature
- Six vision pillars
- 2026 mandate statistics (seats, vote share, trust vote, by-elections)
- Journey timeline, February 2024 to October 2026
- Leadership feature for C. Joseph Vijay
- Supporter pledge
- Join/volunteer call to action with a modal form
- Footer with official links and a clear independence disclaimer

## Customisation

- **Colours and type**: edit the custom properties at the top of `assets/css/styles.css`.
- **Copy and links**: edit `index.html`. The join form's district list is native HTML.
- **Social card**: edit `assets/og-image.svg`, then export it to `assets/og-image.png` at 1200 × 630.
- **Share metadata**: replace the relative `og:image`/`twitter:image` paths with absolute URLs
  once the site is deployed. Add a canonical URL and `og:url` at the same time.

## Deploy for free

The site is static, so any static host works. **Cloudflare Pages** is the best free default for
this project: generous static hosting, free SSL, a free `*.pages.dev` address and automatic
redeploys from Git.

### Option A — Cloudflare Pages + GitHub (recommended)

1. Create a GitHub repository (public or private).
2. Upload the **contents of this `isupporttvk` folder** to the repository root, so `index.html`
   sits at the top level.
3. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
4. Choose the repository and use:
   - **Framework preset:** None
   - **Build command:** leave blank
   - **Build output directory:** `/`
5. Click **Save and Deploy**. Your site is live at `https://<project-name>.pages.dev`.
6. Every push to the production branch redeploys automatically.

Cloudflare Pages Free includes 500 builds per month and 100 custom domains per project, with free
SSL. Check current limits before launch.

### Option B — Netlify Drop (no Git, fastest)

1. Open [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the `isupporttvk` folder itself onto the drop area — the folder that contains
   `index.html`.
3. Wait for the upload, then claim the site and rename it. You get a free `*.netlify.app` address.
4. For repeat deployments, connect the project to a Git repository.

Netlify's free plan is credit-based; check its current limits if you expect heavy traffic.

### Option C — GitHub Pages

1. Create a repository and upload the contents of `isupporttvk` to the root.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, branch `main`, folder `/(root)`.
4. Save. The site appears at `https://<username>.github.io/<repo>/` (or
   `https://<username>.github.io/` if the repository is named `<username>.github.io`).
5. The included `.nojekyll` file prevents Jekyll processing.

GitHub Pages has a soft limit of 100 GB bandwidth per month and a 1 GB published-site limit, which
is plenty for a small campaign site.

### Custom domain

- Free hosts give you a free subdomain (`*.pages.dev`, `*.netlify.app` or `*.github.io`).
- A custom domain such as `isupporttvk.in` is not free: buy it from a registrar, then add it in the
  host's dashboard. Cloudflare Pages provisions SSL automatically.
- If you use Cloudflare Registrar, the domain can also use Cloudflare DNS. Otherwise, add the DNS
  records the host gives you.

### Important before going live

- The join form is still a demo. Connect it to a real backend/CRM and add a privacy notice; see
  [The join form is a demo](#the-join-form-is-a-demo).
- Make `og:image` and `twitter:image` absolute URLs (for example
  `https://your-domain.com/assets/og-image.png`) and add `og:url`/canonical tags.
- Do not upload the parent `default-workspace` folder; only the contents of `isupporttvk`.

## The join form is a demo

The modal form is deliberately front-end only. It validates fields and shows a success state, but
it **does not send or store any data**. Before launch:

1. Connect the form to your campaign CRM, backend, or form provider.
2. Add a real privacy notice and consent language that matches your data practices.
3. Remove the "Demo form" note in `index.html`.
4. Test submission and opt-out flows.

No tracking scripts, cookies, or third-party analytics are included.

## Before publishing

- Confirm the leadership, election and party facts with the campaign before going live.
- Replace the footer's general disclaimer with your own if the site becomes official.
- Add genuine social media links if you have them.
- Run a quick pass with a screen reader and keyboard navigation after any copy changes.
- The site uses Google Fonts (Anton, Manrope, Noto Sans Tamil). If you need a fully offline
  build, download and self-host these fonts.

## Content and accuracy notes

This is an **independent, supporter-built concept**. It is not affiliated with or endorsed by
Tamilaga Vettri Kazhagam. Party names and symbols belong to their respective owners.

Public facts used on the page (last checked 6 December 2026):

- Founded 2 February 2024.
- 2026 Assembly election (polled 23 April, counted 4 May): 108 of 234 seats, 34.92% of the vote
  (about 1.72 crore votes), 233 seats contested alone.
- C. Joseph Vijay sworn in as Chief Minister on 10 May 2026; retained Perambur and resigned
  Tiruchirappalli East. Partners in government: Congress, IUML, VCK; CPI and CPI(M) support from
  outside.
- Trust vote on 13 May 2026: 144 for, 22 against, 5 abstentions.
- Cabinet expanded to 35 on 21–22 May 2026.
- Recognised as a state party, with the whistle as its reserved symbol, on 10 September 2026.
- Won the Dharapuram and Madurantakam by-elections (counted 9 October 2026).

When these change (for example, the remaining by-elections), update the hero stats, the mandate
stats, the Journey timeline and the topbar message in `index.html`.

The Thirukkural line is verse 972, a public-domain classical text.

Reference links:

- [TVK official website](https://tvkvijay.com)
- [Tamilaga Vettri Kazhagam — Wikipedia](https://en.wikipedia.org/wiki/Tamilaga_Vettri_Kazhagam)
- [TVK flag and iconography](https://tvkcovai.com/blog/vagai-elephants-stars-tvk-flag-iconography/)

## License

The code and original design are provided for the project owner to use and modify. Third-party
names, marks and political symbols remain the property of their respective owners.

## Live site

Deployed with GitHub Pages from the `main` branch of
<https://github.com/prasanthrama007-sys/isupporttvk>:
<https://prasanthrama007-sys.github.io/isupporttvk/>. Every push to `main` redeploys it.
If you move to a custom domain, update the canonical, `og:url`, `og:image` and `twitter:image`
addresses in `index.html`.
