# nwsitetest — Service Pages Structure

Drop the `services/` directory into your local repository root:

```text
nwsitetest/
├── _config.yml
├── _layouts/
├── _includes/
├── _projects/
├── assets/
├── services/
│   ├── regional-sustainability-context.md
│   └── rainwater-low-energy-irrigation.md
├── about.md
└── index.md
```

## Notes on Permalinks & Links
- Each service Markdown file includes an explicit `permalink:` under `/services/<slug>/` so Jekyll renders clean URLs under `/nwsitetest/services/<slug>/` when built with `--baseurl "/nwsitetest"`.
- Internal links use Jekyll's `relative_url` filter (`{{ "/projects/" | relative_url }}` and `{{ "/about/" | relative_url }}`) rather than hardcoded `/nwsitetest/...` paths.
- Check `_layouts/page.html` to confirm whether `eyebrow` and `subtitle` are rendered or if your layout uses different variable names.
