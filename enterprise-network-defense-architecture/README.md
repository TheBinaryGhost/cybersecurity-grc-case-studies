# Enterprise Network Defense Architecture Case Study

**Domain:** Network Security Engineering, Campus Segmentation, Security Testing  
**Frameworks & Concepts:** CIA Triad, Defense-in-Depth, Zero Trust principles, VLAN/ACL Segmentation, OSPF, NAT, WLAN Controller Security, Cryptography

---

## Executive Summary

Following unauthorized data incidents impacting institutional records and research assets, this engagement defines a defense-in-depth enterprise/campus network architecture, hardened device configurations, and a structured validation test plan (for the simulated Nobel College environment).

---

## Defense-in-Depth Architecture Layers

| Layer | Technologies Evaluated & Applied | Security Purpose |
| --- | --- | --- |
| **Perimeter & Routing** | ISP Router, Firewall, NAT (Management, LAN, WLAN), OSPF | Border filtering, private-IP obfuscation, controlled dynamic routing |
| **Network Segmentation** | Multi-layer Switches (MLSW1/MLSW2), Distribution Switches, VLANs, Trunks, EtherChannel | Isolate departmental, management, server, and guest traffic; limit blast radius |
| **Layer-2 Hardening** | **BPDU Guard** (DMZ, MLSW1, distribution switches), switch authentication | Mitigate rogue-switch / STP topology attacks and unauthorized CLI access |
| **DMZ & Core Services** | Dedicated DMZ hosting Web, Email, DNS, FTP, and DHCP servers | Separate public-facing services from internal sensitive networks |
| **Access Control** | Firewall ACLs, FTP user accounts, departmental WLAN policies | Least-privilege traffic filtering between zones and user tiers |
| **Wireless Security** | Centralized Wireless LAN Controller (WLC) with per-department WLANs | Consistent credentialed access and segmentation across campus APs |
| **Detection & Monitoring** | IDS/IPS concepts, SIEM, Network Monitoring, Endpoint Protection | Real-time alerting, visibility, and centralized audit correlation |
| **Cryptography & Remote Access** | SSL/TLS, HTTPS, SSH, IPsec VPN, Symmetric/Asymmetric Encryption, Hashing | Protect confidentiality and integrity in transit and at rest |

---

## Test Plan & Validation Coverage

Four functional and security verification suites were executed in the simulated network topology:

| Test Suite | Validation Objective |
| --- | --- |
| **VLAN Segmentation Testing** | Verify inter-VLAN traffic isolation and intended routing boundaries |
| **ACL Testing** | Confirm firewall access-control lists permit authorized flows and drop restricted traffic |
| **DHCP Testing** | Validate automated IP assignment via centralized DHCP relay/gateways on MLSW1/MLSW2 |
| **Wireless Connectivity Testing** | Verify department-specific WLAN association and controller-enforced policies |

---

## Hardening Observations & Next Steps

- **Protocol Modernization:** Replace legacy plaintext **FTP** (documented in the lab topology) with **SFTP/FTPS**, migrate management off insecure SNMP versions to **SNMPv3**, and enforce **802.1X / WPA3-Enterprise** on campus WLANs.
- **IDS/IPS & SIEM Integration:** Move from architectural evaluation to live inline IPS, NetFlow export, and centralized SIEM correlation rules.
- **VPN & MFA:** Require IPsec/TLS remote-access VPN backed by MFA for administrative and off-campus access to internal zones.
- **IP Tables & Pass-Through Screenshots:** Exact VLAN IDs/IPs, simulator `.pkt` topology files, and lab CLI passwords are **Not included** in this brief; raw DOCX omitted from `reports/`.
