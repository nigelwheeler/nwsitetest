# Nigel Wheeler website

Jekyll site for Nigel Wheeler's independent horticulture, research and analysis practice. It is currently staged at `https://nigelwheeler.github.io/nwsitetest/`; the main `nigelwheeler.com` domain is intentionally not configured.

## Preview locally

Install Ruby with Devkit using [RubyInstaller for Windows](https://rubyinstaller.org/), then open PowerShell in this repository and run:

```powershell
gem install bundler
bundle install
bundle exec jekyll serve --baseurl= --livereload
```

Open the local URL printed by Jekyll, usually `http://127.0.0.1:4000`. The development server rebuilds the site when files change. The empty `--baseurl` is for the local preview; the configured `/nwsitetest` base path is retained for GitHub Pages. Stop the server with `Ctrl+C`.

To build without starting the server:

```powershell
bundle exec jekyll build
```

## Staging and launch

Use a feature branch for work in progress and review it locally before merging. The GitHub Actions workflow deploys pushes to `master` to the GitHub Pages project URL above; it does not point at the main domain. Do not configure a custom domain or add a `CNAME` file until the final launch decision.

Before any main-domain launch, confirm the public contact details and replace the explicitly labelled gardening and publications placeholders with accurate content.
