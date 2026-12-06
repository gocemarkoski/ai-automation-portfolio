# AI Task Assessment Engine v2

## Business problem

Convert employee task descriptions into a structured assessment of status, deadline urgency, priority, missing information and security concerns, while preserving human oversight.

## Architecture

```mermaid
flowchart TD
 A[Manual Trigger] --> B[Task Input] --> C[AI Task Assessment] --> D[Enforce Business Rules]
 C1[Gemini] -.-> C
 C2[Structured Output Parser] -.-> C
 D --> E[Alert Required?]
 D --> F[Check for Duplicate] --> G[Save Task Assessment] --> H{Human Review Required?}
 H -->|True| I[Wait for Human Approval] --> J[Validate Human Decision] --> K[Update Approval Record]
 H -->|False| L[Finish]
```

The `Alert Required?` branch has no downstream notification node. The duplicate check is after AI processing. The 12-field JSON Schema and JavaScript validate selected values, apply completed-task rules and enforce alert/review policies based on the AI's extracted fields. A 21-column table stores assessments with audit and review metadata.

Supporting workflows: **Approval Recovery v1** retrieves a pending assessment by key, waits for a simulated decision and updates only five review columns. **Task Assessment Reporting v1** retrieves rows filtered by `alert_required`; the supplied export is configured for **false** (non-alert records). Change the filter to `isTrue` to retrieve alert records. It does not send or format reports.

## Training evidence

| Scenario | Observed result during training |
|---|---|
| Completed task | Low priority, zero overdue days |
| Overdue task | Alert required |
| Unfinished task missing deadline or employee | Missing data flagged; review required |
| Sequential repeated key | Duplicate insertion prevented |
| Legitimate missing-deadline approval (ASSESS-008) | Approved; simulated authorization true |
| Routine task (ASSESS-009) | Not Required; authorization false |
| Security-risk approval attempt (ASSESS-007) | Blocked by Code node; recovered as Rejected |
| Recovery for already approved ASSESS-008 | No pending row returned |
| Reporting | True and false alert filters exercised during training; exported filter is false |

One security test produced an Unknown task status despite future-deadline information; classification accuracy needs further testing. Approval security relies on the stored AI-derived flag and a prior assessment snapshot. The original task validator does not independently enforce every deadline rule or validate every schema field. This is a manual, single-item prototype.
