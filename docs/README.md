
# Educational Platform — Project Documentation

## 1. Project Overview

This project is an educational platform for children. It provides interactive educational games organized into products based on school grades, academic terms, and subscription durations.

Parents create accounts, purchase educational products, access their purchased games and stages, and monitor learning progress.

The platform also includes an Admin Dashboard that allows the administrator to manage products, games, stages, study booklets, users, purchases, and subscriptions.

## 2. Core Platform Structure

The main educational content structure is:

Parent Account
→ Purchased Products
→ Games
→ Stages
→ Learning Progress

The purchase and access structure is:

Parent Account
→ Purchases
→ Entitlements
→ Product Access

## 3. Documentation Structure

### Product Documentation

Location: `docs/product-overview.md`

Contains:
- Project purpose and business model.
- Product structure.
- Parent account model.
- Purchase and subscription concepts.
- Main business requirements.

Location: `docs/competitors-saudi-arabia.md`

Contains:
- Saudi Arabia competitor shortlist.
- Similarity estimates and competitive positioning.
- Official product sources reviewed.

### Technical Recommendation

Location: `docs/technical-stack.md`

Contains:
- Proposed application, hosting, database, authentication, and file storage technologies.
- Performance and security approach.
- Decisions that require client or implementation validation.
- Official vendor documentation sources.

### User Experience Documentation

Location: `docs/parent-dashboard-and-navigation.md`

Contains:
- Parent Dashboard structure.
- Purchased products overview.
- Product Details.
- Game Cards.
- Game Details.
- Parent navigation and learning progress presentation.

### Functional Requirements

Location: `docs/03-functional/learning-progress-and-game-rules.md`

Contains:
- Learning progress rules.
- Product-level progress.
- Game-level progress.
- Stage unlocking rules.
- Subscription expiration behavior.
- Access restrictions.
- Progress persistence requirements.

Location: `docs/03-functional/pages-and-routes.md`

Contains:
- Complete page inventory.
- Main application sections.
- Required pages and their responsibilities.
- Suggested navigation structure.

### Admin Documentation

Location: `docs/04-admin/admin-dashboard.md`

Contains:
- Admin Dashboard requirements.
- Product management.
- Game management.
- Stage management.
- Study booklet management.
- User management.
- Purchase and subscription management.

### MVP Documentation

Location: `docs/05-mvp/mvp-scope-and-launch.md`

Contains:
- Initial launch scope.
- MVP features.
- Initial products.
- Performance requirements.
- Responsive requirements.
- Deferred features.
- Open business decisions.

## 4. Important Project Principles

1. The platform must be data-driven and scalable.
2. Products, games, and stages must be manageable without creating a separate system for every grade or term.
3. Each game must have independent progress.
4. Product progress must represent overall progress across all games and stages within that product.
5. Stages must unlock sequentially.
6. Subscription access must be enforced on the server side.
7. Each purchased product must have its own entitlement and expiration date.
8. The Admin Dashboard is required for the MVP.

## 5. Instructions for AI Coding Assistants

Before implementing any feature:

- Read the relevant documentation files.
- Follow the documented business rules.
- Do not assume that an undecided business rule has already been approved.
- Keep confirmed requirements separate from open decisions.
- Avoid introducing features that are outside the agreed MVP scope.
- Maintain consistency between the product model, account model, purchase model, and learning progress model.
- Prefer reusable and data-driven solutions over product-specific implementations.

If a requirement is unclear, identify the missing decision before implementing behavior that depends on it.
