
# Admin Dashboard

## 1. Overview

The platform requires an Admin Dashboard that allows the administrator to manage educational content, users, purchases, and subscriptions.

The client is responsible for preparing the educational games and content.

The platform administrator must be able to organize and manage the available content through the administrative interface.

The Admin Dashboard is required for the MVP.

## 2. Admin Authentication

The administrative area must have a separate login experience.

Administrative access must be protected by authorization.

Parent accounts must not automatically have administrative permissions.

Only authorized administrators should be able to access administrative functionality.

## 3. Admin Dashboard

The Admin Dashboard provides access to the main management areas:

- Products Management.
- Games Management.
- Stages / Game Content Management.
- Study Booklets Management.
- Users Management.
- Purchases & Subscriptions Management.

## 4. Products Management

Administrators must be able to:

- Create products.
- Edit products.
- View products.
- Organize products by grade and academic term.
- Set product titles and descriptions.
- Configure subscription duration and commercial information.
- Publish products.
- Unpublish products.

Each product should contain the information required to identify its educational and commercial structure.

Examples:

- Grade 1 — Term 1.
- Grade 1 — Term 2.
- Grade 2 — Term 1.
- Grade 2 — Term 2.

The system must support creating additional products in the future.

## 5. Games Management

Administrators must be able to:

- Add games.
- Edit existing games.
- Organize games under products.
- Manage game titles.
- Manage game descriptions.
- Manage game thumbnails.
- Configure publication status.
- View games associated with a product.

A product may contain multiple games.

Games must be manageable independently while remaining associated with their parent products.

## 6. Stages / Game Content Management

Administrators must be able to:

- Define stages for each game.
- Edit stage information.
- Organize stages.
- Configure stage order.
- Manage stage metadata.
- Control publication status where required.

Stage order is important because stages unlock sequentially.

The system must preserve the configured stage order and enforce the agreed stage unlocking rules.

## 7. Study Booklets Management

Administrators must be able to:

- Upload PDF study booklets.
- Manage existing booklets.
- Update booklet information.
- Associate booklets with products.
- Review and manage printed-copy orders.

Study booklets are product-specific PDF files that parents can download from the relevant Product Details page according to product access rules. Printed-copy orders must follow the pricing, delivery, and fulfillment decisions in `need-decisions.md`.

PDF files should be optimized for mobile downloads while preserving Arabic text quality and readability when printed.

## 8. Users Management

Administrators must be able to manage:

- Parent Accounts.

## 9. Purchases & Subscriptions Management

Administrators must be able to review and manage purchase and subscription records.

Required information includes:

- Parent Account.
- Purchased Product.
- Payment Status.
- Entitlement Status.
- Subscription Start Date.
- Subscription Expiration Date.

Payment attempts should be retained for reconciliation and customer support. Payment status and entitlement status must be tracked separately.

Payment statuses include:

- Pending.
- Succeeded.
- Failed.
- Cancelled.

Entitlement statuses include:

- Active.
- Expired.

The exact administrative actions available for purchases and entitlements should follow the approved business rules.

## 10. Admin Permissions and Security

Administrative access must be separated from parent access.

The system must enforce authorization before allowing access to administrative pages or actions.

Administrative functionality must not rely only on hiding UI elements.

Authorization must be enforced when administrative operations are requested.

## 11. Content Management Principles

The administrative system must be data-driven.

Adding a new product, game, stage, or booklet should primarily involve managing content through the Admin Dashboard.

The system should not require a separate implementation for every new grade, term, or product.
