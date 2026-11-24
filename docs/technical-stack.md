# Recommended Technical Stack

## Recommendation Objective

Recommend a scalable technical foundation that supports fast loading on mobile devices and limits the amount of data users need to download over weak connections

This is a proposal for review, not a final decision or a guarantee of a particular speed before the platform is built and measured

## Summary

| Area | Recommended technology | Rationale |
|---|---|---|
| Platform interface and web application | Next.js with React and TypeScript | Supports the public website, parent experience, and admin dashboard in one application, with server-side rendering that can reduce JavaScript sent to the browser |
| Application hosting and deployment | Vercel | Integrates with Next.js and provides a global content delivery network for files and cacheable pages |
| Database | PostgreSQL hosted through Supabase | A relational database suited to the relationships among accounts, products, purchases, entitlements, games, and stages, with transactions and constraints that help protect data integrity |
| Authentication | Supabase Auth using email one-time passwords | Supports parent registration and email ownership verification using a one-time code |
| Learning files | Supabase Storage with private files and temporary links | Keeps game files and study booklets off public URLs and allows access after checking the user's authorization |
| Payment processing | One gateway to be selected by the client | The payment provider and target country remain open decisions in `need-decisions.md` |
| Game runtime technology | To be selected after reviewing the existing game files | A game engine cannot be selected reliably without knowing the current game formats, requirements, and target devices |

## How This Recommendation Supports Performance

- Render public product listings and product details on the server, caching public copies where appropriate
- Keep browser-side interactive components limited to areas that need actual interaction, such as gameplay
- Send only the current stage's data and files when gameplay starts instead of downloading the entire game
- Deliver images sized for each device using compression and modern image formats
- Load audio and next-stage files only when needed rather than preloading everything on a weak connection
- Distribute public files through a content delivery network without treating private files as public cacheable assets
- Use pagination or progressive loading for content lists as they grow
- Review database queries and add indexes based on actual access patterns

These approaches reduce data transfer and browser workload, but do not by themselves prove that the platform is fast. Performance must be measured with real content on mid-range phones and slow mobile connections before launch

## Application Architecture

### One Well-Organized Application

Start with one application organized into clear areas: public website, parent accounts, products, purchases, access permissions, game progress, and admin dashboard

This is simpler than starting with separate services and still allows specific parts to be separated later if usage volume or operational requirements justify it

### Database

Use PostgreSQL to store account, product, purchase, payment, entitlement, game, stage, and progress data

Manage database changes through migration files kept with the project, and add indexes for frequently queried data

### Files

Store game files and study booklets in file storage separate from the database

Only public files should be served through public cacheable URLs; files for purchased content should be stored in a private area

Before issuing a temporary link to a private file, the server must check the parent's account and entitlement for the requested product and stage

### Payments

Create a separate payment-attempt record when checkout starts. Do not grant product access based only on a success page displayed in the browser

The server must verify payment notifications and handle repeated notifications without activating an entitlement more than once

The platform must not store card numbers or security codes

## Security and Access Controls

- Check authentication and entitlement on the server for every request to protected content
- Apply database and storage access policies; hiding a button or page is not sufficient protection
- Never expose admin keys or payment secrets in browser code
- Do not publish permanent direct links to private game files or study booklets
- Use temporary links for private files only after authorization checks
- Separate parent account permissions from platform administrator permissions
- Review backups, error monitoring, and rate limits before launch

## Decisions This Recommendation Does Not Resolve

- Select the payment gateway and target country based on provider availability and business needs
- Select the email provider for verification codes; Supabase documentation recommends configuring a dedicated SMTP service for production instead of relying on the default setup
- Select the database and service hosting region after checking latency and the client's data-location requirements
- Select the game engine after reviewing the existing games; there is not enough information here to establish that a specific engine is suitable
- Resolve the business decisions in `need-decisions.md` before implementing the features that depend on them

## What to Validate Before Final Approval

1. Review the existing game files and determine their runtime requirements and file sizes
2. Estimate expected usage and the number of concurrent users at launch
3. Confirm the client's data hosting location requirements
4. Compare payment gateways available in the target country and their terms
5. Build a prototype and measure loading on a mid-range phone over a slow connection
6. Test access policies, duplicate payment notifications, and private file downloads

## Confidence Level

- High: A relational database such as PostgreSQL fits the required relationships and transactions; server rendering, limiting JavaScript, and loading stage files on demand can reduce initial loading work
- Medium to high: Next.js, Supabase, and Vercel are a practical combination for a scalable first release, while region, plan, cost, and expected workload still need validation
- Undetermined: Payment gateway, hosting region, email provider, and game engine, because there is not enough information to make a reliable specific choice

No stack can guarantee that the platform will be very fast on every device or network. Actual speed depends on content design, game file sizes, network quality, hosting region, caching, and measured results

## Official Sources

Official product documentation was reviewed on November 22, 2026

- [Next.js — Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js — Image Optimization](https://nextjs.org/docs/app/getting-started/images)
- [Next.js — App Router, navigation, and caching overview](https://nextjs.org/docs/app/getting-started)
- [PostgreSQL — Features, reliability, and scalability](https://www.postgresql.org/about/)
- [Supabase — Passwordless email authentication](https://supabase.com/docs/guides/auth/auth-email-passwordless)
- [Supabase — Storage access control](https://supabase.com/docs/guides/storage/security/access-control)
- [Supabase — Serving private files and temporary links](https://supabase.com/docs/guides/storage/serving/downloads)
- [Supabase — Production, performance, email, and backups](https://supabase.com/docs/guides/deployment/going-into-prod)
- [Supabase — Database connection methods and pooling](https://supabase.com/docs/guides/database/connecting-to-postgres)
- [Vercel — Content Delivery Network](https://vercel.com/docs/cdn)

## What Each Technology Does

This section explains the proposed stack in simple terms. It describes the role of each technology in this project, not every feature the technology can provide.

### Next.js

Next.js is the main application framework. We use it to build the website pages and to run trusted application code on the server.

The server side handles tasks such as checking a parent's access before showing a purchased product, processing requests, and receiving payment notifications. We can use Server Actions for actions initiated inside the website, and Route Handlers when an explicit API endpoint is needed, such as a payment webhook.

### React

React is the user-interface library used by Next.js. It helps build the screens and interactive elements, such as product cards, forms, stage lists, and game controls.

### TypeScript

TypeScript adds type checks to JavaScript. It helps catch certain mistakes while writing code and makes data shapes and function inputs clearer as the project grows.

### Tailwind CSS

Tailwind CSS is used to style the interface. It provides utility classes for layout, colors, spacing, and responsive design, helping us build consistent screens for phones, tablets, and computers.

### Vercel

Vercel hosts and publishes the Next.js application. It also provides a content delivery network for supported content, which can help deliver pages and public files from locations closer to users.

### Supabase

Supabase is the managed backend platform for this project. We propose using its PostgreSQL database, authentication, and file storage services. It reduces the need to set up and maintain those services ourselves, while the application's business rules remain in our code.

### PostgreSQL

PostgreSQL is the database that stores structured information, including parent accounts, products, purchases, payment status, access rights, games, stages, and learning progress.

### Supabase Auth

Supabase Auth manages account registration, sign-in, and email verification. The proposed sign-in method is a one-time code sent to the parent's email.

### Supabase Storage

Supabase Storage stores files such as game assets and study booklets. Public information can use public files where appropriate. Purchased content should use private storage, and the server should check access before issuing a temporary file link.

### Payment Provider

The payment provider processes the parent's payment. The platform records the payment attempt and verifies the provider's confirmation on the server before granting access. The provider has not been selected yet.

### Game Runtime

The game runtime is the technology that runs the educational games in the browser. It has not been selected because the existing game files and their requirements must be reviewed first.

### How the Parts Work Together

The parent uses the Next.js website, whose screens are built with React and styled with Tailwind CSS. TypeScript helps keep the application code clearer and catch type-related mistakes.

Vercel hosts the application. Next.js server code checks requests and applies the platform's business rules. It communicates with Supabase services: PostgreSQL for application data, Supabase Auth for accounts, and Supabase Storage for files. The selected payment provider processes payments and sends confirmations to the application server.
