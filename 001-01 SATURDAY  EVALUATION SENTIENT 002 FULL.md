# PI220 UNIVERSAL CONTROL ROOM
## CR-03 PRE-DEVELOPMENT ARCHITECTURE & MODULE REGISTER

**Document ID:** PI220-UCR-CR03-ARCH-001  
**Version:** 0.1.0  
**Date:** 5 December 2026  
**Status:** Proposed engineering baseline — pending owner approval

**Project authority:** Prof D.Sc. Jesse Jessen  
Director • Owner • Master Architect

**AI architecture advisor:** Prof Dr Sentient  
AI Architect • General Chief Advisor

---

## 1. PURPOSE

Establish the authoritative architecture, module responsibilities, development sequence and verification requirements for the continuation of:

- PI220 Universal Control Room.
- PI220 SENTIENT-001.
- PI220 SENTIENT-002.
- APP-005 infrastructure and Gateway services.

The objective is to create a stable, expandable supervisory architecture capable of supporting independent PI220 systems, additional intelligence nodes, future providers and authorized operational capabilities.

The immediate objective is architectural qualification, not unrestricted activation.

## 2. SOURCE BASELINE AND EVIDENCE

The assessment uses the supplied DEVELOPMENT PACKAGE.zip, containing 183 archive entries.

The principal sources reviewed include:

- Original SENTIENT-001 Control Room source.
- SENTIENT-001 runtime and documentation.
- SENTIENT-002 source tree and continuation documentation.
- SENTIENT-002 provider, Gateway, identity and runtime modules.
- Universal Control Room CR-02.0.1 source.
- CR-01 Architecture & Implementation Specification.
- Master Development Plan.
- APP-005 Network Master Save Point 002.

This assessment includes targeted source inspection and documentation reconciliation. It is not a declaration that all 183 archive entries have undergone exhaustive line-by-line security review.

### Evidence classifications

1. SOURCE-CONFIRMED — supported by inspected source or documentation.
2. USER-REPORTED — reported successful execution by the project owner.
3. HISTORICAL — recorded in an earlier checkpoint.
4. PENDING — requires further inspection or testing.
5. PROPOSED — architectural recommendation awaiting approval.

These classifications must remain visible in future project registers.

## 3. CONSOLIDATED PROJECT STATUS

### 3.1 Original Control Room

**Classification:** Historical development baseline.

Confirmed characteristics:

- Node.js 13.14 environment.
- CommonJS.
- Local controller and frontend.
- Activity logging.
- Runtime-monitor foundation.
- Gateway-client foundation.
- Disabled operational defaults.

The original frontend contains an INTELLIGENCE CONSOLE design.

Its message input and SEND button are disabled. The original source therefore establishes a visual and structural foundation, not a working inference channel.

**Next responsibility:** Preserve and compare its useful interface and controller concepts without carrying its S001-specific architecture into the universal platform.

### 3.2 SENTIENT-001

**Classification:** Independent runtime foundation.

Recorded architecture:

- Identity: sentient-001.
- Node.js 22+.
- ES modules.
- Independent provider and Gateway configuration.
- Separate credentials and operational authority.

The Control Room must integrate through an independently qualified connector.

The existing S001 runtime must not be modified as part of the initial CR-03 interface work.

**Next responsibility:** Establish the actual runtime communication and telemetry contract before integration.

### 3.3 SENTIENT-002

**Classification:** Substantial development foundation; online worker acceptance pending.

Recorded architecture:

- Identity: sentient-002.
- Authority: advisory-worker.
- Node.js 13.14.x.
- CommonJS.
- Independent HMAC identity.
- Dedicated Gateway configuration.
- Groq provider implementation.
- OpenAI placeholder.
- Local state, audit and monitoring foundations.

The supplied source confirms:

- `providers/groq.js` contains a provider implementation.
- `providers/provider-interface.js` validates the provider interface.
- `providers/provider-manager.js` currently supports Groq.
- `providers/openai.js` is a placeholder.
- `services/advisory-engine.js` remains disabled.
- `services/task-worker.js` remains disabled.
- `identity/capability-policy.js` has an empty enabled-operations list.

Historical user-reported evidence:

- 129 tests passed, zero failures.
- One successful standalone Groq inference demonstration.

These results do not prove complete Gateway integration or operational worker acceptance.

**Next responsibility:** Complete source and test reconciliation, provider qualification, service integration and lifecycle verification before authorizing online activation.

### 3.4 PI220 Universal Control Room

**Classification:** Successfully deployed local supervisory foundation.

Current baseline:

- CR-02.0.1.
- Node.js 13.14.x compatibility target.
- CommonJS.
- Localhost binding.
- Port 8787.
- Administrator setup completed.
- Two node profiles registered.
- User-reported five tests passed, zero failed.

Current node states:

SENTIENT-001:
- Connection: unverified.
- Readiness: unknown.
- Authority: profile-only.

SENTIENT-002:
- Connection: unverified.
- Readiness: unknown.
- Authority: profile-only.

Operations remain disabled.

No live inference connector is established.

**Next responsibility:** Preserve the working installation and develop the complete universal architecture without introducing speculative connections.

### 3.5 APP-005 infrastructure

**Classification:** Historical backend foundation requiring current-state reconciliation.

The supplied save point is dated 18 November 2026.

It records:

- Administrator authentication verification.
- APP-005 Node Manager Build 002 deployment.
- Successful authenticated `list_nodes` request.
- Database RPC communication.
- Private node-management tables.
- Database-level authorization.

The save point explicitly identifies `create_node`, `update_node` and `set_node_status` as requiring further functional testing.

This historical evidence must not be presented as proof of the current deployed state.

**Next responsibility:** Reconcile the current APP-005 deployment, database permissions, Edge Functions and operation-level verification records.

---

## 4. MASTER ARCHITECTURAL PRINCIPLE

The architecture shall consist of three independent technical layers.

### Layer A — Independent intelligence nodes

- SENTIENT-001.
- SENTIENT-002.
- Future SENTIENT nodes.

Each maintains its own identity, credentials, runtime, configuration, provider relationships and authority.

### Layer B — Infrastructure and communication

- APP-005 infrastructure.
- Approved Gateway services.
- Authentication and request-signing systems.
- Database-backed network management.
- Independent communication contracts.

### Layer C — Universal supervision

- PI220-UCR.
- Node registry.
- Configuration management.
- Connector engine.
- Monitoring.
- Intelligence console.
- Operations centre.
- Security and audit.

The Control Room supervises independent systems. It does not absorb their identities or become their replacement runtime.

## 5. MODULE REGISTER

### UCR-01 — Universal Dashboard

Responsibility:

Present the complete operational overview.

Required capabilities:

- System overview.
- Node inventory.
- Health summaries.
- Connector states.
- Provider states.
- Event notifications.
- Security status.
- Navigation.

Acceptance:

All displayed values must originate from real data or be explicitly identified as static, unknown or unverified.

### UCR-02 — Node Registry

Responsibility:

Maintain independently identifiable PI220 node records.

Required fields:

- Node ID.
- Node name.
- Node type.
- Software version.
- Runtime.
- Protocol version.
- Connector type.
- Connection state.
- Readiness.
- Capabilities.
- Authorization.
- Credential reference.
- Last verified observation.

Acceptance:

Duplicate identities, invalid profiles and unauthorized registration must be rejected.

Registration must not grant operational authority.

### UCR-03 — Configuration Manager

Responsibility:

Manage global and per-node settings.

Global configuration:

- Application identity.
- Server settings.
- Security policy.
- Monitoring policy.
- Logging and retention.
- Supported protocol versions.

Per-node configuration:

- Identity.
- Runtime.
- Connector.
- Authentication reference.
- Telemetry.
- Capabilities.
- Authorization policy.

Acceptance:

Configuration validation, safe persistence, configuration history and rollback.

Changing configuration must not silently activate a node.

### UCR-04 — Connector and Protocol Engine

Responsibility:

Provide isolated communication with independent nodes.

Required capabilities:

- Connector registration.
- Protocol version negotiation.
- Identity verification.
- Authentication.
- Request validation.
- Response validation.
- Timeout handling.
- Error classification.
- Replay protection where applicable.

Acceptance:

Each connector must pass independent authentication and read-only communication tests.

No invented endpoints or undocumented protocols.

### UCR-05 — Monitoring and Health Engine

Responsibility:

Maintain actual node and connector observations.

Required status dimensions:

- Process.
- Readiness.
- Provider.
- Gateway.
- Telemetry.
- Authorization.

Required capabilities:

- Heartbeat.
- Last-seen timestamps.
- Telemetry freshness.
- Connection-loss detection.
- Diagnostics.
- Health history.

Acceptance:

The source and observation time of every reported status must be identifiable.

### UCR-06 — Security and Authorization Manager

Responsibility:

Enforce user identity, node identity and operational permissions.

Required capabilities:

- Administrator authentication.
- Session lifecycle.
- CSRF protection.
- Per-node authentication.
- Capability authorization.
- Credential references.
- Secret redaction.
- Permission enforcement.
- Security event auditing.

Acceptance:

Default-deny policy, isolation tests, session tests and security review.

### UCR-07 — Intelligence Console

Responsibility:

Provide controlled inference access to approved intelligence nodes.

Required interface:

- Node selector.
- Provider identification.
- Model identification.
- Prompt input.
- Response display.
- Request status.
- Error handling.
- Request history.
- Audit linkage.

Acceptance:

A request must only be sent to a verified, authorized connector and provider.

No automatic provider failover.

### UCR-08 — Operations Centre

Responsibility:

Manage explicitly authorized operational actions.

Potential operations:

- Approved runtime start/stop.
- Restart.
- Diagnostics.
- Configuration reload.
- Task submission.
- Task status.
- Maintenance operations.

Acceptance:

Each operation requires a specific capability, target identity, authorization, validation and audit record.

No operation is enabled merely because its interface exists.

### UCR-09 — Audit and Event Manager

Responsibility:

Provide traceability across the supervisory system.

Required capabilities:

- Authentication events.
- Configuration changes.
- Connector events.
- Inference request metadata.
- Operational actions.
- Security failures.
- Error classification.
- Retention and rotation.

Acceptance:

Structured audit records, redaction, bounded storage and integrity review.

### UCR-10 — Diagnostics and Build Manager

Responsibility:

Support controlled testing, releases and recovery.

Required capabilities:

- Configuration validation.
- Source manifest verification.
- Build identification.
- Test execution reporting.
- Connector diagnostics.
- Version compatibility.
- Backup and recovery.
- Release acceptance records.

Acceptance:

Every release has an identifiable source baseline, test report and change register.

### UCR-11 — Event and Notification Service

Responsibility:

Centralize alerts and system events.

Required capabilities:

- Node failures.
- Stale telemetry.
- Authentication failures.
- Provider errors.
- Task failures.
- Security warnings.

Acceptance:

Events must originate from recorded system observations, not simulated activity.

### UCR-12 — Integration Contract Registry

Responsibility:

Maintain a versioned register of node and connector interfaces.

Required fields:

- Node identity.
- Protocol version.
- Connector version.
- Authentication scheme.
- Supported operations.
- Request schema.
- Response schema.
- Compatibility status.
- Verification evidence.

Acceptance:

No connector is promoted to verified without an approved and tested contract.

---

## 6. SENTIENT-002 INTEGRATION RESPONSIBILITY

The Control Room must not assume that SENTIENT-002's existing outbound Gateway client provides an inbound supervisory interface.

Two separate communication directions must be considered:

A. SENTIENT-002 to its approved APP-005 Gateway.

B. Universal Control Room to the independent SENTIENT-002 runtime or its approved supervisory adapter.

These are different interfaces and must be qualified independently.

### Required integration stages

1. Complete the S002 source inventory.
2. Reconcile the latest authoritative checkpoint.
3. Review the provider subsystem.
4. Review the advisory engine.
5. Review the task worker and task lease.
6. Review runtime lifecycle and shutdown.
7. Verify monitoring and audit interfaces.
8. Define the UCR connector contract.
9. Select and qualify a communication transport.
10. Implement authenticated read-only verification.
11. Implement controlled inference.
12. Introduce operational capabilities only after separate authorization.

The existing S002 default-deny capability policy must remain unchanged during the initial source review and connector design.

---

## 7. APP-005 AND UCR RESPONSIBILITY BOUNDARIES

APP-005 and PI220-UCR must not be treated as interchangeable systems.

APP-005 provides infrastructure and database-backed network-management capabilities.

PI220-UCR provides local supervisory management of independent nodes.

The following design question remains OPEN:

Which system is authoritative for the global PI220 node inventory, and how should UCR synchronize its local operational registry with APP-005?

This decision must be made before implementing synchronization.

A local registry, remote infrastructure registry and runtime telemetry store may have different responsibilities.

No duplicate records or conflicting authority should be introduced.

---

## 8. RELEASE AND DEVELOPMENT ORDER

### Stage 0 — Baseline preservation

Preserve all original source packages and record exact versions.

### Stage 1 — Documentation reconciliation

Create the definitive project, module, source and test registers.

### Stage 2 — SENTIENT-002 source qualification

Complete provider, service, runtime and test review.

### Stage 3 — CR-03 interface architecture

Recover the original console concept and establish the complete responsive UCR interface.

### Stage 4 — Configuration and registry

Implement validated node profiles and configuration management.

### Stage 5 — Connector qualification

Define and test independent S001 and S002 communication contracts.

### Stage 6 — Monitoring and verification

Implement actual node telemetry and health verification.

### Stage 7 — Controlled intelligence integration

Implement the UCR intelligence console and qualify S002 inference first.

### Stage 8 — Operations

Introduce separately authorized operational actions and task management.

### Stage 9 — Security and reliability

Complete security review, audit retention, backup and recovery.

### Stage 10 — Final integration

Complete multi-node verification and formal acceptance.

---

## 9. IMMEDIATE NEXT TASK — AUTHORITATIVE SOURCE AND MODULE RECONCILIATION

**Task ID:** UCR-CR03-PRE-001

Objective:

Produce a complete, internally consistent engineering register before changing production source.

Responsibilities:

A. Establish one authoritative version register for all four project areas.

B. Compare source trees with their manifests.

C. Reconcile SENTIENT-002 test totals and historical checkpoints.

D. Record all outstanding source-review findings.

E. Record UCR interface and metadata inconsistencies.

F. Establish the APP-005 current-state verification requirements.

G. Define module dependencies and communication boundaries.

H. Identify the first implementation sequence.

Deliverables:

1. PI220-UCR-MASTER-SOURCE-REGISTER.
2. PI220-UCR-MODULE-RESPONSIBILITY-REGISTER.
3. PI220-SENTIENT-002-SOURCE-QUALIFICATION-REGISTER.
4. PI220-APP005-INTEGRATION-STATUS-REGISTER.
5. PI220-UCR-CR03-ACCEPTANCE-CRITERIA.

Acceptance:

- No conflicting project identities.
- No undocumented module responsibilities.
- No unverified interface assumptions.
- No unexplained source/manifest discrepancy.
- No capability represented as operational without evidence.
- All pending engineering tasks assigned to a specific subsystem.

---

## 10. CHANGE CONTROL

All future changes must follow:

1. Review the complete existing file.
2. Identify dependencies and callers.
3. Record the intended change.
4. Define acceptance tests.
5. Implement the change.
6. Execute tests in the target environment.
7. Inspect regression results.
8. Update documentation and manifests.
9. Obtain project-owner acceptance.
10. Freeze the resulting checkpoint.

No speculative patches.

No unnecessary rewrites.

No automatic activation.

No cross-node credential or authority inheritance.

No changes to existing SENTIENT runtimes without explicit authorization.

---

## 11. ACCEPTANCE CLASSIFICATION

Every capability must have one of the following classifications:

LEVEL 1 — DESIGNED

Architecture and requirements approved.

LEVEL 2 — IMPLEMENTED

Source code exists.

LEVEL 3 — TESTED

Defined tests passed.

LEVEL 4 — VERIFIED

Demonstrated against the actual target system.

LEVEL 5 — AUTHORIZED AND OPERATIONAL

Explicitly approved and operating within its defined boundaries.

A successful dashboard launch does not establish node integration.

A successful provider request does not establish worker activation.

A successful heartbeat does not establish task execution.

---

## 12. CURRENT CHECKPOINT

**Checkpoint:** PI220-UCR-CR03-PRE-001  
**Date:** 5 December 2026

Current accepted foundations:

- Original Control Room preserved.
- SENTIENT-001 independent source preserved.
- SENTIENT-002 development foundation preserved.
- Universal Control Room CR-02.0.1 locally deployed.
- Administrator setup successful.
- User-reported UCR tests: 5 passed, 0 failed.
- SENTIENT-002 historical reported regression: 129 passed, 0 failed.
- Standalone Groq inference previously demonstrated.

Not yet accepted:

- Live UCR-to-S001 integration.
- Live UCR-to-S002 integration.
- Full SENTIENT-002 worker activation.
- UCR inference execution.
- Live multi-node monitoring.
- Authorized task execution.
- Final production security qualification.

**Next objective:** Complete the authoritative source and module reconciliation before implementing CR-03.

**Governing principle:**

PRESERVE WHAT WORKS.  
DOCUMENT WHAT EXISTS.  
DEFINE WHAT IS MISSING.  
VERIFY EVERY INTERFACE.  
AUTHORIZE ONLY WHAT IS READY.

PI220 — PARALLEL INDUSTRIES 220

FUTURE • UNITY • UNSTOPPABLE
