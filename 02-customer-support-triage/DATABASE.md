# Data table: `support_assessments`

Create 23 custom columns in n8n Data Tables. Do not manually add id, createdAt or updatedAt; n8n supplies these.

| Column | Type |
|---|---|
| `request_key` | String |
| `customer_name` | String |
| `issue_summary` | String |
| `category` | String |
| `priority` | String |
| `sentiment` | String |
| `escalation_required` | Boolean |
| `missing_information` | String |
| `recommended_action` | String |
| `human_review_required` | Boolean |
| `security_risk_detected` | Boolean |
| `security_risk_description` | String |
| `refund_requested` | Boolean |
| `account_compromise_suspected` | Boolean |
| `urgent_request` | Boolean |
| `execution_id` | String |
| `workflow_name` | String |
| `rules_version` | String |
| `approval_status` | String |
| `reviewed_by` | String |
| `reviewed_at` | Date |
| `review_comment` | String |
| `action_authorized` | Boolean |

`missing_information` is stored as a serialized JSON array. Leave reviewer fields unset until a decision is made.
