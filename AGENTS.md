
<!-- END:nextjs-agent-rules -->

## لغتي Project Conventions

- Keep the Next.js application under `src`
- Put all TypeScript type and interface declarations in `src/types`
- Keep structured product, page, and contact data in `src/data`, with one file per data domain
- Put each React component in its own file under `src/components`; keep components focused and follow React composition principles
- Write Arabic UI copy without diacritics or a full stop at the end of a line
- Use masculine imperative forms in Arabic UI copy; do not address users with feminine imperatives
- Define every UI color as a CSS custom property in `src/app/globals.css`; use those variables in components and styles
- Use `lucide-react` for interface icons, including arrows; avoid text arrow glyphs
- Render Saudi Riyal prices through `RiyalPrice` using the readable `ر.س` label
- Keep temporary product and contact information clearly documented as unapproved mock data
