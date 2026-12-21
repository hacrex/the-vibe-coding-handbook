# Case studies in AI-assisted development

These two fictional scenarios use sample data. Work out what you would recommend before reading the decision.

## A faster draft and a slower review

A team trials an assistant on four small form changes. They compare the results with four similar changes from the previous week. The table gives average minutes per accepted change.

| Step | Previous week | Pilot |
|---|---|---|
| Draft implementation | 45 | 20 |
| Review and corrections | 15 | 30 |
| Run acceptance tests | 10 | 10 |

**Question.** Should the team budget half as much time for the next release?

The previous total was 70 minutes. The pilot took 60 minutes, saving 10 minutes per change, or about 14%. The draft took less than half the time, but review absorbed 15 extra minutes. If review costs another 10 minutes, the saving disappears.

**Decision.** Keep the pilot small. Record why reviewers request changes. If missing validation dominates, give the assistant the input rules and a failing test up front. Compare total time and escaped defects on another batch. Four tasks from different weeks cannot establish that the assistant caused the change.

## A booking that appears twice

A tutor asks an assistant to add a booking form. A learner submits the form on a slow connection. The server saves the booking, but the response times out. The learner retries and receives two confirmations.

**Question.** Does disabling the submit button solve this problem?

Disabling the button reduces accidental clicks. It cannot tell the server that a retry after a timeout refers to the same booking. Give each booking attempt a stable identifier and reuse it for retries. Store the identifier with the booking under a uniqueness constraint scoped to the customer. Reject a reused identifier if the request details differ.

| Test | Expected result |
|---|---|
| Same customer and key, same details | One booking and the original receipt |
| Same customer and key, changed details | A conflict with no second booking |
| New key for a different available time | A separate booking |

**Decision.** Simulate losing the first response after the database commit. Count bookings and confirmation jobs after the retry. Both counts should be one. See [backend design](../09-backend/) and [testing](../13-testing-debugging/) for the next steps.

## Practice task

Recalculate the pilot results with review time included. Write a two-sentence recommendation that acknowledges a limit of the evidence.
