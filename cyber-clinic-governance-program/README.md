# University Cyber Clinic Governance Program

**Domain:** Security Governance, Operating Model Design, Incident Response  
**Frameworks & Statutes:** NIST SP 800-61r2, NCSC Incident Management, UK GDPR, Data Protection Act 2018, Computer Misuse Act 1990, (ISC)² Code of Ethics

---

## Executive Summary

A governance blueprint for establishing a supervised **Cyber Clinic** serving internal stakeholders (students, academic staff) and external beneficiaries (individuals, SMEs), paired with a structured **pre-attack prevention** and **post-attack incident response** operating model.

---

## Operating Model & Service Catalog

| Stakeholder Group | In-Scope Clinic Services |
| --- | --- |
| **Learners / Analysts** | Supervised vulnerability & incident triage, applied industry-aligned workflows |
| **Institutional Staff** | Phishing, password hygiene, data protection training, research-data hardening guidance |
| **Individuals** | Guidance on passwords, MFA, fraud prevention, account recovery support |
| **SMEs / Local Organizations** | Basic vulnerability scanning, security testing, system hardening advice, IR/recovery playbooks |

### Core Governance & Liability Risks

| Risk Area | Operational Impact | Mandatory Control |
| --- | --- | --- |
| Confidentiality & Data Leaks | Exposure of client/SME records or student data | Strict RBAC, least privilege, encryption, NDAs / confidentiality agreements, UK GDPR compliance |
| Quality of Advice | Inaccurate or incomplete remediation guidance | Qualified specialist supervision, SOPs, peer validation, structured training |
| Legal Liability | Unauthorized testing or regulatory breach | Explicit written consent, defined scope of service, acceptable-use policy, Computer Misuse Act 1990 compliance |
| Resource / Scalability Limits | Overload degrading supervision quality | Realistic intake caps, funding/infrastructure planning, continuous review |
| Expectation Management | Clients assuming commercial MSSP/SLA guarantees | Clear disclaimers, scoped engagement letters, professional ethics ((ISC)² principles) |

---

## Pre-Attack vs. Post-Attack Control Lifecycle

### Pre-Attack Controls (Preventive & Detective)
- **Individuals:** Strong passwords + MFA, phishing/social-engineering awareness, OS patching, home network hardening
- **Organizations:** Formal security management controls, employee awareness training, patch management & hardening, EDR/SIEM telemetry, encrypted offline/immutable backups

### Post-Attack Incident Response (NIST SP 800-61r2 / NCSC)
1. **Identification & Containment:** Isolate affected hosts, reset compromised credentials, block malicious traffic
2. **Evidence Preservation:** Acquire forensic images and maintain integrity logs for legal defensibility
3. **Eradication & Recovery:** Remove malware, remediate root vulnerabilities, restore from clean verified backups
4. **Incident Reporting:** Notify the ICO within **72 hours** for reportable personal data breaches under UK GDPR
5. **Post-Incident Review:** Conduct lessons-learned workshops to harden controls and update playbooks

---

## Ethical & Professional Trade-Offs

- **Privacy vs. Monitoring:** Proportionate telemetry with transparency and data minimization (UK GDPR)
- **Responsible Disclosure:** Coordinated vulnerability reporting without exploitation or public panic
- **Security vs. Usability/Cost:** Balancing control strength against resource constraints and stakeholder trust

*Note: Quantitative clinic staffing budgets, SLA targets, and KPI metrics are **Not reported in source artifact**. Raw DOCX omitted from `reports/`.*
