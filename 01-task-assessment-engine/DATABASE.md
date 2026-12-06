# Data table: `task_assessments`

Create 21 custom columns in n8n Data Tables. Do not manually add id, createdAt or updatedAt; n8n supplies these.

| Column | Type |
|---|---|
| `employee` | String |
| `task` | String |
| `department` | String |
| `status` | String |
| `days_overdue` | Number |
| `priority` | String |
| `alert_required` | Boolean |
| `missing_information` | String |
| `recommended_action` | String |
| `human_review_required` | Boolean |
| `security_risk_detected` | Boolean |
| `security_risk_description` | String |
| `assessment_key` | String |
| `execution_id` | String |
| `workflow_name` | String |
| `rules_version` | String |
| `approval_status` | String |
| `reviewed_by` | String |
| `reviewed_at` | Date |
| `review_comment` | String |
| `action_authorized` | Boolean |

`missing_information` is stored as a serialized JSON array. Leave reviewer fields unset until a decision is made.
