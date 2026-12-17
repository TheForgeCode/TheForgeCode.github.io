# Faizan Chaudhry | Portfolio

An interactive portfolio of my computer science projects and academic research at IIIT Delhi.

The site combines a procedural interactive contour background, scroll-driven motion, a circular section navigator, large project showcases, light/dark themes and individual case studies. It is built with Next.js and TypeScript and exported as a static website for GitHub Pages.

## Projects

| Project | Source | Demo |
| :--- | :--- | :--- |
| RVision | [GitHub](https://github.com/TheForgeCode/riscv-assembler-simulator) | [Live](https://theforgecode.github.io/riscv-assembler-simulator/) |
| AirPointer | [GitHub](https://github.com/TheForgeCode/airpointer) | [Live](https://theforgecode.github.io/airpointer/) |
| Phase-Based Speaker Verification | [GitHub](https://github.com/TheForgeCode/gmm-ubm-speaker-verification) | |
| Network Traffic Analysis Toolkit | [GitHub](https://github.com/TheForgeCode/network-traffic-analyzer) | |
| RailBook | [GitHub](https://github.com/TheForgeCode/RailBook) | |
| University ERP System | [GitHub](https://github.com/TheForgeCode/university-erp-system) | |

## Preview

The release ZIP includes the static export in `out/`. No Node.js installation is required to preview that export.

```bash
python3 -m http.server 8000 --directory out
```

Visit <http://localhost:8000>. The hero uses Canvas 2D, so WebGL is not required. If Canvas is unavailable, the typography and subtle CSS grid remain visible.

## Develop locally

Node.js 24 and pnpm are recommended. The original dependency versions and lockfile are retained.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Visit <http://localhost:3000>.

```bash
pnpm build
python3 -m http.server 8000 --directory out
```

No backend, API key, CDN, paid hosting, remote models or third-party runtime service is required.

## Deploy on GitHub Pages

1. Create the public repository **TheForgeCode.github.io**. Do not overwrite the existing **TheForgeCode** profile repository.
2. Extract the ZIP and commit the source files at the repository root, including `.github/workflows/deploy.yml`.
3. In Settings > Pages, set Source to GitHub Actions.
4. Run the included deploy workflow or push to `main`. When deployment succeeds, visit <https://theforgecode.github.io/>.
5. Optionally copy the suggested profile README from `docs/GITHUB-PROFILE-README.md` into the separate profile repository.

The supplied build targets a user site at the domain root. For a project repository subpath, configure the Next.js basePath and adjust root-relative asset paths. Do not commit `node_modules`, `.next` or generated `out`; the workflow builds the export.

## Update content

| Path | Purpose |
| :--- | :--- |
| `lib/content/projects/index.ts` | Add a project object; the home exhibition and project route generate automatically |
| `lib/content/person.ts` | Profile, contacts, research, optional CV, paper and poster URLs |
| `lib/content/skills.ts` | Skills and technology marquee |
| `components/home/about-section.tsx` | Coursework, education and affiliations |
| `public/projects/` | Authentic screenshots |
| `app/globals.css` | Theme, responsive layout and animation |
| `lib/scene/field.mjs` | Pure parametric contour geometry |
| `components/visuals/contour-background.tsx` | High-DPI Canvas rendering, pointer interaction and lifecycle |
| `components/interaction/` | Original scroll dial, target frame and progressive reveals |

Empty document URLs are hidden. To publish a CV, place it at `public/resume.pdf` and set the view and download URLs in `person.ts`. Use the same approach for the paper and poster, after confirming that the documents may be public.

## Interaction design

The original section dial, mobile section navigator, pointer/focus brackets, pausable marquee and entrance effects have been retained. The contour field is composed of original parametric curves. Nearby lines react to pointer movement; ambient movement is gentle. The renderer adapts to screen density up to 3x, stops when offscreen or the document is hidden, provides a pause control and respects reduced-motion preferences. All links and text remain ordinary accessible HTML.

Design references: Maxime Heckel (https://maximeheckel.com/) for graphics experiments, Aristide Benoist (https://aristidebenoist.com/) for motion and editorial typography, and Brittany Chiang (https://brittanychiang.com/) for accessible content hierarchy. The contour geometry and implementation are original; no portfolio code, graphics, or layouts were copied.

## Image and content provenance

RVision screenshots originate from the supplied RVision-Dual-Theme-UI package. AirPointer screenshots originate from the supplied AirPointer-Precision-Optical package and depict an earlier browser demo with a disabled webcam. The homepage image is a crop. These are not fresh screenshots of current deployments. Other projects use labelled technical illustrations, not fabricated application screenshots. The original packages, provided CV and repository documentation informed the project descriptions.

The research is an unpublished course study. Paper and poster links are blank until supplied.

## Third-party notices

- IBM Plex Sans and Space Grotesk: locally hosted font files, with their OFL notices under `public/fonts/`.
- React, Next.js, Tailwind CSS and Lucide: dependencies managed by the lockfile.

## Contact

[GitHub](https://github.com/TheForgeCode) · [LinkedIn](https://www.linkedin.com/in/faizan-chaudhry-cs/) · [University email](mailto:faizan24211@iiitd.ac.in)
