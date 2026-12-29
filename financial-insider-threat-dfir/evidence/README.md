# Forensic Evidence Manifest

Real network captures, sanitized FTK Imager verification logs, and forensic tool screenshots from the insider-threat investigation.

## Files Included

| Artifact | Size | Description |
| --- | ---: | --- |
| `System11_Network_Traffic.pcap` | 173 KB | Raw packet capture analyzed in Wireshark (`835` packets; SSHv2 handshake, Diffie-Hellman KEX, and large outbound encrypted bursts between `192.168.1.34` and `192.168.1.35`) |
| `traffic.pcapng` | 187 KB | Supplemental PCAPNG network capture |
| `acquisition-log.txt` | 1.5 KB | FTK Imager 4.7.3.81 acquisition & verification log with verified MD5 and SHA-1 digests (personal examiner name and workstation path redacted) |
| `screenshots/01-autopsy-file-overview.png` | — | Autopsy 4.22.1 case overview showing `4` Office documents and `6` deleted file-system entries (`10` total) |
| `screenshots/02-autopsy-deleted-files-recovered.png` | — | Deleted spreadsheets recovered (`Bank_Confidential.xlsx`, `VIP_USERS.xlsx`, `Property_Details.xlsx`, `Share_Holders.xlsx`, plus carved `.xlsx` files) |
| `screenshots/03-wireshark-ssh-handshake.png` | — | TCP 3-way handshake and SSHv2 protocol negotiation on port `22` |
| `screenshots/04-wireshark-ssh-kex.png` | — | SSHv2 Diffie-Hellman Key Exchange (`KEX`) negotiation |
| `screenshots/05-wireshark-exfil-burst.png` | — | Sustained outbound `1514`-byte encrypted SSHv2 packet burst (`frame.len > 1000 && ip.src == 192.168.1.34 && ip.dst == 192.168.1.35`) |

## Excluded Oversized Disk Images

GitHub enforces a hard **100 MB per-file limit**, so the following raw `200 MB` forensic disk images are stored offline rather than committed directly:

| Disk Image | Size | Verified Hashes (`acquisition-log.txt`) |
| --- | ---: | --- |
| `system11_image1.001` | 200 MB | MD5: `b7cd30cae2db37bd138ff688476fca7f`<br>SHA-1: `8854c17c7e9356c081c7fcdb274142e67b033c35` |
| `Employ11.vhd` | 200 MB | Virtual hard disk source image |

## Inspecting the Packet Capture

```bash
tshark -r System11_Network_Traffic.pcap -Y "tcp.port == 22" | head -n 30
tshark -r System11_Network_Traffic.pcap -Y "frame.len > 1000 && ip.src == 192.168.1.34 && ip.dst == 192.168.1.35"
```
