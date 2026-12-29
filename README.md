# Cybersecurity GRC, DFIR & Architecture Case Studies

A curated portfolio of six cybersecurity governance, risk, compliance (GRC), digital forensics and incident response (DFIR), enterprise network defense, and emerging-technology governance case studies—mapped to **ISO/IEC 27001**, **ISO/IEC 27005**, **ISO 31000**, **NIST SP 800-86**, **NIST SP 800-61**, **DFRWS**, **ACPO**, **FATF**, and **UK GDPR / DPA 2018**.

---

## Case Study Index

| Case Study | Domain | Frameworks & Standards | Key Deliverable |
| --- | --- | --- | --- |
| [ISO 27001 Risk Management Case Study](iso27001-risk-management-case-study/) | GRC & Resilience | ISO/IEC 27001, ISO/IEC 27005, ISO 31000, UK GDPR | Post-ransomware risk register, control treatment, audit & DR roadmap for a mid-sized enterprise |
| [Managed Cyber Clinic Governance Program](cyber-clinic-governance-program/) | Security Governance & IR | NIST SP 800-61r2, UK GDPR, DPA 2018, CMA 1990, (ISC)² Ethics | Operating model, liability controls, and pre-/post-attack IR playbook |
| [Financial Insider Threat DFIR](financial-insider-threat-dfir/) | Digital Forensics & IR | NIST SP 800-86, DFRWS, ACPO, ISO/IEC 27037:2012, DPA 2018 | End-to-end disk + network forensic examination (FTK Imager, Autopsy, Wireshark) |
| [Crypto AML & AI Detection Research](crypto-aml-ai-detection-research/) | FinCrime & AI Security | FATF Rec. 15, APG, UNODC, ESRC Ethics, BCS Code | 7-stage Asia-contextualized graph + temporal AI AML detection framework |
| [Enterprise Network Defense Architecture](enterprise-network-defense-architecture/) | Network Security | CIA Triad, Defense-in-Depth, Zero Trust concepts, OSPF/VLAN/ACL | Multi-layer enterprise network security design, segmentation, and test plan |
| [AI & Blockchain Ethics Governance](ai-blockchain-ethics-governance/) | AI & Emerging Tech GRC | Thematic Analysis, Responsible AI, Explainability, Privacy | Governance & accountability gap analysis + Solidity/JS fraud-alert PoC |

---

## How Each Case Study Is Organized

Each directory contains:
- `README.md` — Executive brief summarizing scope, methodology, frameworks, key findings, limitations, and prioritized recommendations.
- `reports/` — Downloadable PDF executive brief.
- Supporting technical folders where applicable: `evidence/` (PCAPs, verification logs, tool screenshots), `topology/` (Cisco Packet Tracer `.pkt` + diagram), and `poc/` (Solidity smart contract + simulation scripts).
- Optional `poc/` — Reference smart-contract & AI-agent simulation code (present in `ai-blockchain-ethics-governance/poc/`).

---

## Portfolio Cross-Links

- Profile: [TheBinaryGhost](https://github.com/TheBinaryGhost)
- Detection Engineering Benchmark: [network-anomaly-detection-cicids](https://github.com/TheBinaryGhost/network-anomaly-detection-cicids)
- Application Security Blueprint: [flask-secure-auth-blueprint](https://github.com/TheBinaryGhost/flask-secure-auth-blueprint)
- Cloud Security Architecture: [azure-secure-landing-zone-blueprint](https://github.com/TheBinaryGhost/azure-secure-landing-zone-blueprint)

## Licensing

Written case-study briefs and documentation are licensed under **CC BY 4.0**. Reference scripts and smart-contract code under `ai-blockchain-ethics-governance/poc/` are licensed under the **MIT License**. See [LICENSE](LICENSE).
