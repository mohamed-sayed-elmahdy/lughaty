# Parent Dashboard and Navigation

## 1. Overview

The Parent Dashboard is the private area where a parent reviews purchased products and accesses their educational content.

The dashboard flow is:

1. Dashboard Home with the parent's purchased products.
2. Product Details with product information, games, progress, and product booklets.
3. Game Details with its stages and embedded gameplay.

The Dashboard Home is the single landing page for purchased products. Booklets are product files, not a standalone page.

## 2. Dashboard Structure

Parent Dashboard Home

└── Purchased Product Cards
    └── Product Details
        ├── Subscription Status
        ├── Expiration Date
        ├── Included Games
        ├── Product Progress
        └── Product Booklets (PDF downloads)
            └── Game Details
                ├── Game Information
                ├── Game Progress
                ├── Stages List and Availability
                └── Embedded Gameplay

## 3. Parent Dashboard Home

The Parent Dashboard Home is displayed after a parent signs in. It shows the products purchased by that parent account.

The initial catalog contains:

- Grade 1 - Term 1
- Grade 1 - Term 2
- Grade 2 - Term 1
- Grade 2 - Term 2

Each purchased Product Card should display:

- Product title
- Grade
- Academic term
- Number of games
- Subscription status
- Expiration date
- Product progress
- Action to open Product Details

The Product Card opens the authenticated parent product route. If opened without a signed-in session, the route redirects to Sign In or Sign Up and returns to the product after authentication.

## 4. Public Product Details

The public catalog route for Product Details can be viewed without signing in. It may display the product's available description, grade, term, duration, games, booklet information, and other published details.

The public page must not expose private game assets, protected learning content, or a parent's purchase/progress data.

## 5. Purchased Product Details

The authenticated parent Product Details route displays account-specific information for the parent who purchased the product:

- Subscription status and expiration date
- Product-level progress
- Games included in the product
- Product-specific downloadable PDF booklets and printed-copy ordering

When the parent is not signed in and opens a parent-only route, redirect them to Sign In or Sign Up as appropriate, then return them to their intended destination after authentication.

If a signed-in parent has not purchased the product, show the public product information and a purchase action rather than granting protected access.

## 6. Games

Games included in a product appear as separate Game Cards. Each card should display:

- Game title
- Short description
- Number of stages
- Game progress
- Progress status
- Start or Continue action

Clicking the Game Card opens that game's details page. Starting or continuing a stage opens gameplay within the same page; there is no separate Game Player page.

## 7. Game Details and Stages

The Game Details page should display:

- Game title and description
- Associated grade and academic term
- Parent product
- Total number of stages
- Game progress and completed-stage count
- The full ordered stage list and each stage's status
- Embedded gameplay for the selected accessible stage

Stages that were previously unlocked remain accessible, including completed stages and stages started but not completed. The learner may return to them even after progressing further.

A stage that has never been unlocked remains locked until the preceding stage is completed. Completing a stage unlocks the next stage in order.

Subscription expiration behavior is a separate unresolved decision tracked in `need-decisions.md`.

## 8. Product Booklets

Study booklets are PDF files associated with a product. They are listed within that product's Product Details page and can be downloaded by an entitled parent or ordered as printed copies.

Pricing, delivery, and fulfillment for printed copies are subject to the decisions in `need-decisions.md`.

## 9. Navigation Principles

The parent experience should make this relationship clear:

Parent Account
→ Purchased Product
→ Game
→ Stage

The interface should distinguish between:

- Product-level progress
- Game-level progress
- Individual stage status

These progress levels must not be presented as interchangeable.
