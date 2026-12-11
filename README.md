# OSB Official Website

This is the official product website for **OSB (Operating System, made Basic)** — a 64-bit operating system exploration with multiplatform ambitions, microkernel architecture, and DOS-inspired design philosophy.

**Live site:** https://osb-foundation.github.io/osb.site/ (published via GitHub Pages)

## Quick Start

### Local Development

```bash
# Clone the repository
git clone https://github.com/osb-foundation/osb.site
cd osb.site

# Serve locally (any static server)
# Option 1: Python
python3 -m http.server 8000

# Option 2: Node.js
npx serve .

# Option 3: PHP
php -S localhost:8000

# Open http://localhost:8000
```

No build step required — this is a plain HTML/CSS/JS static site.

### Project Structure

```
osb.site/
├── index.html          # Main website page
├── styles.css          # Complete design system
├── main.js             # Interactive functionality
├── osb-logo.svg        # Official OSB logo
├── README.md           # This file
└── assets/             # Future: screenshots, diagrams, etc.
```

## Content Maintenance Guide

### Branding Assets

- **Logo:** `osb-logo.svg` — Official OSB lettermark (warm ivory `#EBE9DF` and orange `#DF8F4A` on transparent background). Preserve aspect ratio, transparency, and visual quality.
- **Colors:** Defined in `styles.css` `:root`:
  - `--accent: #38bdf8` (primary blue)
  - `--accent2: #818cf8` (secondary indigo)
  - `--orange: #df8f4a` (brand orange)
  - `--ivory: #ebe9df` (brand ivory)
  - `--bg: #0b1220` (dark navy background)

### Screenshots & Gallery

The gallery (section `#gallery`) uses structured placeholders. To add real captures:

1. Place optimized images (WebP/PNG, max 1600px wide) in `assets/gallery/`
2. Update `index.html` gallery items:
   ```html
   <figure class="gallery-item" role="listitem" data-caption="Description">
     <img src="assets/gallery/your-image.webp" alt="Descriptive alt text" class="gallery-image">
     <figcaption>Description</figcaption>
   </figure>
   ```
3. Keep placeholder structure for missing material — do not use stock imagery.

**Capture guidelines:**
- Boot screens: VGA text mode (serial mirror) and GFX mode (Bochs VBE)
- Shell: `SHELL.EXE` with line editing, history, completion visible
- Filesystem: `DIR` output showing ext4 mount `A:\OSB\...`
- XWin: Window manager with desktop, taskbar, icons
- OSLANG: Interpreter running sample code

### Features & Architecture Information

The features table (`#features`) and architecture notes (`#architecture`) are sourced from:
- `osb.kernel/ROADMAP.md` (authoritative roadmap)
- `osb.knowledge/knowledge/architecture/osb-architecture.md`
- `osb.knowledge/knowledge/projects/osb.kernel/`
- `osb.shell/docs/MIGRATION.md`
- `osbkt/docs/ABI.md`

**To update:**
1. Verify claims against the source documents above
2. Update status badges: `status-implemented`, `status-experimental`, `status-planned`
3. Keep reference links pointing to canonical GitHub URLs
4. Distinguish *implemented* from *planned* — never advertise roadmap items as released

### Architecture & Specification Links

Deep links in the architecture section point to `osb.knowledge` on GitHub
(`osb-foundation/osb.knowledge`), the canonical documentation source.

> **Access note:** `osb-foundation/osb.knowledge` is a private repository intended
> for internal contributors. Public users cannot browse its contents; the links
> above are the canonical source locations for internal reference and do not
> resolve to publicly accessible pages.

### Changelog & Milestones

- **Changelog:** Derived from repository commit histories and `osb.knowledge`
- **Milestones:** Derived from `osb.kernel/ROADMAP.md` (Fatia 1–8) and `osb.shell/docs/MIGRATION.md`
- Update the "Recent Updates" list in `#activity` after significant merges

### Releases & Downloads

Currently shows "No official release yet." When releases exist:

1. Add rows to the releases table in `#releases`:
   ```html
   <tr>
     <td>v0.1.0</td>
     <td>2026-XX-XX</td>
     <td>x86-64 (QEMU, bare metal)</td>
     <td><a href="...">osb-v0.1.0.iso</a></td>
     <td><a href="...">Notes</a></td>
     <td>SHA256: ...</td>
     <td><a href="...">Instructions</a></td>
   </tr>
   ```
2. Remove the "No releases published yet" placeholder row
3. Link to GitHub Releases page for artifacts and checksums

### Project Activity & Community

Links in `#activity`:
- Trello Board: https://trello.com/b/uzVFZWqw/osb (canonical roadmap)
- GitHub Organization: https://github.com/osb-foundation
- Repository list: Update when new repos are added to the organization

## GitHub Pages Configuration

1. Repository Settings → Pages
2. Source: "Deploy from a branch"
3. Branch: `main` (or `gh-pages` if using separate branch)
4. Folder: `/ (root)`
5. The site publishes at `https://osb-foundation.github.io/osb.site/`

Custom domain can be configured via `CNAME` file if needed.

## Accessibility & Quality Checklist

Before committing changes:

- [ ] Semantic HTML structure (headings, landmarks, lists, tables)
- [ ] Logical heading hierarchy (h1 → h2 → h3)
- [ ] All images have meaningful `alt` text
- [ ] Color contrast meets WCAG AA (test in both light/dark)
- [ ] Keyboard navigation works (tab order, focus visible)
- [ ] Reduced motion respected (`prefers-reduced-motion`)
- [ ] No horizontal overflow on mobile (320px+)
- [ ] Gallery works with keyboard and touch
- [ ] Lightbox traps focus and closes on Escape
- [ ] Links have `rel="noopener"` for external targets

## Validation Commands

```bash
# HTML validation (requires html-validate or similar)
npx html-validate index.html

# CSS validation (requires stylelint)
npx stylelint styles.css

# Accessibility (requires axe-core)
# Run in browser console: await axe.run()

# Link checking (requires lychee or similar)
npx lychee index.html
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-change`
3. Make changes following the maintenance guide above
4. Validate locally
5. Submit a pull request

## License

MIT License — see [LICENSE](LICENSE) (inherited from OSB Foundation).

---

*This website is part of the [OSB Foundation](https://github.com/osb-foundation) — Operating System, made Basic.*