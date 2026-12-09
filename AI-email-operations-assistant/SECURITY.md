# Security and production limitations

**Scope:** A controlled training prototype, not a security-certified or production-ready email agent. Use synthetic data and private approval links only.

## Implemented controls

| Control | Implementation and boundary |
| --- | --- |
| Untrusted email treatment | Prompt instructs the LLM not to follow embedded override instructions; a JavaScript phrase detector adds a separate check on the email body. This does not cover all attacks. |
| Structured validation | JSON Schema plus JavaScript checks for required field types, categories and priorities. |
| Risk routing | Flagged records receive a safe escalation recommendation and cannot enter ordinary approval routing. No automatic security notification is implemented. |
| Draft filtering | Gmail search excludes drafts and normalization separately rejects the `DRAFT` label. |
| Human approval | A Wait form collects a decision on a saved proposal. Reviewer name is self-reported, not authenticated. |
| Integrity | Compare current row ID, approval ID, draft recipient, subject, body and `updatedAt` before conditional updates. |
| Authorization | Only an approved, eligible record may create a draft; `action_authorized` stays false. No Gmail send node exists. |
| Duplicate reduction | Message-ID upserts and approval-ID existence checks; approved records are excluded by pending-only retrieval. |
| Spreadsheet handling | RAW mode preserved tested formula-like strings during insertion and update. |
| Traceability | Reviewer metadata, approval decision, timestamps and Gmail draft ID are stored. |
| Export privacy | Credential references, private resource IDs and personal test identifiers were removed or replaced. Importers must bind their own resources. |

## Known limitations and recommended hardening

1. **Reviewer authentication:** Require verified identities, role-based permissions, private approval links, expiration and audit logging. Do not trust typed names. Ensure reviewed content is rendered safely and exactly, including any untrusted subject text.
2. **Concurrency:** Existence checks and conditional updates reduce risk but do not establish transactional uniqueness or cross-service atomicity. Use database uniqueness constraints, atomic claims and concurrency tests before allowing parallel execution.
3. **Gmail failure recovery:** A draft may exist even when its ID was not saved. The recovery logic was simulated only. Persist a creation-attempt state before the external call, reconcile actual Gmail drafts with the exact proposal, and avoid blind retries. Manual node replay can bypass the normal entry checks.
4. **Prompt injection:** Basic phrase matching is not comprehensive and currently scans the body, not every untrusted field. Expand adversarial testing and keep deterministic permission enforcement independent of AI output.
5. **Input handling:** Current normalization checks that labels form an array but not that every element is a string. Plain-text bodies are required; HTML-only emails and attachments are not supported. The parser's email date is not a verified receipt time. Add robust validation, pagination and explicit input scope for production.
6. **Privacy and access:** Full email content is sent to the AI provider and stored in Sheets; eligible email bodies are also stored in the Data Table. Establish consent or another appropriate legal basis, data minimization, access controls, retention, deletion and appropriate provider configuration before using real mail. Avoid public screenshots containing personal data or execution links.
7. **Spreadsheet exports:** RAW mode was tested with two simple formulas per operation. CSV exports and downstream spreadsheet applications can reinterpret strings, and require separate controls and tests.
8. **Operational readiness:** Add authenticated review, monitoring, alerts, failure handling, rate-limit handling, tested recovery, model-version tracking and automated regression tests. Verify imported workflows and resource mappings before running even in a sandbox.

## Failure recovery guidance

When Gmail creation succeeds but the database update fails, stop and retain the execution output. An operator should locate the draft, verify its recipient, subject and exact body against the approved record, and reconcile its ID with a guarded database update. If the draft cannot be confidently identified, keep the state unresolved rather than creating another draft. This procedure is guidance, not an implemented recovery workflow.

No real emails should be sent by these workflows. Human permission to create a draft is not permission to send it or perform the business action described by an email.
