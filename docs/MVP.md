# Minimum Viable Product (MVP) Requirements

## 1. MVP Overview

The initial release is expected to launch with four educational products:

1. Grade 1 - Term 1
2. Grade 1 - Term 2
3. Grade 2 - Term 1
4. Grade 2 - Term 2

The initial catalog is limited, but the platform must be designed to support additional grades, terms, products, games, stages, and future content. The MVP must allow parents to purchase products, access learning content, monitor progress, and manage the platform's commercial and content records.

## 2. Functional Requirements

### 2.1 Authentication and Accounts

- Parent registration, login, and logout.
- Email OTP verification.
- Forgot-password and account recovery.
- Parent profile and account settings.
- Purchases remain linked to the verified parent email.
- Changing the email associated with purchases or transferring access must not be a casual self-service action.

### 2.2 Products

- Organize products by grade level and academic term.
- Show product listing and product details.
- Allow public access to product details without requiring an account.
- Publish or hide products through the admin workflow.
- Include grade, term, price, subscription duration, and associated games for each product.
- Support multiple games within one product.
- Support repurchasing a product after its subscription expires.

### 2.3 Payments and Subscriptions

- Integrate one payment gateway in the initial release.
- Create a purchase transaction linked to the parent account and product.
- Verify a successful payment before activating an entitlement.
- Handle failed and cancelled payments.
- Record each initiated payment attempt and its final status for support, reconciliation, and audit purposes.
- Do not store sensitive payment credentials; the payment provider handles those details.
- Keep purchase and entitlement records separate.
- Create or activate an entitlement only after verified successful payment.
- Prevent duplicate entitlement activation from repeated payment notifications.
- Start an entitlement's subscription duration after successful payment confirmation.
- Give each product an independent entitlement and expiration date.
- Expiration of one product must not affect other active products.

### 2.4 Entitlements and Access Control

- Server-side subscription checks are mandatory.
- Keep public catalog and Product Details information accessible without sign-in.
- Restrict purchased product content, games, stages, and private files to a signed-in parent with a valid entitlement.
- Redirect unauthenticated visitors who open parent-only routes to Sign In or Sign Up, then return them to the intended destination.
- For a signed-in parent without an entitlement, show public product information and the purchase flow without granting protected access.
- Support multiple independent subscriptions under one account.
- Enforce separate access checks for each product.
- Apply subscription-expiration rules for stage access after the decision recorded in `need-decisions.md`.

### 2.5 Parent Dashboard

- Dashboard overview.
- Purchased products.
- Subscription status and expiration date for each product.
- Product-level and game-level learning progress.
- Renewal prompts for expired products.
- Access to active games and product-specific downloadable PDF study booklets.

### 2.6 Learning Content and Progress

- Display games organized under products.
- Launch only games covered by a valid entitlement.
- Divide games into stages.
- Display stage lists and current status.
- Unlock stages sequentially according to game rules.
- Allow reopening any previously unlocked stage, whether completed or unfinished.
- Keep a stage locked until the preceding stage is completed; completing a stage unlocks the next one.
- Save which stages have been unlocked and completed.
- Track progress independently for each game and aggregate progress at product level.
- Load only images, audio, and files required for the current stage whenever possible.
- Keep gameplay usable on mobile phones and mid-range devices.
- Additional progress-tracking decisions are listed in `need-decisions.md`.

### 2.7 Study Booklets and PDFs

- Associate downloadable PDF study booklets with products.
- Show the product's booklets within its Product Details page; booklets are not a separate page.
- Allow the parent to download product-specific PDF booklets when the product entitlement permits access.
- Allow the parent to order printed copies from the product's booklet section.
- Keep PDF files reasonably small for mobile downloads.
- Preserve clear Arabic letters, correct shaping, clear diacritics, embedded Arabic fonts when needed, and print quality.
- Define pricing, delivery, and fulfillment for printed booklet copies as recorded in `need-decisions.md`.

### 2.8 Admin Dashboard

- Separate admin login and authorization.
- Dashboard overview.
- Product management.
- Game and stage management.
- Study booklet management.
- User account management.
- Purchase and subscription management.
- Add and edit products.
- Link games and stages to products.
- Upload images, audio, and PDF files.
- Review purchases, payment statuses, entitlements, and subscription access.

The admin workflow is required for ongoing content updates. If content is prepared once by the development team, simpler management tools may be sufficient for the initial release.

## 3. Required Pages

### Marketing and Legal Pages

- Home
- About (optional)
- Contact
- Privacy Policy
- Terms and Conditions

### Authentication and Account Pages

- Registration
- Email verification
- Login
- Forgot password
- Profile and account settings

### Product and Purchase Pages

- Products listing
- Public Product Details
- Checkout
- Payment success
- Payment failure or cancellation

### Parent Dashboard Pages

- Dashboard Home displaying the parent's purchased products
- Parent-only Product Details displaying purchase status, games, progress, downloadable PDFs, and printed-copy ordering
- Game Details displaying game information, progress, the complete stage list, and embedded gameplay

Public Product Details pages can be viewed without signing in. Opening a parent-only product or game route without a signed-in session redirects to Sign In or Sign Up and returns the parent to the intended destination after authentication. Entitlement is checked before purchased content is shown. There is no game-specific Access Denied page.

### System Pages

- 404
- Shared Access Denied page for signed-in users who are not authorized to access a resource

## 4. Responsive and Performance Requirements

The platform must support mobile phones, tablets, laptops, and desktop screens. All major pages must be responsive, and the learning experience must remain usable on mid-range mobile devices.

- Optimize image and audio file sizes.
- Use lazy loading for content that is not immediately required.
- Split and load game files only when needed.
- Use CDNs and caching where appropriate.
- Keep navigation between stages smooth.
- Test the initial load, product navigation, game access, stage navigation, study booklet downloads, and general usability on a mid-range mobile phone using cellular data.

## 5. Subscription and Expiration Rules

- Subscription duration begins after successful payment confirmation.
- Each product has an independent entitlement and expiration date.
- Expiration of one product does not affect other active products.
- Apply the subscription-expiration rules once the decisions in `need-decisions.md` are finalized.

## 6. Deferred Features

The following features are not confirmed MVP requirements and must be deferred unless explicitly approved:

- Offline gameplay
- Multiple payment gateways
- Advanced analytics
- Advanced parent reports
- Badges
- Leaderboards
- Advanced gamification
- Advanced notifications
- Detailed answer history
- Detailed score history
- Complex device restrictions
- Multilingual support beyond the initial launch requirements

## 7. Pending Decisions

Unresolved business decisions are tracked in `need-decisions.md`. Do not implement behavior that depends on them until they are confirmed.

## 8. Suggested Implementation Order

1. Project foundation: project setup, database, backend, and frontend.
2. Authentication: parent accounts and email verification.
3. Products: grades, terms, and product catalog.
4. Purchases and payments: checkout and payment confirmation.
5. Entitlements: subscription validity and access control.
6. Parent dashboard: purchased products and their games.
7. Game integration: linking games to products and securing access.
8. Game progress: saving progress and resume behavior.
9. Product booklets: PDF management and downloads.
10. Admin: managing products, content, users, purchases, and subscriptions.
11. Optimization and testing: performance, security, responsive behavior, and real-device testing.

## 9. MVP Completion Criteria

The MVP is functionally ready when:

1. Parents can register, verify their email, and log in.
2. Parents can purchase educational products.
3. Verified payments create the correct entitlements.
4. Parents can view their purchased products and progress.
5. Users can access eligible games.
6. Each game tracks progress independently.
7. Product progress aggregates progress across its games and stages.
8. Stages unlock sequentially.
9. Completed stages are saved.
10. Unlocked and completed stage progress persists across sessions.
11. Previously unlocked stages can be reopened, and a new stage unlocks only after the preceding stage is completed.
12. Subscription access follows the decisions recorded in `need-decisions.md`.
13. Product-specific PDF booklets can be managed and downloaded.
14. Administrators can manage products, games, stages, booklets, users, purchases, and subscriptions.
15. The platform works responsively across mobile, tablet, laptop, and desktop screens.
16. Performance has been tested on a mid-range mobile device using cellular data.
17. Access control is enforced on the server side.
