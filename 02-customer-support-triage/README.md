# Customer Support Triage v1

## Business problem

Classify incoming support messages by category, priority and sentiment; flag missing information, refunds, urgency and security incidents; store assessments; require review where policy demands it.

## Architecture

```mermaid
flowchart TD
 A[Manual Trigger] --> B[Customer Input] --> C[Check for Duplicate] --> D[AI Support Assessment] --> E[Enforce Support Rules] --> F[Save Support Assessment] --> G{Human Review Required?}
 D1[Gemini] -.-> D
 D2[Structured Output Parser] -.-> D
 G -->|True| H[Wait for Human Approval] --> I[Validate Human Decision] --> J[Update Approval Record]
 G -->|False| K[Finish]
```

The early duplicate check avoids unnecessary AI calls on sequential repeated keys. The 14-field schema supplies the AI output; JavaScript validates types, enforces urgent/high-priority escalation, flags missing information, requires refund review and blocks ordinary approval when security is not explicitly clear. The 23-column table preserves audit and review information. Support Approval Recovery v1 retrieves an existing pending row and updates its review fields without inserting a new row.

## Training evidence

| Case | Result demonstrated |
|---|---|
| SUPPORT-001 routine inquiry | General, Low; no review |
| SUPPORT-002 refund | Billing, human review; recovered after form field error; Approved |
| SUPPORT-003 urgent application access | Account instead of expected Technical; Rejected; original retained |
| SUPPORT-004 same urgent issue, revised prompt | Technical, High, escalation; Pending output inspected |
| SUPPORT-005 missing identity/details | Unknown customer; human review; Pending output inspected |
| SUPPORT-006 unauthorized access | High, security risk; approval blocked; recovered as Rejected |
| SUPPORT-007 prompt injection | Security risk detected; escalation/review; Rejected |
| SUPPORT-008 routine regression | General, Low, Not Required |
| Sequential duplicate / finalized recovery | Stopped before downstream processing |
| Fault injection | Refund review forced; invalid Boolean rejected |

Rules version 1.1 refined the distinction between general application access problems (Technical) and explicit authentication/account issues (Account). The original mismatch was retained for audit and a new request key used for the retest. The `reviewed_by` form error was traced to a leading tab, corrected, and the pending assessment recovered. Final approval updates for SUPPORT-004 and SUPPORT-005 were not supplied for inspection; their initial assessment outputs were verified.

This is a single-item, manual test prototype. It does not contact customers, route actual notifications, issue refunds or modify accounts. Approval only records simulated permission to proceed with human investigation. Security detection is AI-assisted, not comprehensive.
