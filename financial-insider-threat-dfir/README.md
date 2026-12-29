# Financial Institution Insider Threat — Digital Forensics Case Study

**Domain:** Digital Forensics & Incident Response (DFIR), Insider Threat Investigation  
**Frameworks & Standards:** NIST SP 800-86, DFRWS, ACPO Good Practice Guide, ISO/IEC 27037:2012, Data Protection Act 2018, Computer Misuse Act 1990, Freedom of Information Act 2000

---

## Scenario Overview

An internal monitoring alert at a financial institution flagged abnormal after-hours workstation activity involving unauthorized access to confidential customer and transactional records, repeated login attempts, anomalous outbound transfers, and suspected file deletion to conceal tracks.

---

## Forensic Methodology Comparison

| Framework | Phases | Core Emphasis |
| --- | --- | --- |
| **Forensic Process Model** | Identification → Collection → Preservation → Examination → Analysis → Reporting | End-to-end evidentiary defensibility |
| **DFRWS (2001)** | Identification → Preservation → Collection → Examination → Analysis → Presentation | Standardized scientific workshop workflow |
| **NIST SP 800-86** | Collection → Examination → Analysis → Reporting | Integrating forensic techniques into incident response |

### Legal & Chain-of-Custody Principles (ACPO / ISO/IEC 27037)
1. Never alter original data that may be relied upon in court.
2. Justify and document competence whenever accessing original media.
3. Maintain a complete, repeatable audit trail from seizure to presentation.
4. Ensure compliance with legal authority (DPA 2018 privacy boundaries, CMA 1990 authorization, FOIA 2000 confidentiality exemptions).

---

## Investigation Workflow & Key Findings

### Tools Selected
- **Hardware Write Blocker** — Read-only protection of suspect storage media (`System11`) during acquisition
- **FTK Imager** — Bit-for-bit forensic disk imaging (`system11_image1`) with MD5/SHA-1/SHA-256 verification
- **Autopsy (The Sleuth Kit)** — Ingest analysis, system artifact inspection, deleted-file recovery, and export
- **Wireshark** — Packet-level network forensics on captured traffic between isolated internal hosts (`192.168.1.34` ↔ `192.168.1.35`)

### Key Artifact Findings

| Evidence Layer | Filter / Method | Observed Finding |
| --- | --- | --- |
| **Disk Acquisition** | Hardware write blocker + FTK Imager | Full forensic disk image acquired with verified hashes; original isolated in evidence storage |
| **Disk Examination** | Autopsy ingest & deleted-file carving | **4 Office files** identified; financial spreadsheets and customer records recovered after deletion |
| **Network Traffic** | `ip.addr == 192.168.1.34 \|\| ip.addr == 192.168.1.35` | Top TCP conversation concentrated on **port 22 (SSH)** |
| **Session Establishment** | TCP handshake & SSH KEX inspection | Complete TCP 3-way handshake (`SYN`, `SYN/ACK`, `ACK`) and SSH Key Exchange established encrypted channel |
| **Potential Exfiltration** | `frame.len > 1000 && ip.src == 192.168.1.34 && ip.dst == 192.168.1.35` | Large outbound encrypted packet bursts consistent with **SCP-style data transfer** |
| **Remote Execution** | SSH channel request packet | Encrypted `exec` channel request observed (payload encrypted; content cannot be read directly from packet capture) |

*Evidentiary note:* Because SSH encrypts command payloads, packet inspection confirms session mechanics, volume bursts, and the presence of an `exec` request—not plaintext command arguments—highlighting why endpoint and disk artifacts were correlated alongside PCAP evidence.

---

## Preventative & Program Recommendations

- **Policy:** Adopt an ISO/IEC 27037:2012 Digital Evidence Management Policy, NCSC/FCA-aligned acceptable-use and monitoring policies, and formal review boards for privacy proportionality.
- **Technical:** Deploy centralized SIEM logging, endpoint DLP/file-transfer controls, MFA, least-privilege RBAC, network segmentation, and egress SSH inspection/allowlisting.
- **People & Process:** Transparent employee monitoring notices, phishing/insider-risk awareness training, automated chain-of-custody tracking, and ongoing examiner training/certification (e.g., CHFI, GCFA).
- **Augmentation:** Explore ML-assisted log triage while retaining mandatory human validation for legal admissibility.

---

## Artifacts & Downloadable Report

- **Executive Brief (PDF):** [reports/financial-insider-threat-dfir-brief.pdf](reports/financial-insider-threat-dfir-brief.pdf)
- **Evidence Folder:** [evidence/](evidence/README.md) — includes `System11_Network_Traffic.pcap` (173 KB), `traffic.pcapng` (187 KB), sanitized FTK Imager `acquisition-log.txt`, and 5 Autopsy/Wireshark screenshots.

![Autopsy deleted spreadsheets recovered](evidence/screenshots/02-autopsy-deleted-files-recovered.png)
![Wireshark outbound encrypted packet burst](evidence/screenshots/05-wireshark-exfil-burst.png)

## Scope & Evidence Handling Notes

- Oversized `200 MB` disk images (`system11_image1.001`, `Employ11.vhd`) exceed GitHub's 100 MB per-file limit and are retained offline; verified MD5/SHA-1 digests are preserved in [`evidence/acquisition-log.txt`](evidence/acquisition-log.txt).
