# AI Email and Operations Assistant

An n8n training prototype that classifies business emails, records validated assessments, and prepares Gmail drafts only after human approval. It combines an LLM with deterministic JavaScript rules, persistent approval records and explicit authorization boundaries.

**Status:** Tested with synthetic emails in a controlled training environment. Not production-ready. The public exports have been sanitized and statically reviewed; they have not been imported and executed again after sanitization.

## Business problem

Operations teams receive requests, informational messages and potentially unsafe instructions through email. This project demonstrates how to structure and prioritize these messages, reduce manual triage work and retain human control over draft preparation. No measured time savings or commercial deployment are claimed.

## Architecture

```mermaid
flowchart TD
    A[Manual trigger] --> B[Gmail: retrieve test emails]
    B --> C[Normalize and exclude drafts]
    C --> D[Gemini and structured output parser]
    D --> E[JavaScript assessment validation]
    E --> F[Prepare Sheets records]
    F --> G[Google Sheets: upsert by message ID]
    E --> H{Security risk?}
    H -->|Yes| I[Stop ordinary approval path]
    H -->|No| J{Action required?}
    J -->|No| K[Stop approval path]
    J -->|Yes| L[Prepare approval request]
    L --> M{Approval already exists?}
    M -->|Yes| N[Skip]
    M -->|No| O[(Pending approval Data Table)]
```

```mermaid
flowchart TD
    A[Manual trigger] --> B[Retrieve one pending approval]
    B --> C[Prepare test draft]
    C --> D[Save proposal]
    D --> E[Wait for human decision]
    E --> F[Validate decision]
    F --> G[Retrieve current database record]
    G --> H[Verify proposal integrity]
    H --> I[Conditional approval update]
    I --> J{Draft authorization valid?}
    J -->|No| K[Stop]
    J -->|Yes| L[Gmail: create draft]
    L --> M[Store Gmail draft ID]
```

The workflows communicate through the `Email Approval Requests` Data Table. The assessment workflow never creates or sends a draft. The approval workflow has a Gmail draft creation operation, not a send operation. `action_authorized` remains false throughout. Security-risk assessments are recorded in Sheets but do not enter the ordinary approval branch; there is no separate automated security notification.

## Repository files

| File | Purpose |
| --- | --- |
| `email-assessment-v2.json` | Email assessment, reporting and pending approval creation (15 nodes) |
| `email-approval-draft-v1.json` | Human review, integrity checks, conditional authorization and draft creation (12 nodes) |
| `TESTING.md` | Observed test outcomes, regression defect and reproduction notes |
| `SECURITY.md` | Security controls, limitations and hardening priorities |

## Setup

Use a dedicated test mailbox and synthetic data only. Keep the workflows manual and inactive until configured. Do not run with real customer or confidential business emails.

1. Import both JSON files into an n8n installation that supports Data Tables, Gmail, Google Sheets and the included AI nodes.
2. Configure your own Gmail OAuth credential, Gemini credential and Google Sheets OAuth credential. Select an available Gemini model in the chat model node; the export does not pin an explicit model name.
3. Create a Google spreadsheet named `AI Email Operations Database`, with an `Email Records` tab. Use the following header row, in this order:

```text
message_id,thread_id,subject,email_body,received_at,category,priority,summary,action_required,recommended_action,human_review_required,security_risk_detected,missing_information,action_authorized
```

   Select your spreadsheet and tab in `Store Email Assessments`. Keep automatic mapping, match on `message_id`, and Cell Format set to `Let n8n format` (`RAW` in the export).
4. Create an n8n Data Table named `Email Approval Requests` with these custom columns. n8n manages `id`, `createdAt` and `updatedAt` separately.

| Type | Columns |
| --- | --- |
| String | `approval_id`, `message_id`, `thread_id`, `subject`, `email_body`, `priority`, `recommended_action`, `approval_status`, `reviewed_by`, `reviewed_at`, `review_comment`, `draft_recipient`, `draft_subject`, `draft_body`, `gmail_draft_id` |
| Boolean | `security_risk_detected`, `action_required`, `draft_authorized`, `action_authorized` |

   Select this same table in every Data Table node in both workflows. Refresh and verify column mappings and filters after selecting it.
5. Send synthetic emails to your own test mailbox with the subject prefix `AI-OPS-TEST`. The assessment workflow retrieves up to four matching messages with `subject:"AI-OPS-TEST" -in:drafts` and Simplify disabled. Execute it manually and inspect the assessments and pending approval records.
6. In the approval workflow, replace `APR-REPLACE-WITH-TEST-MESSAGE-ID` in `Retrieve Pending Approval` with a real pending approval ID from your test table. In `Prepare Proposed Draft`, replace `your-test-email@example.invalid` with an address you control. The included draft body is a fixed weekly report example; adapt it to the selected synthetic request before reviewing it. It is not AI-generated and is not a general-purpose reply generator.
7. Run the approval workflow on one record, review the exact recipient, subject and body in the private Wait form, and submit Approve or Reject. Verify the stored decision and authorization flags. For approval, check the resulting Gmail draft and stored ID; do not send it. For rejection, verify that the Gmail node did not run.
8. Before any new test run, verify the current database state. Do not replay the Gmail node with stale execution data. Keep automatic retries disabled for draft creation.

## Implementation highlights

- Structured AI assessments: category, priority, summary, action requirement, recommended action, human review, security risk and missing information.
- JavaScript validates field types and enum values, combines AI security classification with a basic phrase detector, and imposes mandatory review rules.
- Gmail search and independent label checks exclude drafts before AI assessment.
- Reporting uses message-ID matching; approval IDs are derived from message IDs and checked before insertion.
- The human reviews a persisted proposal. A fresh database read and exact draft-field comparisons precede a conditional approval update.
- Gmail draft creation requires approved status, explicit draft authorization, no security risk, required action, false business-action authorization and an empty draft ID.

## Testing highlights

The original workflows demonstrated successful approval and rejection, sequential duplicate prevention, draft feedback-loop detection and correction, and literal spreadsheet storage during row insertion and update. Isolated tests covered modified proposals, invalid decisions, strict Boolean routing, draft filtering and recovery decision logic. See [TESTING.md](TESTING.md) for the distinction between observed integration tests and simulations.

## Limitations

Reviewer identity is not authenticated; concurrent execution and exactly-once Gmail creation are not established; actual orphan-draft recovery is not implemented. The intake uses a four-message limit and a test-subject filter. The timestamp named `received_at` is based on the parsed email date, not a verified server-receipt timestamp. Full email text is passed to Gemini and stored in Sheets, so privacy and retention controls are required for real use. See [SECURITY.md](SECURITY.md).

## Skills demonstrated

n8n workflow orchestration, Gmail and Sheets integration, structured LLM outputs, JavaScript validation, Data Tables, human-in-the-loop design, conditional updates, regression troubleshooting and security testing.

Built as a guided, hands-on learning project by Goce Markoski.
