# AI Automation Portfolio

Two guided, hands-on n8n prototypes built during a 20-day AI automation training programme. They combine Gemini structured extraction, JavaScript validation, persistent assessment storage, and simulated human approval. The projects use fictional test inputs, not live customer or employee records.

## Projects

| Project | What it demonstrates |
|---|---|
| [AI Task Assessment Engine v2](01-task-assessment-engine/README.md) | Task triage, priority and alert flags, persistent records, approval recovery and filtered reporting |
| [Customer Support Triage v1](02-customer-support-triage/README.md) | Customer request triage, early duplicate filtering, mandatory refund/security rules, human approval and recovery |

## Skills demonstrated

n8n workflow design; Gemini API configuration; structured JSON outputs and schemas; JavaScript validation; deterministic business rules; Data Tables; human-in-the-loop workflows; sequential duplicate prevention; audit metadata; troubleshooting and regression testing.

## Run locally / in a test workspace

1. Use an n8n installation with Data Tables, Basic LLM Chain, Gemini Chat Model, Structured Output Parser, and Wait forms available.
2. Create the two tables using the exact columns in each project's `DATABASE.md`. Use new test tables rather than production records.
3. Import the five JSON files. They are inactive, sanitized templates. For every Data Table node, select the appropriate new table; the original table ID has intentionally been cleared. Check the manual field mappings after selecting the table.
4. Select your own Gemini credential and an available compatible model in each main workflow. The task export retains its selected model name; the support export did not explicitly save a model name. Do not put API keys in the JSON files.
5. Keep **Always Output Data** off for duplicate checks and recovery retrieval. Ensure IF Boolean conditions use strict validation.
6. Run each main workflow with a fresh synthetic request key. Run the whole workflow, not the Insert node alone. For approval, use a simulated reviewer and inspect the stored row.
7. For a recovery demo, create one pending assessment (e.g. a simulated refund request), interrupt before approval, set the recovery filter to that exact key, then run the recovery workflow. For a finalized record, the recovery query should return no items. Do not run concurrent recovery attempts.
8. Use the test cases documented in the project READMEs. Re-test after any import, credential change, or model change.

## Evidence and scope

Test results documented here are based on workflow outputs and screenshots supplied during training. They are not a certification or independent production audit. The sanitized exports were statically inspected; their Code nodes were also tested with simulated inputs outside n8n (see `STATIC_REVIEW.md`). No live re-import or Gemini call was performed for the sanitized copies.

No workflow actually sends notifications, modifies employee tasks or customer accounts, or executes payments or refunds. Alert and escalation flags are stored, not dispatched. `action_authorized` is a simulation. Reviewer names are self-reported; independent authentication, atomic idempotency, fresh approval-time checks, recovery locks, error logging, and stronger security detection are needed before production use. All approval paths assume exactly one assessment per execution.

## Files

- Five sanitized workflow exports
- Two project READMEs and database schemas
- Static review and change log (`STATIC_REVIEW.md`)
