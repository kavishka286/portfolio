# Portfolio development

This is the existing Next.js App Router portfolio. Node.js 22+ and npm are recommended.

```sh
npm ci
npm run typecheck
npm run build
npm start
```

The npm lockfile is authoritative. `vaul` was updated to a React 19-compatible release to fix the inherited peer dependency conflict. Existing reusable UI components and project assets are retained. Static content uses server components; navigation, theme selection and the email draft form are client components.

## Content and privacy

The project gallery data lives in `lib/projects.ts`. Its default All filter displays all 13 projects without collapsing older work. The 10 original gallery entries retain their exact source titles, descriptions, categories, badges, repository URLs and image assets; the existing RoadSafety research appears as IntelliX. LIS and Restaurant Management are separate additions. Restaurant Management and Online Food Ordering have distinct repositories. Original cover illustrations for the three featured projects are explicitly labeled as conceptual artwork rather than application screenshots.

Preserve original project assets and metadata when updating the gallery. No live-demo URLs existed in the original project list; only add a demo URL after verifying it.

- The Download CV link serves only `public/Kavishka_Senavirathna_Public_CV.pdf`. This two-page public copy permanently removes reference contacts. Never add the original private CV to this repository.
- The LIS case study contains only a high-level workflow and approved technical information. No private repository URL, patient data or source code is published.
- Contact uses `mailto:` to prepare an email in the visitor's mail application. It does not claim delivery or require credentials or a paid service.
- Research accuracy is an experimental accident-classification result, not a deployment claim.
- Public repository evidence supports MongoDB in the Restaurant and Fabric projects.

## Deployment

Existing Vercel project: `portfolio-w89k` in `kavishka286s-projects`. Application root: `kavishka-portfolio`. Production branch: `main`. Push the dedicated enhancement branch for a Preview deployment. Do not merge or promote until the owner approves the completed preview. Existing domains, environment variables and project configuration must remain unchanged.

Preview builds request no indexing; production uses the existing canonical URL, sitemap and robots route.
