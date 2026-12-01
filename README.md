# Wheeler Environmental website

Jekyll site for Wheeler Environmental, Nigel Wheeler's independent horticultural data and research practice. It is currently staged at `https://nigelwheeler.github.io/nwsitetest/`; the main `nigelwheeler.com` domain is intentionally not configured.

## Preview locally

Install Ruby with Devkit using [RubyInstaller for Windows](https://rubyinstaller.org/), then open PowerShell in this repository and run:

```powershell
gem install bundler
bundle install
bundle exec jekyll serve --baseurl= --livereload
```

Open the local URL printed by Jekyll, usually `http://127.0.0.1:4000`. The development server rebuilds the site when files change. The empty `--baseurl` is for the local preview; the configured `/nwsitetest` base path is retained for GitHub Pages. Stop the server with `Ctrl+C`.

Do not open files directly from `_site` using a `file://` URL. The built pages use site-root asset paths for GitHub Pages, which do not resolve correctly when opened from disk. For local checks, use the Jekyll server and its printed URL; with the empty local base URL, open paths such as `/consultancy/`, not `/nwsitetest/consultancy/`.

To build without starting the server:

```powershell
bundle exec jekyll build
```

## Staging and launch

Use a feature branch for work in progress and review it locally before merging. The GitHub Actions workflow deploys pushes to `master` to the GitHub Pages project URL above; it does not point at the main domain. Do not configure a custom domain or add a `CNAME` file until the final launch decision.

Before any main-domain launch, confirm the public contact details and review the service scope, availability and qualifications. Gardening is background experience rather than a separate service menu; the Publications page remains in development until real work is ready to share.
