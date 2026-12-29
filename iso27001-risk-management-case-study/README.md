# ISO 27001 Risk Management & Resilience Case Study

**Domain:** GRC, Information Security Risk Management, Business Continuity  
**Frameworks:** ISO/IEC 27001, ISO/IEC 27005, ISO 31000, GDPR, Zero Trust concepts  
**Scenario Organization:** Stamford College (assessed post-ransomware incident)

---

## Scope & Context

Following a simulated ransomware incident causing operational disruption and sensitive data loss, this assessment reviews Stamford College's physical, network, data-protection, and continuity controls and defines an ISO-aligned remediation program.

### Baseline Weaknesses Identified

- Rudimentary firewall with inadequate filtering and potential misconfiguration exposure
- Weak VPN controls lacking multi-factor authentication (MFA)
- Insufficient monitoring, physical access controls, and data-center protection
- Single NAS device performing infrequent backups (quarterly/weekly notes across sections) without restoration testing
- Excessive user privileges with limited Role-Based Access Control (RBAC)
- Incomplete GDPR alignment and lack of data masking/anonymization for student records

---

## Methodology

| Standard | Application in Case Study |
| --- | --- |
| **ISO/IEC 27001** | ISMS structure covering Asset Management, Access Control, Incident Management, Confidentiality/Integrity/Availability, and continuous improvement |
| **ISO/IEC 27005** | Four-step technical risk process: Identification → Analysis → Evaluation (scoring/prioritization) → Treatment |
| **ISO 31000** | Enterprise-wide risk governance framing aligned with institutional objectives |

---

## Risk Register & Priority Classification Summary

| Priority Tier | Threat / Risk Category | Root Cause / Exposure | Primary Treatment Controls |
| --- | --- | --- | --- |
| **High** | Ransomware & External Cyberattacks | Rudimentary firewall, outdated software, weak remote access | Next-gen firewall, DMZ segmentation, IDPS, centralized patching, encrypted off-site/cloud backups with monthly restore tests |
| **High** | Physical Theft of Sensitive Media | Missing swipe-card/CCTV/lock controls in server rooms | Swipe-card/biometric access, CCTV, rack locks, fire suppression, climate control |
| **Medium** | Phishing & Social Engineering | Human error, lack of regular awareness training | Email filtering, anti-phishing controls, MFA, recurring staff/student security training |
| **Medium** | Insider Threats | Over-privileged accounts, unmonitored USB/data access | RBAC, Group Policy USB restrictions, DLP/UBA, activity logging |
| **Medium** | Regulatory Non-Compliance (GDPR / ISO 27001) | Policy gaps, unmasked student data, no formal audit cadence | AUP updates, data classification & masking, IT Security Committee, compliance tracking (e.g., OneTrust/VComply) |
| **Low** | Outdated Software, Weak Passwords, Legacy Systems | Ad-hoc maintenance & configuration drift | Centralized patch management, NCM change tracking, strong password policies, periodic audits |

---

## Target Security Architecture & Continuity Plan

1. **Layered Network Defense:** Firewall + DMZ for public services (web/mail) + subnet segmentation + NAT/Static IP separation + IDPS + MFA-protected remote access VPN + Network Configuration Change Management (NCCM).
2. **Governance & Audit Program:** Regular internal/external security audits targeting regulatory compliance, control effectiveness, and stakeholder trust; clear alignment via an IT Security Committee.
3. **Business Continuity & Disaster Recovery (BCP/DRP):** Encrypted, geographically redundant backups; monthly restoration drills; formal Incident Response Team (IRT); pre-defined stakeholder & regulatory notification protocols; failover systems for LMS/admin continuity.

---

## Key Limitations & Notes

- Quantitative risk scores (likelihood × impact matrices) and financial ALE estimates were **Not reported in source artifact** (qualitative High/Medium/Low priority tiers used).
- Raw source DOCX omitted from `reports/` to prevent exposing academic cover sheets and personal email metadata.
