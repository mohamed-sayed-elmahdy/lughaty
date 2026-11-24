# Educational Games Platform with Email-Based Access Control & Time-Limited Purchases

## 1. Project Description

The platform is an educational system designed for children. It provides interactive educational games organized by school grade and academic term.

Parents can register, purchase educational products, access eligible learning content, and monitor learning progress.

The platform also provides an administrative interface for managing educational content and commercial operations.

## Unique Value Proposition

The platform's intended unique value proposition is to turn concepts from the official Saudi curriculum into playful, art-informed educational games and activities, rather than relying on traditional instruction. Learning products are organized by grade and academic term, with sequential stages and parent-visible progress.

## 2. Goals 
Key objectives: 
- An intuitive experience suitable for both children and parents. 
- Quick and seamless unlocking of games and navigation between levels. 
- Content protection, with access linked to paid subscriptions. 
- Efficient performance on mid-range mobile devices and over slow internet connections
- The platform must be responsive and function properly across various screen sizes, including mobile devices, tablets, and laptops


## 3. Business Logic

The platform sells educational products based on:

- School Grade.
- Academic Term.
- Subscription Duration.

A product represents a specific educational package.

For example:

- Grade 1 — Term 1.
- Grade 1 — Term 2.
- Grade 2 — Term 1.
- Grade 2 — Term 2.

Each product can contain multiple educational games.

Each game consists of multiple stages.

The system must support adding more grades, terms, products, games, and stages in the future without requiring a separate implementation for each one.


Each purchase is independent and grants the parent account access to one product for its defined subscription period. Each entitlement is checked separately, so expiration of one product does not affect other active products.

The initial launch catalog consists of:

- Grade 1 - Term 1
- Grade 1 - Term 2
- Grade 2 - Term 1
- Grade 2 - Term 2

Public Product Details pages are accessible without signing in and show published product information. Opening a parent-only route without a signed-in session redirects the visitor to Sign In or Sign Up, then returns them to the intended destination. A signed-in parent without an entitlement can view public product information and the purchase action but cannot access protected games, stages, or files.

Access to purchased content and private assets must be checked by the backend for each protected operation.

Very important: The frontend is not responsible for protecting games, products, and content
frontend is only An additional layer of protection, not a primary one


For example, if you do this:

if (hasPurchased) {
  showGame();
}


That is not security

Because anyone can bypass the condition and try to access the game URL or call the API directly

Verification must take place on the backend for every sensitive operation



Visitor opens a public Product Details URL
        |
        v
Show published product information without sign-in

Parent opens a protected product/game route
        |
        v
Check Authentication
   |                 |
Signed in         Not signed in
   |                 |
   v                 v
Check Entitlement   Sign In / Sign Up
   |                 |
   |                 v
   |            Return to intended route
   |
   +----+------------------+
   |                       |
Valid entitlement     No entitlement
   |                       |
   v                       v
Check Stage Access   Show public product details
   |                 and purchase action
   v
Load authorized game assets



If game files are hosted on public storage with static links, someone could share the file link and bypass the purchase system.

The solution:
- Use private object storage.
- Use short-lived signed URLs.
- Verify authorization before generating any links.
- Do not include links to private files within public JavaScript files


Saving unlocked and completed stages allows the learner to return to any previously unlocked stage later. Saving detailed in-stage state is not assumed and is listed in `need-decisions.md`.

## 4. Parent Account

The parent or guardian owns the main platform account.

The parent is responsible for:

- Registering and logging in.
- Purchasing educational products.
- Accessing purchased products.
- Monitoring learning progress.



## 5. Purchase and Subscription Model

Parents purchase products using their main account.

Each initiated checkout creates a purchase/payment-attempt record. A verified successful payment grants an associated entitlement; failed or cancelled attempts do not grant access.

An entitlement represents the parent's right to access a specific product for a defined period.

The relationship is:

Parent Account
→ Purchases
→ Entitlements
→ Product Access

### Important Requirements

- A parent can purchase multiple products using the same account.
- Each product has its own subscription period.
- Each entitlement has its own start date and expiration date.
- One expired product must not affect other active products.
- A parent may purchase products from different grades and terms.
- Access must only be granted to products covered by valid entitlements.

### Subscription Start Date

The subscription duration starts after successful payment confirmation.

It does not start when the child first opens a game.

### Repurchasing Products

A parent may purchase the same product again after its subscription expires.

The new purchase creates a new subscription entitlement.

Apply the active-subscription repurchase policy after the decision recorded in `need-decisions.md` is finalized.



## 6. Functional Requirements

The system is divided into independent modules, each with a clearly defined responsibility.

| Module | Responsibility |
|---|---|
| **Authentication** | Verify the parent's identity and email ownership using OTP. Link purchases to the verified email address. |
| **Products** | Manage educational products by grade and term, including their games, study booklets, and learning content. |
| **Purchases** | Record purchases and associate each transaction with the user and product. |
| **Payment Processing** | Integrate with a payment gateway, process payment results, and confirm purchases after successful payment verification. |
| **Entitlements** | Manage access permissions granted by purchases, with independent start and expiration dates for each product. |
| **Game Access** | Verify authentication and product entitlement on the server before opening protected games, stages, or assets. Stage access after subscription expiration follows `need-decisions.md`. |
| **Game Progress** | Track unlocked and completed stages for the parent account. Previously unlocked stages can be reopened, whether completed or unfinished. |
| **Game Asset Loading** | Load only the assets required for the current stage, especially images and audio, to reduce loading time and improve performance on mid-range devices and slow mobile connections. |
| **Study Booklet Delivery** | Provide product-specific downloadable PDF study booklets optimized for mobile while preserving Arabic text for clear printing. Printed booklet ordering is subject to `need-decisions.md`. |
| **Offline Mode** | Not included in the MVP. |

### Implementation Scope Clarifications

1. **Game Asset Loading ≠ Game Download:** The requirement is to load only the assets needed for the current stage, not download the entire game.
2. **Game Asset Loading ≠ Offline Mode:** Loading assets during gameplay does not imply offline functionality. Offline support must not be assumed.
3. **Game Progress:** Stage unlocks, completed stages, and reopening previously unlocked stages are MVP requirements. Saving answers, scores, attempts, detailed in-stage state, and real-time cross-device synchronization are pending decisions in `need-decisions.md`.
4. **Payment Processing:** The MVP uses one payment gateway. The provider and target country are pending decisions in `need-decisions.md`.
5. **Offline Mode:** Offline gameplay is not included in the MVP.



## 7. Product Requirements

The educational content hierarchy is:

Product
→ Games
→ Stages

Example:

Grade 1 — Term 1
- English Letters game
  - Stage 1
  - Stage 2
  - Stage 3
- Math Counting game
  - Stage 1
  - Stage 2
- Arabic Letters game
  - Stage 1
  - Stage 2

A product may contain any number of games, and each game may contain any number of stages.

each product is a term content for a specific grade, with a specific set of games, study booklets, and learning content. Each product has a unique identifier and associated metadata

each product has a defined validity period, which is independent of other products purchased by the same user (Subscription Duration)

For example: 

Product 
  |
  ├── Grade: First Primary 
  ├── Term: First Term
  ├── Duration: Configured for the product
  ├── Games: First Term Games
  └── Product Study Booklets: downloadable PDFs and printed-copy ordering


- It is important here to distinguish between the product and the game
- The product is what the mother buys, and the game is the content that the product unlocks

- In the future, it might be possible for a single product to open multiple games or workbooks; the design must allow for this



## 8. database design
Based on the client's requirements, I propose the following initial design using PostgreSQL:
| Table | Key Fields |
|---|---|
| users | id, email, email_verified_at |
| products | id, grade_id, term_id, duration |
| grades | id, name |
| terms | id, name |
| purchases | id, user_id, product_id, status |
| entitlements | id, purchase_id, user_id, starts_at, expires_at |
| payments | id, purchase_id, provider_transaction_id, status |
| games | id, product_id, title |
| stages | id, game_id, order |
| game_progress | id, user_id, stage_id, unlocked_at, completed_at |
| assets | id, game_id, file_path, file_type |
| study_booklets | id, product_id, file_path, file_size |

Why separate 'Purchases' from 'Entitlements'?

The purchase/payment lifecycle and access rights are separate concerns. Create a purchase/payment-attempt record when checkout is initiated, then update it as the provider reports pending, successful, failed, or cancelled status. This gives the platform an auditable record of initiated attempts and supports reconciliation and customer support. Create or activate an entitlement only after verifying successful payment; failed or cancelled attempts must not grant access.

Do not store card numbers, security codes, or other sensitive payment credentials. The payment provider handles those details.

Additionally, you must ensure that an entitlement is not created more than once, even if a payment webhook is received multiple times.




## 9. Game Requirements
Performance Requirements and Game File Loading
The client isn’t just asking for a fast website.

She is looking for a specific experience:

A mother clicks the link, and her child begins playing as quickly as possible.

This means we need to approach loading the game differently than we would a standard website.

I propose a "Game Loading Strategy":

Instead of loading all game levels and files at once:
1. Load the "Game Shell."
2. Load the data for the current level.
3. Load only the images required for the current level.
4. Load audio assets only when needed.
5. Preload the next level (if the connection allows).
6. Cache the files that have already been used.

For example:

Open Game
   |
   v
Load Game Shell
   |
   v
Load Stage 1 Data
   |
   v
Load Stage 1 Images
   |
   v
Load Required Sounds
   |
   v
Start Playing
   |
   v
Preload Stage 2 (if possible)

Game File Segmentation
I recommend separating the following components:
- Game Engine
- Game Configuration
- Stage Data
- Images
- Audio
- Fonts

This ensures that the child does not need to download every single game file during their first visit


## 11. Scalability Principles

The platform must be built around reusable entities and relationships.

The system should not require separate implementations for individual grades, terms, products, or games.

Adding a new grade or academic term should primarily involve creating and configuring new content through the administrative system.

The main structure must remain:

Product
→ Games
→ Stages
→ Progress

And:

Parent
→ Purchases
→ Entitlements
→ Access

## 12. Initial Products

The expected initial product catalog contains four products:

1. Grade 1 — Term 1.
2. Grade 1 — Term 2.
3. Grade 2 — Term 1.
4. Grade 2 — Term 2.

These are the initial products, not a limitation of the platform.

The system must support adding more grades and terms later through the Admin Dashboard.


## 13. Main Platform Areas

The platform consists of the following main areas:

### Public Website
- Home Page.
- About Page.
- Contact Page.
- Products Listing.
- Product Details.

### Parent Account
- Registration.
- Email Verification.
- Login.
- Password Recovery.
- Account Settings.

### Parent Dashboard
- Dashboard Home displaying purchased products.
- Product Details.
- Game Details.
- Progress summaries within Product Details and Game Details.

### Learning Experience
- Game Details and stage list.
- Inline or embedded stage gameplay.
- Learning Progress Tracking.

### Admin Dashboard
- Product Management.
- Game Management.
- Stage Management.
- Study Booklet Management.
- User Management.
- Purchase and Subscription Management.
