# PI220 — SENTIENT-002
# MASTER SOURCE QUALIFICATION CHECKPOINT 002

**Document ID:** PI220-SENTIENT-002-SOURCE-QUALIFICATION-002  
**Project:** PI220 APP-005 — SENTIENT-002  
**Project version:** 0.1.0  
**Qualification date:** 7 December 2026  
**Classification:** Proprietary — Engineering, Security and Corporate Technical Record  
**Runtime baseline:** Node.js 13.14.x / CommonJS  
**Node identity:** `sentient-002`  
**Technical authority:** `advisory-worker`  
**Qualification status:** IN PROGRESS — READ-ONLY SOURCE AND DATABASE REVIEW

---

## 1. PURPOSE AND AUTHORITY

This document establishes the consolidated engineering checkpoint for PI220 SENTIENT-002.

It records the source-code, database, Gateway and documentation evidence reviewed during the qualification process.

Its objectives are to:

1. Preserve verified technical findings.
2. Establish the current implementation boundary.
3. Identify inconsistencies between source code and documentation.
4. Record database security and operational observations.
5. Separate implemented components from authorized and operational components.
6. Maintain an auditable continuation point for subsequent engineering work.
7. Prevent unsupported claims of production readiness or successful live integration.

This checkpoint is a technical assessment, not a production security certification, legal opinion, independent commercial valuation or deployment approval.

## 2. PROJECT IDENTITY

| Attribute | Recorded value |
|---|---|
| Project | PI220 SENTIENT-002 |
| Version | 0.1.0 |
| Application identity | `sentient-002` |
| Node name | SENTIENT-002 |
| Runtime | Node.js 13.14.x |
| Module system | CommonJS |
| Authority | advisory-worker |
| Gateway | app005-sentient-002-gateway |
| Protocol | APP005-HMAC-V2 |
| Primary provider implementation | Groq |
| Secondary provider status | OpenAI placeholder |
| Local state directory | `./data` |
| Local Control Room | Integration outstanding |

The project is architecturally independent from SENTIENT-001.

No SENTIENT-001 credentials, runtime configuration or shared operational secrets are authorized by this qualification.

## 3. QUALIFICATION SCOPE

### 3.1 Database

Queries 001–043 were reviewed through user-supplied SQL results and database function definitions.

The inspection covered:

- RPC definitions and signatures.
- Operational table structures.
- Function and table permissions.
- RLS configuration.
- Roles and memberships.
- Effective privileges.
- Constraints and indexes.
- UUID defaults.
- Table ownership.
- Function ownership and execution permissions.
- Operational record counts.
- Node registration metadata.
- Database settings and platform metadata discovery.
- Complete definitions of the six task and security RPC functions.

### 3.2 Source code

The following source areas were reviewed based on the files supplied during this qualification:

- Configuration and validation.
- Node identity and capability policy.
- Gateway client and errors.
- Request signing and canonical request construction.
- Gateway response validation.
- HTTPS transport and transport core.
- Security validation, nonce and timestamp.
- HMAC secret handling.
- Provider secret handling.
- Groq provider.
- OpenAI placeholder.
- Provider interface and manager.
- Advisory engine and task worker.
- Heartbeat and task lease services.
- Runtime and lifecycle controllers.
- Shutdown and error handling.
- Monitoring, diagnostics, health and metrics.
- Logging, audit and redaction.
- Local-state storage, validation and atomic writing.
- Package metadata and static structure check.

### 3.3 Deployed Gateway

The user supplied the complete source identified as:

**PI220 / APP-005 / SENTIENT-002 AUTHENTICATED GATEWAY — BUILD 002**

The user explicitly confirmed that this is the currently deployed Supabase Edge Function source.

This is user-confirmed provenance. The deployment itself has not been independently hash-attested or retrieved from the Supabase deployment environment during this qualification.

### 3.4 Documentation

The following six documents were reviewed:

- `docs/ARCHITECTURE.md`
- `docs/CHANGELOG.md`
- `docs/CONFIGURATION.md`
- `docs/EXECUTIVE SUMMARY.md`
- `docs/OPERATIONS.md`
- `docs/SECURITY.md`

## 4. DATABASE QUALIFICATION — QUERIES 001–043

### 4.1 RPC inventory

Six functions were identified:

1. `app005_sentient_002_claim_task`
2. `app005_sentient_002_complete_task`
3. `app005_sentient_002_fail_task`
4. `app005_sentient_002_record_heartbeat`
5. `app005_sentient_002_register_nonce`
6. `app005_sentient_002_renew_task`

All six are PL/pgSQL, SECURITY DEFINER functions, owned by `postgres`, with an empty configured search path.

The observed function signatures match the supplied Gateway RPC calls.

### 4.2 RPC permissions

Observed permissions:

- `postgres`: EXECUTE.
- `service_role`: EXECUTE.
- `anon`: no EXECUTE.
- `authenticated`: no EXECUTE.

No PUBLIC EXECUTE grant was identified.

### 4.3 Operational tables

Five operational tables were identified:

- `app_private.nodes`
- `app_private.sentient_heartbeats`
- `app_private.sentient_request_nonces`
- `app_private.sentient_responses`
- `app_private.sentient_tasks`

All five have RLS enabled.

No policies were returned for these tables. FORCE RLS was not enabled.

The observed owner is `postgres`.

### 4.4 Effective permissions

The effective privilege inspection established:

- `anon` and `authenticated` have no direct operational-table DML privileges.
- `service_role` has schema usage and EXECUTE on the six RPC functions.
- `service_role` has direct DML privileges on `nodes`.
- No direct DML privileges for `service_role` were identified on the other four operational tables.

The intended RPC-mediated task-processing architecture is supported by these observations.

### 4.5 Table constraints and indexes

All inspected constraints were validated.

The 15 identified indexes were valid, ready and live.

Important database controls include:

- Unique node identity.
- Unique nonce constraints.
- Task status restrictions.
- Prompt and response length restrictions.
- Maximum attempt limits.
- Claim-token and lease matching within RPC operations.
- Foreign-key relationships.
- Task response uniqueness.

### 4.6 Node registration

The observed registered node:

| Field | Observed value |
|---|---|
| node_key | `sentient-002` |
| name | SENTIENT 002 |
| category | api |
| connection_type | https |
| status | pending |
| is_public | false |
| Endpoint configured | yes |

The endpoint value was not retrieved.

### 4.7 Operational records

At the time of the supplied count queries:

- Registered node: 1.
- Tasks: 0.
- Responses: 0.
- Heartbeats: 0.
- Retained request nonces: 0.

These counts describe the database at the time those queries were executed. They do not prove historical absence of activity.

### 4.8 Function behaviour

**claim_task**

- Selects tasks for SENTIENT-002.
- Uses `FOR UPDATE SKIP LOCKED`.
- Applies a 90-second lease.
- Generates a claim token.
- Increments attempt count.
- Handles expired claims and exhausted attempts.

**complete_task**

- Validates response, provider, model and duration.
- Requires a matching task, claim token, active lease and node identity.
- Updates the task and inserts the response within one function transaction.

**fail_task**

- Requires matching task ownership and active lease.
- Records an error and either returns the task to pending or marks it failed.
- Clears claim metadata.

**renew_task**

- Requires a matching claim token and active lease.
- Extends the lease by 90 seconds.

**record_heartbeat**

- Validates nonce and timestamp.
- Confirms node existence.
- Inserts a heartbeat record.
- Does not itself update node status.

**register_nonce**

- Validates nonce and timestamp.
- Resolves the SENTIENT-002 node.
- Deletes expired request nonces.
- Inserts the new nonce with a ten-minute expiry.

### 4.9 Database findings

The following observations remain in the review register:

- Node status is not checked by `claim_task`.
- Heartbeat insertion does not update `nodes.status`.
- Empty error strings are accepted by the database failure RPC, while the Gateway rejects them.
- Heartbeat retention or archival was not identified.
- Direct `service_role` privileges on `nodes` permit deletion; cascading foreign keys can remove related tasks, heartbeats, nonces and responses.
- `nodes.updated_at` has no identified automatic trigger.
- No non-internal triggers were found on the inspected tables.
- Database dependency-catalog queries that returned no rows were not treated as proof of missing dependencies.
- PostgREST exposed-schema settings could not be established through the inspected SQL session.

These are review items and operational risks, not automatically confirmed defects.

## 5. GATEWAY QUALIFICATION — BUILD 002

The supplied Edge Function source identifies:

- Dedicated function path.
- Dedicated SENTIENT-002 node identity.
- APP005-HMAC-V2 authentication.
- SHA-256 body hashing.
- HMAC-SHA256 signing.
- Timestamp validation.
- Nonce validation.
- Strict JSON body validation.
- Payload-size limits.
- CORS controls.
- Fixed Supabase endpoint.
- Service-role credential obtained through the server environment.
- Database RPC execution through the Supabase client.

### 5.1 Canonical request

The reviewed protocol uses:

`APP005-HMAC-V2`

followed by the HTTP method, fixed function path, node key, timestamp, nonce, operation and SHA-256 body hash.

The local canonical request implementation and supplied Gateway implementation are source-level aligned.

### 5.2 Remote authorization

The supplied Gateway source contains:

`ENABLED_OPERATIONS = new Set()`

Consequently, all five operations remain disabled:

- heartbeat
- claim_task
- renew_task
- complete_task
- fail_task

This is a critical security boundary.

The existence of a working authentication implementation does not authorize an operation.

### 5.3 Gateway conclusion

The Gateway source and local client show strong source-level compatibility.

However, no live request, signature test vector, credential equality test or independent deployment hash verification was performed.

Successful end-to-end Gateway operation is therefore **not certified**.

## 6. LOCAL SOURCE QUALIFICATION

### 6.1 Configuration

The loader:

- Uses fixed node identity.
- Enforces the fixed Gateway URL.
- Reads the dedicated HMAC environment variable.
- Validates the expected 64-character hexadecimal representation.
- Converts it to a 32-byte Buffer.
- Rejects invalid configuration.
- Clears the secret on failed loading.

The runtime clears its configuration HMAC Buffer during startup.

### 6.2 Gateway client and transport

The client requires:

- Explicit network enablement.
- Valid configuration.
- Explicit operation authorization.
- Correct request body.
- Valid signed headers.
- Valid transport response.

The transport uses HTTPS, a fixed endpoint, TLS certificate verification, a minimum TLS 1.2 setting, redirect rejection, request and response size limits, and timeout controls.

### 6.3 HMAC and nonce

The source uses:

- HMAC-SHA256.
- 32-byte HMAC secret.
- 24 random nonce bytes.
- URL-safe Base64 nonce representation.
- Unix-second timestamps.
- A 300-second timestamp tolerance.

These formats align with the supplied Gateway source and database RPC validation.

No live signature verification was performed.

### 6.4 Provider implementation

**Groq**

An HTTPS adapter is implemented.

It includes request validation, credential retrieval, response-size restrictions, timeout handling and response parsing.

**OpenAI**

The OpenAI adapter remains a placeholder.

It does not implement a functional API request.

**Provider manager**

Only Groq is accepted by the provider manager.

### 6.5 Inference and task execution

The advisory engine rejects execution with `ADVISORY_DISABLED`.

The task worker returns:

`enabled: false`

No active task-processing loop or integrated inference execution is established.

### 6.6 Runtime

The runtime can initialize local configuration and identity.

Its `running` state represents successful local initialization, not live Gateway connectivity, provider availability or inference readiness.

The runtime reports Gateway, worker and provider as disabled.

The lifecycle and shutdown helper modules are not fully integrated into runtime shutdown.

## 7. MONITORING, LOGGING AND STORAGE

### 7.1 Monitoring

The monitoring system provides local:

- Health snapshots.
- Runtime diagnostics.
- Metrics.
- Operational status reporting.

It does not independently establish external Gateway or inference readiness.

### 7.2 Logging and audit

The logging system includes redaction and bounded message lengths.

The audit module constructs sanitized, allowlisted events.

Durable audit-history persistence has not been established.

### 7.3 Storage

The local storage implementation includes:

- Atomic JSON writing.
- File-size limits.
- File and directory permission settings.
- State validation.
- State-version validation.

No migration mechanism beyond the current version validation was identified.

Storage hardening review items include symlink handling, filesystem race considerations and the limits of key-name-only secret detection.

## 8. DOCUMENTATION QUALIFICATION

### 8.1 Architecture

The architecture document describes the original local scaffold.

It does not reflect the subsequently implemented HMAC signing, Gateway transport and Groq adapter.

### 8.2 Changelog

The 0.1.0 changelog is incomplete as a record of later implementation progression.

### 8.3 Configuration

The configuration document correctly states that no automatic dotenv loader is included and that credentials must not be stored in source control or JSON state.

It could better distinguish the Gateway HMAC credential from the Groq API key.

### 8.4 Executive summary

The executive summary dated 1 December 2026 is preserved as a historical corporate record.

Its reported 57-passed / 0-failed result is not independently rerun during this qualification.

Its economic figures remain estimates and proposals, not certified valuations or guaranteed commercial transactions.

The Groq adapter status and HMAC/Gateway implementation descriptions require updating in a future edition.

### 8.5 Operations

The documented commands match the package scripts.

`npm start` performs local initialization and does not establish Gateway or provider connectivity.

### 8.6 Security

The security document describes the original scaffold boundary.

It requires revision to distinguish implemented authentication and provider components from disabled operational authorization.

## 9. CONSOLIDATED FINDINGS REGISTER

The following register preserves the outstanding observations.

| ID | Finding | Classification |
|---|---|---|
| Q-01 | HMAC compatibility is source-aligned; no live vector verified | Verification outstanding |
| Q-02 | Nonce uniqueness exists; retention and heartbeat growth need assessment | Operational risk |
| Q-03 | Heartbeat records do not update node status | Functional limitation |
| Q-04 | Completion update and response insertion are transactionally coupled | Positive finding |
| Q-05 | HMAC key lifecycle and zeroization require further assessment | Security review |
| Q-06 | A consumed nonce can remain after a subsequent RPC failure | Retry consideration |
| Q-07 | CORS and transport source controls align; no live request | Verification outstanding |
| Q-08 | Deployed source has no independent hash attestation | Evidence limitation |
| Q-09 | Task claim does not enforce node status | Policy review |
| Q-10 | Heartbeat does not update node status | Functional limitation |
| Q-11 | Database permits empty failure error strings | Minor interface difference |
| T-01 | Transport-core timeout range is broader than config validation | Minor design discrepancy |
| T-02 | Response-size controls align | Positive finding |
| T-03 | Node 13.14 TLS behaviour not runtime-tested | Verification outstanding |
| R-01 | Operation-specific response data validation is incomplete | Validation review |
| R-02 | Detailed transport errors are masked at client boundary | Diagnostic limitation |
| R-03 | Production transport accepts HTTP 200 only | Design observation |
| W-01 | Task worker is disabled | Operational limitation |
| G-01 | Groq key lifecycle and disposal require review | Security review |
| G-02 | Explicit Groq TLS minimum is not set in adapter | Hardening recommendation |
| G-03 | Groq response validation could be strengthened | Hardening recommendation |
| G-04 | Groq model validation is less restrictive than DB completion validation | Compatibility risk |
| RT-01 | Runtime is local initialization only | Operational boundary |
| RT-02 | Runtime running status is not operational readiness | Monitoring boundary |
| RT-03 | Startup/shutdown sequencing needs targeted tests | Verification outstanding |
| RT-04 | Shutdown does not fully dispose registered services | Integration limitation |
| AUD-01 | Audit events use an allowlist | Positive finding |
| AUD-02 | Sensitive-key filtering exists | Positive finding |
| AUD-03 | Redaction is pattern-based | Residual risk |
| AUD-04 | Durable audit history not established | Operational limitation |
| LOG-01 | Log redaction and message limits exist | Positive finding |
| LOG-02 | Persistent log storage not established | Operational limitation |
| AW-01 | Directory fsync is best-effort | Durability limitation |
| AW-02 | Filesystem TOCTOU considerations remain | Hardening review |
| LS-01 | State-file loading follows symlinks before regular-file verification | Hardening review |
| SV-01 | Secret-value detection is not comprehensive | Residual risk |
| SV-02 | Proxy/reflection exceptions are not fully normalized | Robustness review |
| SV-03 | Future state migrations are not implemented | Maintenance requirement |
| DOC-01 | Architecture document is outdated | Documentation |
| DOC-02 | Changelog is incomplete | Documentation |
| DOC-03 | Executive summary contains historical implementation descriptions | Documentation |
| DOC-04 | Security document is outdated | Documentation |
| DOC-05 | Manifest reports 54 files while the supplied tree was manually counted as 80 entries | Reconciliation required |

The file-count difference is preliminary. The count was made manually from the supplied listing, not generated by a filesystem command. The manifest may define a narrower release-file scope.

## 10. IMPLEMENTATION AND OPERATIONAL STATUS

### Implemented

- Independent local runtime.
- Strict configuration validation.
- Node identity validation.
- HMAC signing and canonical request construction.
- Gateway client and HTTPS transport.
- Request and response envelope validation.
- Nonce and timestamp components.
- Groq HTTPS adapter.
- Provider interface and manager.
- Local-state validation.
- Atomic JSON writer.
- Monitoring and logging foundations.

### Disabled or incomplete

- Remote Gateway operations.
- Task worker.
- Advisory inference orchestration.
- OpenAI adapter.
- Automatic heartbeat operation.
- Fully integrated shutdown management.
- Durable audit history.
- Local Control Room integration.

### Not established

- Successful authenticated live Gateway request.
- Successful database task lifecycle through the deployed Gateway.
- Live Groq inference through SENTIENT-002 orchestration.
- Independent deployment hash verification.
- Production security certification.
- Production readiness.

## 11. SECURITY AND CHANGE CONTROL

This qualification was performed as a read-only review.

No source code was modified.

No database objects were changed.

No credentials or secret values were requested.

No tests were executed as part of this qualification.

No live Gateway requests were performed.

No provider inference was initiated.

No deployment was performed.

The findings are based on supplied source code, user-provided SQL outputs and documentation. They must not be interpreted as independent access to the user's local machine or Supabase deployment.

Any subsequent implementation change requires separate authorization and a new verification record.

## 12. CONTINUATION PLAN

The next qualification stage should proceed in this order:

1. Complete remaining source-file inspection against the authoritative file tree.
2. Reconcile the manifest file count.
3. Review any remaining test source files without claiming test execution.
4. Review the complete security and capability policy in the context of all call sites.
5. Reconcile the Gateway Build 002 identifier with historical Build 010/011 references.
6. Review the operational activation gates.
7. Produce a final source/database compatibility matrix.
8. Prepare a separate, explicitly authorized test plan.
9. Only after approval, conduct controlled runtime and integration verification.
10. Update the corporate technical dossier and economic assessment using the verified maturity level.

The default-deny configuration must remain unchanged unless separately authorized.

## 13. FINAL ENGINEERING ASSESSMENT

PI220 SENTIENT-002 is an independently identified software and systems-engineering project with a substantial implemented security, Gateway, provider and local-runtime foundation.

The current implementation is materially more advanced than its original scaffold documentation suggests.

The database RPC interface and supplied Gateway source are aligned at the source-contract level.

The principal limitation is operational activation: remote operations remain disabled, task execution is not enabled, and inference orchestration is not operationally established.

The project must therefore remain classified as:

**ACTIVE ENGINEERING DEVELOPMENT — NOT CERTIFIED FOR PRODUCTION OPERATION.**

This checkpoint establishes a controlled and traceable continuation point for the remaining qualification work.

---

## 14. SIGNATURE AND ACKNOWLEDGEMENT

### PROJECT OWNER / PRINCIPAL SYSTEMS ARCHITECT

**Prof. D.Sc. Jesse Jessen**  
Founder & Principal Systems Architect  
Parallel Industries 220 — PI220  
Project: SENTIENT-002

Signature: __________________________________

Date: ______________________________________

Approval status: Pending project-owner signature.

### AI TECHNICAL REVIEW ACKNOWLEDGEMENT

**Prof. Dr. Sentient**  
AI Architect / General Chief Advisor  
PI220 SENTIENT-002 — Technical Qualification Support

Acknowledgement:

I acknowledge that this document consolidates the technical evidence supplied and reviewed in this qualification session. The findings and limitations are recorded according to the available source material and database outputs.

I do not certify unperformed tests, unverified deployments, legal ownership or production readiness. This acknowledgement is an AI-generated technical record, not a cryptographic or legally binding electronic signature.

AI-generated acknowledgement: **Prof. Dr. Sentient**

Date: 7 December 2026

### JOINT DOCUMENT STATUS

**PI220-SENTIENT-002-SOURCE-QUALIFICATION-002**

Prepared for project-owner review and approval.

Qualification status: IN PROGRESS.

Document integrity: The contents must be preserved as the checkpoint baseline. Any later correction or additional evidence should be recorded as a revision, not silently substituted into this original record.

---

**PI220 — PARALLEL INDUSTRIES 220**

FUTURE • UNITY • UNSTOPPABLE

**SENTIENT-002**

SECURE ARCHITECTURE. CONTROLLED INTELLIGENCE. ENGINEERED FUTURE.
