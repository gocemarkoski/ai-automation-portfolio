# AI Automation Portfolio

Three guided, hands-on n8n prototypes built during a 24-day AI automation training programme. They combine Gemini AI, structured JSON outputs, JavaScript validation, persistent data storage, human-in-the-loop approval, Gmail integration and Google Sheets reporting. All projects use synthetic business test data and are documented training prototypes, not production deployments.

## Projects

| Project | What it demonstrates |
|---|---|
| [AI Task Assessment Engine v2](01-task-assessment-engine/README.md) | Task triage, priority and alert flags, persistent records, approval recovery and filtered reporting |
| [Customer Support Triage v1](02-customer-support-triage/README.md) | Customer request triage, early duplicate filtering, mandatory refund/security rules, human approval and recovery |
| [AI Email and Operations Assistant](AI-email-operations-assistant/README.md) | Email classification, prompt injection detection, human approval, proposal integrity verification, Gmail draft creation and security testing |

## Skills demonstrated

n8n workflow design; Gemini API integration; structured JSON outputs and schemas; JavaScript programming; deterministic business rules; Data Tables; Gmail and Google Sheets integration; human-in-the-loop workflows; conditional authorization; proposal integrity verification; sequential duplicate prevention; prompt injection detection; spreadsheet security; audit metadata; troubleshooting; regression testing and failure recovery simulations.

## Run locally / in a test workspace (Projects 1 and 2)

1. Use an n8n installation with Data Tables, Basic LLM Chain, Gemini Chat Model, Structured Output Parser, and Wait forms available.
2. Create the two tables using the exact columns in each project's `DATABASE.md`. Use new test tables rather than production records.
3. Import the five JSON files. They are inactive, sanitized templates. For every Data Table node, select the appropriate new table; the original table ID has intentionally been cleared. Check the manual field mappings after selecting the table.
4. Select your own Gemini credential and an available compatible model in each main workflow. The task export retains its selected model name; the support export did not explicitly save a model name. Do not put API keys in the JSON files.
5. Keep **Always Output Data** off for duplicate checks and recovery retrieval. Ensure IF Boolean conditions use strict validation.
6. Run each main workflow with a fresh synthetic request key. Run the whole workflow, not the Insert node alone. For approval, use a simulated reviewer and inspect the stored row.
7. For a recovery demo, create one pending assessment (e.g. a simulated refund request), interrupt before approval, set the recovery filter to that exact key, then run the recovery workflow. For a finalized record, the recovery query should return no items. Do not run concurrent recovery attempts.
8. Use the test cases documented in the project READMEs. Re-test after any import, credential change, or model change.
## Run Project 3

See the [AI Email and Operations Assistant documentation](AI-email-operations-assistant/README.md) for setup instructions, workflow configuration and database requirements.

- [Testing and regression results](AI-email-operations-assistant/TESTING.md)
- [Security controls and production limitations](AI-email-operations-assistant/SECURITY.md)
## Evidence and scope

Test results are based on workflow outputs, screenshots and controlled simulations completed during training. They are not an independent production audit or professional certification.

The sanitized workflow exports were statically inspected but have not been retested after import into n8n.

Project 3 creates Gmail drafts following human approval, but no workflow automatically sends emails, modifies employee tasks, updates customer accounts or executes payments or refunds.

Reviewer authentication, concurrency protection, comprehensive prompt injection detection and actual external-service failure recovery require further development before production deployment.

## Files

- Seven sanitized workflow exports
- Three project READMEs
- Database schemas and configuration instructions
- Security and reliability documentation
- Regression and negative testing results
- Static review and change log for Projects 1 and 2 (`STATIC_REVIEW.md`)
