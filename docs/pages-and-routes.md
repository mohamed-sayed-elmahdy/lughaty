
# Pages and Routes

## 1. Overview

This document defines the main pages and user-facing sections required for the educational platform.

The page inventory is organized into:

- Marketing.
- Authentication.
- Account Management.
- Products.
- Payments.
- Parent Dashboard.
- Learning Experience.
- Administration.
- Legal.
- System Pages.

Not every item must be implemented as a separate route. Some may be sections, tabs, dialogs, or UI states within existing pages.

## 2. Marketing Pages

| Page | Priority | Description |
|---|---|---|
| Home | Required | Main public landing page. |
| About | Optional | Information about the platform. |
| Contact | Recommended | Contact information and communication options. |
| FAQ | Optional | Answers to common questions. |
| Free Game Preview | Planned | Temporary preview page at `/games/free-demo`; playable game content is not implemented yet. |

## 3. Authentication Pages

| Page | Priority | Description |
|---|---|---|
| Registration | Required | Parent account registration. |
| Email Verification | Required | Email OTP verification. |
| Login | Required | Parent authentication. |
| Forgot Password | Required | Password recovery. |

Authentication is organized in its own Next.js route group, `(auth)`. Route groups do not appear in the URL. The current authentication routes are:

- `/login`
- `/signup`
- `/verify-email`
- `/forgot-password`

Authentication entry points are available in the public header and footer, with additional sign-in and account-creation links on Product Details pages. The forms are visual previews only: they do not send email or authenticate users until an authentication service is connected.

## 4. Account Management

| Page | Priority | Description |
|---|---|---|
| Profile / Account Settings | Required | Manage parent account information. |

The parent account is the primary account used for purchases and platform management.

Parent-only pages belong in the `(parent)` route group and must use its dedicated layout. Account settings remain a private parent feature and are deferred until the parent account model is defined; they must not be exposed as a public page.

## 5. Product Pages

| Page | Priority | Description |
|---|---|---|
| Products Listing | Required | Display available educational products. |
| Product Details | Required | Public catalog route (for example, `/products/{productId}`) showing product information, included games, and booklet information without sign-in. |

## 6. Payment Pages

| Page | Priority | Description |
|---|---|---|
| Checkout | Required | Purchase a product; requires a signed-in parent. |
| Payment Result | Required | Display payment success, failure, or pending status. |

A separate Purchase Confirmation page is not necessary if it duplicates the Payment Result experience.

## 7. Parent Dashboard Pages

| Page / Section | Priority | Description |
|---|---|---|
| Dashboard Overview | Required | Purchased product cards, subscription summaries, and product-level progress. |
| Product Details | Required | Parent-only route (for example, `/dashboard/products/{productId}`) showing purchase status, games, progress, downloadable PDFs, and printed-copy ordering. It reuses the Product Details experience but requires authentication. |
| Game Details | Required | Parent-only game information, progress, and stages; requires authentication and a valid product entitlement. |

## 8. Game Page

The Game Details page also serves as the learning page for that game.

It should display:

- Game information.
- The complete stage list.
- Completed, available, and locked stage states.
- Details for the current or next available stage.
- An inline or embedded gameplay area for the selected available stage.

There is no separate Game Player page and no separate stage-completion or subscription-expired page.

## 9. System Pages

| Page | Priority | Description |
|---|---|---|
| 404 Page | Required | Handle unavailable pages and routes. |
| Access Denied | Required | Shared platform-wide page for authenticated users who are not authorized to access a resource. |

The shared `/access-denied` page is not part of the parent or admin layout and can be displayed to any visitor who is not authorized for a resource. It does not replace authentication redirects: a visitor who is not signed in and opens a protected parent route should be sent to Sign In or Sign Up, preserving the intended destination. After authentication, product entitlement is checked before showing protected purchased content. A signed-in parent without an entitlement should be returned to the public product details/purchase flow. Use the shared Access Denied page for other authorization failures; do not create a game-specific page.

## 13. Next.js Route Groups and Layouts

The application uses separate route groups so each experience can have its own layout without changing public URLs:

- `(public)`: Home, Contact, and public Product Details pages, using the public site header and footer.
- `(auth)`: Parent registration, login, email verification, and account recovery, using a focused authentication layout.
- `(parent)`: Authenticated parent pages, using a dedicated parent layout. Account settings are deferred until the account model is defined.
- `(admin)`: Admin login and dashboard routes, using a separate administration layout.
- `/access-denied`: A shared authorization page outside the public, parent, and admin layouts.

The root layout is limited to document metadata, Arabic RTL setup, and global styles. It must not impose an experience-specific header, footer, or page design.

Subscription expiration should be communicated within the relevant product or game experience with the appropriate renewal action; it does not require a separate page. Study booklets are product files shown within Product Details, not a separate page; parents can download PDFs or order printed copies.

## 10. Admin Pages

| Page | Priority | Description |
|---|---|---|
| Admin Login | Required | Separate administrator authentication. |
| Admin Dashboard | Required | Administrative overview. |
| Products Management | Required | Create, edit, organize, and publish products. |
| Games Management | Required | Manage games associated with products. |
| Stages / Game Content Management | Required | Manage stages, their order, and availability. |
| Study Booklets Management | Required | Upload and manage PDF study booklets. |
| Users Management | Required | Manage parent accounts. |
| Purchases & Subscriptions Management | Required | Manage purchase and entitlement records. |

## 11. Legal Pages

| Page | Priority | Description |
|---|---|---|
| Privacy Policy | Required | Explain data collection and privacy practices. |
| Terms & Conditions | Required | Define platform usage and commercial terms. |

## 12. Page Organization Principles

- Keep the parent experience separate from the administrative experience.
- Parent account pages must not expose administrative functionality.
- Admin pages must be protected by appropriate authorization.
- Product Details must display games belonging to that product.
- Game Details must display stages belonging to that game.
- Progress information must follow the rules defined in `learning-progress-and-game-rules.md`.
- Some page inventory items may be implemented as sections or UI states rather than separate routes.
