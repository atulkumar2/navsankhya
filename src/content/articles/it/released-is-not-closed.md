---
title: "Released Is Not Closed: Rethinking Software Delivery Governance"
description: "Why production deployment and business acceptance deserve separate milestones, with a Released state that makes ownership, validation, and closure explicit."
publishedAt: "2026-11-14"
type: article
tags: [software-engineering, delivery-governance, quality-assurance]
draft: false
---

*Why production deployment and business acceptance deserve separate milestones*

**Category:** Software Engineering | Delivery Governance | Quality Assurance

## Executive Summary

In many software delivery organisations, a work item moves through development, testing, business approval and finally production deployment. Once deployed, the item is marked Closed.

But what exactly has been closed?

The development activity? The release activity? Or the original business requirement?

These are three different accomplishments, yet many workflows treat them as a single event.

A successful production deployment establishes that a software change has been delivered. It does not necessarily establish that the intended functionality has been successfully exercised and accepted in production.

This paper proposes introducing an explicit **Released** state between pre-production acceptance and final closure. The objective is to distinguish technical delivery from business acceptance, improve accountability and expose functionality that remains unverified after deployment.

The proposal is not about adding bureaucracy. It is about ensuring that workflow states communicate what has actually been accomplished.

## 1. The Problem with Conventional Closure

Consider a typical software delivery workflow:

**New → Development → QA Testing → Business Testing → Closed**

In practice, the transition to Closed frequently occurs after production deployment.

This approach assumes that successful deployment is sufficient evidence of successful delivery.

That assumption is not always valid.

A feature may pass QA and business testing but behave differently in production because of:

- Production-specific configurations and integrations.
- Data combinations unavailable in test environments.
- Customer-specific policies or business rules.
- Dependencies on external systems.
- Transactions that occur only under particular operational conditions.
- Access restrictions that prevent QA teams from exercising production functionality.

For example, an insurance claims feature may support a particular combination of policy benefits, exclusions and claim conditions. It could pass all available test scenarios and be deployed successfully, yet the first qualifying production transaction might occur weeks later.

Until that transaction is processed, the production behaviour of the feature remains unverified.

Nevertheless, the work item may already be Closed.

The workflow has recorded completion without distinguishing between successful deployment and verified business behaviour.

## 2. The Missing State: Released

A more meaningful workflow would be:

**New → Development → QA Testing → Business Testing → Released → Closed**

The distinction is straightforward.

| State | What it establishes | Primary owner |
|---|---|---|
| Business Tested | The feature satisfies agreed pre-production acceptance criteria | Business testing / Product team |
| Released | The approved change has been deployed to production and technical release checks have passed | Release management |
| Closed | The authorised business owner has accepted the production functionality | Business / Operational owner |

The Released state acknowledges a completed technical milestone without prematurely claiming final business acceptance.

It also creates a visible inventory of functionality awaiting production validation.

This distinction is particularly valuable in enterprise systems where development, QA, release management and production operations are handled by different teams.

## 3. Why QA Cannot Always Own Production Validation

QA teams are responsible for establishing confidence in software quality before release. However, their ability to validate functionality in production may be limited.

Production environments often contain sensitive customer information, financial transactions and business-critical processes. Broad QA access may be inappropriate or prohibited.

Even when access is available, some scenarios cannot be reproduced safely.

A tester cannot necessarily create a real insurance claim, trigger a live settlement, modify a customer policy or initiate a financial transaction merely to establish that a deployed feature works.

This creates an important distinction:

**Responsibility for pre-production quality does not automatically imply authority or capability to perform production acceptance.**

QA should remain accountable for the testing activities within its remit. The business or operational owner should take responsibility for validating business outcomes that only production operations can observe.

This is not a transfer of defect accountability from engineering to business. Engineering remains responsible for correcting implementation defects.

It is a separation of validation responsibilities.

## 4. The Case for Business-Owned Closure

The team that originates a requirement generally understands the operational problem it is intended to solve.

That team, or its designated business representative, is often better positioned to determine whether the delivered functionality satisfies the original need.

For example, a production operations team may request a change to claims processing. Development implements it, QA validates the agreed scenarios, and release management deploys it.

But the operations team is ultimately positioned to observe whether real claims are being processed as intended.

A reasonable accountability model is therefore:

- **Development and QA:** Establish implementation quality and pre-production readiness.
- **Release management:** Confirm deployment and technical release verification.
- **Business or operational owner:** Confirm production acceptance and authorise closure.

The person who created the work item need not personally perform every validation. Ownership can be delegated to an authorised representative.

What matters is that closure is supported by an accountable business decision rather than automatically following deployment.

## 5. Production Validation Is Not Always Immediate

Introducing Released creates a legitimate operational challenge.

Some features can be validated immediately after deployment. Others depend on transactions that may not occur for days, weeks or even months.

A feature should not remain indefinitely unresolved simply because its first natural production use has not occurred.

A practical framework can distinguish among several outcomes:

| Validation outcome | Recommended treatment |
|---|---|
| Successfully validated | Business owner authorises closure |
| Awaiting eligible transaction | Remains Released with a review date |
| Blocking production defect identified | Remains unaccepted; defect is linked |
| Minor defect identified | Business owner evaluates conditional acceptance |
| Direct validation impractical | Authorised exception supported by documented evidence |

The organisation may establish different review periods based on the nature and risk of the feature.

A routine interface change may require prompt validation. A regulatory calculation used only during annual processing may require a different acceptance approach.

**The objective is accountable closure, not indefinite waiting.**

## 6. What Happens When Production Defects Are Discovered?

Production defects introduce another governance question.

Suppose a feature has been released, but its first production transaction exposes an implementation defect.

Should the original feature return to development?

Not necessarily.

A more traceable approach is to preserve the release history, create a linked production defect and keep the original feature awaiting business acceptance when the defect blocks its intended purpose.

This provides visibility into:

1. What was originally requested.
2. What was implemented and tested.
3. When the implementation was released.
4. What failed during production use.
5. How the defect was resolved.
6. When the business finally accepted the functionality.

Not every minor defect needs to prevent closure. Acceptance criteria should distinguish blocking failures from tolerable limitations.

Equally, a feature should not be declared successfully accepted when its core business purpose remains unfulfilled.

Linked defects and explicit acceptance decisions help preserve both delivery history and functional accountability.

## 7. Rethinking Delivery Metrics

The introduction of Released raises a reporting challenge.

If an engineering team completes development and testing, and the release team deploys the feature successfully, should engineering delivery performance depend on when the business performs production validation?

Generally, no.

Engineering completion and business acceptance should be measured separately.

A mature reporting model could track:

| Metric | Purpose |
|---|---|
| Pre-production completion | Measures delivery readiness |
| Released features | Measures production deployment throughput |
| Released but awaiting acceptance | Exposes the production validation backlog |
| Time from Released to Closed | Measures acceptance lead time |
| Production defects linked to releases | Measures observed post-release quality |
| Accepted with exception | Makes residual business risk visible |

This approach avoids two opposite distortions.

The first is premature closure, which makes delivery appear more complete than it is.

The second is treating a delayed business validation as unfinished engineering work, which can unfairly distort development metrics.

Tools such as Azure DevOps and Jira can support these distinctions, although state categories, reporting rules and automation must be configured carefully.

Adding a state without reviewing the associated metrics could create new reporting problems.

## 8. Avoiding Another Administrative Bottleneck

A new workflow state has value only when it represents a meaningful control.

If Released becomes a parking area for forgotten work items, the proposal has failed.

A practical implementation should include:

- A designated production acceptance owner.
- A validation target date or review schedule.
- Clear acceptance criteria.
- Links to relevant production defects.
- An escalation mechanism for ageing items.
- A documented exception process.
- Separate reporting for delivery and acceptance.

Role-based permissions or approval controls may be necessary to prevent unauthorised closure.

However, the governance model should remain proportionate to the organisation's size, regulatory obligations and delivery complexity.

Not every low-risk change requires elaborate production acceptance. Routine changes may qualify for automated evidence-based acceptance, while high-risk business functionality may require explicit sign-off.

## 9. What This Proposal Does Not Solve

Introducing Released will not, by itself, reduce production defects.

It will not compensate for poor requirements, inadequate testing, weak release engineering or insufficient production observability.

Nor does business acceptance guarantee that software will never fail in the future.

The proposal addresses a narrower but important problem: **the accuracy of the completion status recorded by the delivery workflow.**

It makes the distinction between deployed functionality and accepted functionality visible.

That visibility can expose process weaknesses, but correcting them requires additional engineering and organisational work.

## 10. Conclusion: Closure Should Mean Something

Workflow states are more than administrative labels. They communicate progress, ownership, accountability and confidence.

When an item is marked Closed merely because its code has reached production, the organisation may be recording technical completion as though it were business acceptance.

Introducing Released creates a deliberate separation.

It acknowledges the achievement of deploying software while recognising that the original business requirement may still await production confirmation.

The principle is simple:

**Deployment confirms that the change reached production. Acceptance confirms that the delivered change satisfies the agreed business requirement. Closure records that acceptance decision.**

A mature delivery process should know the difference.

---

*NavSankhya | Perspectives on software engineering, systems design and technology governance*