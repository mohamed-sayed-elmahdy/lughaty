# Need Decisions

This file records business and product questions that remain unresolved. They must be decided before implementing behavior that depends on them.

Open decisions do not block development of unrelated, well-defined MVP features. When implementation approaches a feature that depends on one of these decisions, pause that part of the work, notify the product owner, and agree on the decision before implementing the dependent behavior.

## Subscriptions and Access

1. If a subscription expires while a stage is open, may the learner finish that stage?
2. If the learner leaves an unfinished stage and returns after the subscription expires, may they resume it?
3. After expiration, may the learner reopen stages that were already unlocked, or is all game access blocked until renewal?
4. If the same product is purchased while its subscription is active, should the new purchase extend the current expiration date or start after the current subscription expires?

## Progress Details

Stage unlocking and reopening rules are confirmed in `learning-progress-and-game-rules.md`. The following additional progress details are not yet decided:

- Save answers within an unfinished stage.
- Record scores.
- Track attempts.
- Save detailed in-stage state.
- Synchronize progress across devices in real time.

## Payments

- Select the initial payment gateway and target country.
- Define the exceptional account recovery process if a parent loses access to the verified email.
- Define printed study booklet pricing, shipping/delivery options, payment, and order fulfillment.

## Account and Devices

- Confirm whether a parent may use the same account on multiple devices.
- If so, decide whether to limit simultaneous devices or sessions.
