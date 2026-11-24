# Learning Progress and Game Rules

## 1. Overview

This document defines the functional rules for educational content access, game progress, stage unlocking, and subscription expiration.

## 2. Independent Game Progress

Each game should have its own progress record.

For example:

- English Letters: 4 / 10 stages completed.
- Math Counting: 2 / 8 stages completed.

Progress in one game must not automatically change the progress of another game.

Game-level progress is displayed inside the relevant Game Card and Game Details page.

## 3. Product-Level Progress

Product-level progress represents overall learning progress across all games and stages within a specific product.

For example:

Product: Grade 1 - Term 1

- English Letters: 4 / 10 stages completed.
- Math Counting: 2 / 5 stages completed.
- Arabic Letters: 4 / 5 stages completed.

Total completed stages: 10.

Total stages: 20.

Product progress: 50%.

Product-level progress must be displayed in the Parent Dashboard.

It must be calculated from the progress of all games and stages belonging to that product.

## 4. Progress Calculation

For a product where all stages have equal weight:

Product Progress =
Completed Stages Across All Games
/
Total Stages Across All Games
× 100

If the platform later introduces different stage weights, the calculation must follow an explicitly agreed weighting method.

Do not automatically calculate a simple average of product percentages when products contain different numbers of stages.

Use the total completed stages compared with the total relevant stages or an approved weighting method.

## 5. Sequential Unlocking and Reopening Stages

Stages unlock sequentially, but an unlocked stage remains accessible for replay or continuation.

Initially, Stage 1 is available and all later stages are locked.

The learner must complete the preceding stage before the next stage is unlocked. A stage that has already been unlocked remains accessible, whether it is completed or unfinished, even after the learner has unlocked later stages.

Example:

- Stage 1 - Available.
- Stage 2 - Locked.
- Stage 3 - Locked.
- Stage 4 - Locked.

After completing Stage 1, Stage 2 unlocks:

- Stage 1 - Completed.
- Stage 2 - Available.
- Stage 3 - Locked.
- Stage 4 - Locked.

After completing Stage 2 and unlocking Stage 3, the learner may still reopen Stage 1 or Stage 2.

The system must enforce unlocking on the server side and must not allow a locked stage to be accessed through direct navigation.

## 6. Progress Persistence

The MVP should support basic learning progress persistence.

At minimum, the system should record:

- Completed stages.
- Current or next stage.
- Progress for each game.
- Product-level progress derived from game and stage progress.
- Which stages have been unlocked, including stages started but not completed.

Reopening previously unlocked completed or unfinished stages is confirmed MVP behavior.
Additional progress-tracking decisions are listed in `need-decisions.md`.

## 7. Subscription Access Rules

A parent can access public product information without an entitlement, but can access protected learning content only for products covered by valid entitlements.

Each entitlement must be checked independently.

The system must verify:

- The parent account.
- The requested product.
- The entitlement status.
- The entitlement expiration date.

Access checks must be enforced on the server side.

A user must not bypass subscription restrictions by directly opening a URL.

## 8. Subscription Start and Expiration

Subscription duration starts after successful payment confirmation.

Each product entitlement has its own:

- Start Date.
- Expiration Date.
- Status.

Entitlement statuses include:

- Active.
- Expired.

Pending, failed, and cancelled are payment-attempt statuses and do not grant product access.

Expiration of one product must not affect other active products.

## 9. Subscription Expiration During a Stage

Apply subscription-expiration behavior once the related decisions in `need-decisions.md` are finalized.

## 10. Expired Subscription Experience

When a product subscription expires:

- The product must be marked as expired.
- The parent should see the subscription status.
- The platform should provide a renewal prompt or action.
- Other active products must remain accessible.
- Stage access behavior after expiration follows the pending decision in `need-decisions.md`.

## 11. Payment Confirmation

Product access must not be activated based only on a client-side payment redirect.

The platform must rely on a verified payment result before activating the entitlement.

Payment confirmation must handle duplicate notifications safely.

## 12. Product Repurchase

A parent may purchase the same product again after expiration.

The new purchase must create a new entitlement.

Apply the active-subscription repurchase behavior once the related decision in `need-decisions.md` is finalized.

## 13. Access Control Summary

The platform must enforce:

1. A parent can access only products covered by valid entitlements.
2. Each product entitlement is independent.
3. Expiration of one product does not affect other products.
4. Product progress is calculated from its games and stages.
5. Stages unlock sequentially.
6. Locked stages cannot be accessed directly.
7. Subscription expiration behavior for stage access follows `need-decisions.md`.
8. Access restrictions must be enforced on the server side.
