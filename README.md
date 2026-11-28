# nwsitetest

Jekyll site for Wheeler Land and Research. The local setup uses the same `github-pages` gem stack used by GitHub Pages.

## Run locally

Install Ruby with Devkit using [RubyInstaller for Windows](https://rubyinstaller.org/), then open PowerShell in this repository and run:

```powershell
gem install bundler
bundle install
bundle exec jekyll serve --baseurl= --livereload
```

Open the local URL printed by Jekyll, usually `http://127.0.0.1:4000`. The development server rebuilds the site when files change. Stop it with `Ctrl+C`.

To build without starting the server:

```powershell
bundle exec jekyll build
```
