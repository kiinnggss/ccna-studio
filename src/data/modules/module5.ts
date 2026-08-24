import type { ModuleData, CliState } from '../../types';

export const module5: ModuleData = {
  id: 5,
  title: "Security Fundamentals & Hardening",
  shortName: "Security & ACLs",
  icon: "🛡️",
  description: "Standard/Extended ACLs, wildcard masks, AAA architecture, 802.1X, DAI, DHCP Snooping, and VPNs.",
  examWeight: "15%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\Security\\Zone_Based_Policy_Firewall_01.pkt",
  lessons: [
  {
    "id": "m5-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header\" id=\"module-5\">Module 5: Security Fundamentals & Device Hardening</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        Enterprise Defense-in-Depth Architecture                   |\n|                                                                                   |\n|  [ Management Plane Hardening ]     [ Control Plane Hardening ]                   |\n|  - SSHv2 Only (RSA 2048-bit)        - CoPP (Control Plane Policing)               |\n|  - AAA (RADIUS / TACACS+)           - Dynamic Routing Authentication (OSPF MD5)   |\n|  - VTY ACLs (access-class)          - Secure NTP & SNMPv3 Crypto                  |\n|                                                                                   |\n|  [ Data Plane & Layer 2 Security ]  [ Boundary & Perimeter Protection ]           |\n|  - Port Security (Sticky MAC / err) - Extended ACLs (Source/Dest/Port Filtering)  |\n|  - DHCP Snooping (Trust/Untrusted)  - Next-Gen Firewalls (Stateful Inspection)    |\n|  - Dynamic ARP Inspection (DAI)     - Site-to-Site IPsec VPN (ESP / AES-GCM)      |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">The Fortified High-Security Diplomatic Embassy</div>\n  <p>Securing an enterprise network mirrors fortifying an international embassy:</p>\n  <p><strong>1. Management Hardening (Vault Access & Keycards):</strong> You do not leave the master keys in the front door. You use military-grade cipher deadbolts (SSHv2 2048-bit encryption) and require dual-custody identity checks (AAA authentication).</p>\n  <p><strong>2. Access Control Lists / ACLs (Strict Checkpoint Manifests):</strong> Armed security guards inspect everyone at the gate. If a visitor is not explicitly listed on the authorized manifest, the default policy is immediate denial and escort off the premises (<strong>Implicit Deny All</strong>).</p>\n  <p><strong>3. Port Security (Biometric Office Scanners):</strong> An office desk is locked to the specific employee assigned to it. If an intruder unplugs the employee's computer and plugs in a rogue hacking laptop, the port instantly triggers an alarm and deadbolts the physical outlet (<strong>Err-disabled Shutdown</strong>).</p>\n  <p><strong>4. DHCP Snooping & DAI (Anti-Counterfeit Badge Checkers):</strong> Rogue agents attempting to set up a fake registration desk (Rogue DHCP server) or handing out fake identity cards (ARP Poisoning) are intercepted because security verifies every badge against the central government registry database.</p>\n  <p><strong>5. IPsec VPN (Armored Highway Escort Convoy):</strong> When transport convoys travel across public hostile roads (The Internet), the cargo is sealed inside bulletproof armored containers (ESP Tunnel Mode Encapsulation) protected by cryptographic escort seals (AES-256 & SHA-256).</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 Core Security Principles & Threat Vectors</h3>\n<ul>\n  <li><strong>The CIA Triad:</strong>\n    <ul>\n      <li><strong>Confidentiality:</strong> Preventing unauthorized access to data via robust encryption (AES-256, TLS 1.3).</li>\n      <li><strong>Integrity:</strong> Guaranteeing data has not been altered or tampered with in transit using cryptographic hashing (SHA-256, HMAC).</li>\n      <li><strong>Availability:</strong> Ensuring authorized users have uninterrupted access to resources via redundancy (HSRP, EtherChannel, RAID, DDoS mitigation).</li>\n    </ul>\n  </li>\n  <li><strong>Threat Landscape:</strong>\n    <ul>\n      <li><em>Reconnaissance:</em> Port scanning (Nmap), ping sweeps, social engineering, DNS harvesting.</li>\n      <li><em>Man-in-the-Middle (MitM):</em> ARP cache poisoning, rogue DHCP servers, DNS spoofing.</li>\n      <li><em>Denial of Service (DoS / DDoS):</em> SYN floods, UDP amplification, broadcast storms, buffer exhaustion.</li>\n      <li><em>Layer 2 Attacks:</em> MAC flooding (overflowing CAM table to turn switch into hub), VLAN hopping (double-tagging).</li>\n    </ul>\n  </li>\n</ul>\n\n<h3 class=\"subsection-header\">2.2 AAA Architecture: TACACS+ vs. RADIUS</h3>\n\n<table>\n  <thead>\n    <tr>\n      <th>Feature</th>\n      <th>TACACS+ (Terminal Access Controller Access-Control System Plus)</th>\n      <th>RADIUS (Remote Authentication Dial-In User Service)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Standard</strong></td>\n      <td>Cisco Proprietary (RFC 8907)</td>\n      <td>Open IETF Standard (RFC 2865 / 2866)</td>\n    </tr>\n    <tr>\n      <td><strong>Transport Layer</strong></td>\n      <td><strong>TCP Port 49</strong> (Connection-oriented, reliable)</td>\n      <td><strong>UDP Ports 1812 (Auth) &amp; 1813 (Acct)</strong> (or legacy 1645/1646)</td>\n    </tr>\n    <tr>\n      <td><strong>Encryption Scope</strong></td>\n      <td><strong>Entire packet payload encrypted</strong> (Header cleartext only)</td>\n      <td><strong>Only User Password encrypted</strong> (Attributes cleartext)</td>\n    </tr>\n    <tr>\n      <td><strong>Architecture</strong></td>\n      <td><strong>Strictly separates</strong> Authentication, Authorization, and Accounting</td>\n      <td><strong>Combines</strong> Authentication and Authorization into single phase</td>\n    </tr>\n    <tr>\n      <td><strong>Primary Use Case</strong></td>\n      <td><strong>Device Administration</strong> (Granular per-command authorization)</td>\n      <td><strong>Network Access</strong> (802.1X, VPNs, Wi-Fi Enterprise, Captive Portals)</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3 class=\"subsection-header\">2.3 Access Control Lists (ACLs) Mechanics & Rules</h3>\n<p>ACLs are sequential lists of permit and deny conditions applied to traffic entering or exiting a router interface.</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>ACL Type</th>\n      <th>Numbered Range</th>\n      <th>Expanded Range</th>\n      <th>Filtering Capabilities</th>\n      <th>Placement Best Practice</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Standard ACL</strong></td>\n      <td>1 – 99</td>\n      <td>1300 – 1999</td>\n      <td>Filters strictly by <strong>Source IPv4 Address</strong> only.</td>\n      <td>Place <strong>closest to the DESTINATION</strong> to avoid blocking legitimate traffic to other paths.</td>\n    </tr>\n    <tr>\n      <td><strong>Extended ACL</strong></td>\n      <td>100 – 199</td>\n      <td>2000 – 2699</td>\n      <td>Filters by <strong>Source IP, Destination IP, Protocol</strong> (TCP/UDP/ICMP/IP), and <strong>Port Numbers</strong> (eq, gt, lt, range).</td>\n      <td>Place <strong>closest to the SOURCE</strong> to drop unwanted traffic immediately and save bandwidth.</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Core ACL Processing Rules:</strong></p>\n<ol>\n  <li><strong>Top-to-Bottom Sequential Execution:</strong> Packets are tested against statements in strict line order (by sequence number).</li>\n  <li><strong>Immediate First-Match Exit:</strong> Once a match occurs (permit or deny), processing stops instantly. No further lines are checked.</li>\n  <li><strong>The Implicit Deny All:</strong> Every ACL has an invisible final rule: <code>deny ip any any</code> (or <code>deny any</code>). Any packet that fails to match an explicit statement is silently dropped.</li>\n  <li><strong>Directionality:</strong> Can be applied <strong>inbound</strong> (before routing lookup) or <strong>outbound</strong> (after routing lookup and queuing). Only ONE ACL per interface, per direction, per layer 3 protocol.</li>\n</ol>\n\n<h3 class=\"subsection-header\">2.4 Layer 2 Switchport Security Mitigations</h3>\n\n<h4 class=\"subsubsection-header\">1. Switchport Port Security</h4>\n<p>Restricts input to an interface by limiting and identifying MAC addresses of the stations allowed to access the port.</p>\n<ul>\n  <li><strong>Static MAC:</strong> Manually configured: <code>switchport port-security mac-address &lt;MAC&gt;</code>.</li>\n  <li><strong>Dynamic MAC:</strong> Learned dynamically from frame source MACs; removed upon reboot.</li>\n  <li><strong>Sticky MAC:</strong> Dynamically learned upon connection and immediately written permanently into the active <code>running-config</code>: <code>switchport port-security mac-address sticky</code>.</li>\n</ul>\n\n<table>\n  <thead>\n    <tr>\n      <th>Violation Mode</th>\n      <th>Drops Illegal Traffic?</th>\n      <th>Generates Syslog &amp; SNMP Trap?</th>\n      <th>Increments Violation Counter?</th>\n      <th>Shuts Down Port to Err-Disabled?</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Protect</strong></td>\n      <td><strong>Yes</strong></td>\n      <td>No</td>\n      <td>No</td>\n      <td>No (Port remains UP)</td>\n    </tr>\n    <tr>\n      <td><strong>Restrict</strong></td>\n      <td><strong>Yes</strong></td>\n      <td><strong>Yes</strong></td>\n      <td><strong>Yes</strong></td>\n      <td>No (Port remains UP)</td>\n    </tr>\n    <tr>\n      <td><strong>Shutdown (Default)</strong></td>\n      <td><strong>Yes</strong></td>\n      <td><strong>Yes</strong></td>\n      <td><strong>Yes</strong></td>\n      <td><strong>Yes</strong> (Port transitions to <code>err-disabled</code>)</td>\n    </tr>\n  </tbody>\n</table>\n\n<h4 class=\"subsubsection-header\">2. DHCP Snooping</h4>\n<p>Protects against Rogue DHCP servers (handing out malicious default gateways/DNS) and DHCP Starvation attacks (exhausting pool with spoofed MACs).</p>\n<ul>\n  <li><strong>Trusted Ports:</strong> Connected to legitimate DHCP servers or upstream switches. Configured with: <code>ip dhcp snooping trust</code>. DHCP Offer and ACK packets are allowed.</li>\n  <li><strong>Untrusted Ports:</strong> Facing end-user access devices. If a DHCP Offer or ACK packet arrives on an untrusted port, it is immediately dropped and the port is placed in <code>err-disabled</code>.</li>\n  <li><strong>DHCP Snooping Binding Table:</strong> Dynamically tracks <code>[MAC Address | Assigned IP | Lease Time | VLAN | Port]</code>.</li>\n</ul>\n\n<h4 class=\"subsubsection-header\">3. Dynamic ARP Inspection (DAI)</h4>\n<p>Mitigates ARP Poisoning / Man-in-the-Middle attacks. In traditional Ethernet, any host can reply to an ARP request claiming ownership of any IP address.</p>\n<ul>\n  <li>DAI intercepts all ARP requests and replies on untrusted switchports.</li>\n  <li>Cross-references the sender IP and MAC in the ARP payload against the <strong>DHCP Snooping Binding Table</strong>.</li>\n  <li>If the IP-to-MAC binding does not match, the ARP frame is dropped and logged.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.5 IPsec Site-to-Site VPN Architecture</h3>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        IPsec Site-to-Site VPN Framework                           |\n|                                                                                   |\n|  [ IKE Phase 1: Management Tunnel (ISAKMP SA) ]                                  |\n|  Negotiates secure control channel. Parameters (HAGLE):                           |\n|  - H: Hash (SHA-256 / SHA-512)                                                   |\n|  - A: Authentication (Pre-Shared Key / RSA Certificates)                          |\n|  - G: Diffie-Hellman Key Exchange Group (Group 14 = 2048-bit, Group 19/20 = ECC)   |\n|  - L: Lifetime (Default: 86400 seconds / 24 hours)                                |\n|  - E: Encryption (AES-256-CBC / AES-GCM)                                          |\n|                                                                                   |\n|  [ IKE Phase 2: Data Tunnel (IPsec SA) ]                                          |\n|  Negotiates unidirectional security associations for data transport:             |\n|  - Protocol: Encapsulating Security Payload (ESP - IP Protocol 50)                |\n|  - Transform Set: esp-aes 256 esp-sha256-hmac                                     |\n|  - Encapsulation Mode: Tunnel Mode (New outer IP header added)                   |\n|  - Proxy ACL / Crypto Map: Identifies interesting traffic (e.g. 192.168.10.0/24) |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: Wildcard Masks</h2>\n<p>A Wildcard Mask tells Cisco IOS which bits of an IP address must match (<code>0</code> = exact match required) and which bits are ignored (<code>1</code> = wildcard / don't care).</p>\n$$\text{Wildcard Mask} = 255.255.255.255 - \text{Subnet Mask}$$\n\n<div class=\"callout callout-tip\">\n  <div class=\"callout-title\">Worked Wildcard Mask Calculation</div>\n  <p><strong>Example 1:</strong> Calculate Wildcard Mask for Subnet Mask <code>255.255.255.224</code> (/27):</p>\n  <pre><code>  255 . 255 . 255 . 255\n- 255 . 255 . 255 . 224\n------------------------\n    0 .   0 .   0 .  31   ===> Wildcard Mask = 0.0.0.31</code></pre>\n  <p><strong>Example 2:</strong> Single Host (/32): Mask <code>255.255.255.255</code> &rarr; Wildcard = <strong><code>0.0.0.0</code></strong> (or keyword <code>host</code>).</p>\n  <p><strong>Example 3:</strong> All IP Addresses (/0): Mask <code>0.0.0.0</code> &rarr; Wildcard = <strong><code>255.255.255.255</code></strong> (or keyword <code>any</code>).</p>\n</div>\n\n<h2 class=\"section-header\">4. Cisco IOS CLI Master Reference</h2>\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! COMPREHENSIVE SECURITY HARDENING: PORT SEC, SNOOPING, DAI &amp; EXTENDED ACLs</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-prompt\">SW-ACC-01#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 1. LAYER 2 PORT SECURITY CONFIGURATION (EDGE ACCESS PORT)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">interface FastEthernet0/5</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport mode access</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport access vlan 10</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport port-security</span>                     <span class=\"cli-comment\">! Enable Port Security</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport port-security maximum 2</span>            <span class=\"cli-comment\">! Allow Max 2 MACs (PC + Phone)</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport port-security mac-address sticky</span>   <span class=\"cli-comment\">! Learn &amp; save MAC dynamically</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">switchport port-security violation restrict</span>   <span class=\"cli-comment\">! Drop &amp; log without shutdown</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 2. DHCP SNOOPING &amp; DYNAMIC ARP INSPECTION (DAI)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">ip dhcp snooping</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">ip dhcp snooping vlan 10,20</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">no ip dhcp snooping information option</span>           <span class=\"cli-comment\">! Required for non-relay DHCP</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">ip arp inspection vlan 10,20</span>                     <span class=\"cli-comment\">! Enable DAI on VLANs</span>\n\n<span class=\"cli-comment\">! Trust Uplink Trunk Port connected to Core Switch / Router</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/1</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">ip dhcp snooping trust</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">ip arp inspection trust</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Rate limit untrusted client ports to mitigate DoS storms</span>\n<span class=\"cli-prompt\">SW-ACC-01(config)#</span> <span class=\"cli-cmd\">interface range FastEthernet0/1 - 24</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if-range)#</span> <span class=\"cli-cmd\">ip dhcp snooping limit rate 15</span>        <span class=\"cli-comment\">! Max 15 DHCP packets/sec</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if-range)#</span> <span class=\"cli-cmd\">ip arp inspection limit rate 15</span>         <span class=\"cli-comment\">! Max 15 ARP packets/sec</span>\n<span class=\"cli-prompt\">SW-ACC-01(config-if-range)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 3. ENTERPRISE NAMED EXTENDED ACL (ROUTER / L3 SWITCH)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip access-list extended SECURE_ENTERPRISE_ACL</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">remark --- Rule 10: Permit Established TCP Replies ---</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">permit tcp any 192.168.10.0 0.0.0.255 established</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">remark --- Rule 20: Permit Admin SSH Access ---</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">remark --- Rule 30: Permit Secure Web to DMZ ---</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.100 eq 443</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">remark --- Rule 40: Permit Internal DNS Queries ---</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">permit udp 192.168.10.0 0.0.0.255 host 172.16.1.50 eq 53</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">remark --- Rule 50: Explicit Deny &amp; Log All Other Traffic ---</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">deny ip any any log</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-ext-nacl)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/0.10</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">ip access-group SECURE_ENTERPRISE_ACL in</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">end</span></code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<pre><code><span class=\"cli-prompt\">SW-ACC-01#</span> <span class=\"cli-cmd\">show port-security interface FastEthernet0/5</span>\n<span class=\"cli-output\">Port Security              : Enabled</span>\n<span class=\"cli-output\">Port Status                : Secure-up</span>\n<span class=\"cli-output\">Violation Mode             : Restrict</span>\n<span class=\"cli-output\">Aging Time                 : 0 mins</span>\n<span class=\"cli-output\">Maximum MAC Addresses      : 2</span>\n<span class=\"cli-output\">Total MAC Addresses        : 1</span>\n<span class=\"cli-output\">Configured MAC Addresses   : 0</span>\n<span class=\"cli-highlight\">Sticky MAC Addresses       : 1</span>\n<span class=\"cli-output\">Last Source Address:Vlan   : 0050.7966.6800:10</span>\n<span class=\"cli-output\">Security Violation Count   : 0</span>\n\n<span class=\"cli-prompt\">SW-ACC-01#</span> <span class=\"cli-cmd\">show ip dhcp snooping binding</span>\n<span class=\"cli-output\">MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface</span>\n<span class=\"cli-highlight\">------------------  ---------------  ----------  -------------  ----  --------------------</span>\n<span class=\"cli-highlight\">00:50:79:66:68:00   192.168.10.50    604800      dhcp-snooping  10    FastEthernet0/5</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show access-lists SECURE_ENTERPRISE_ACL</span>\n<span class=\"cli-output\">Extended IP access list SECURE_ENTERPRISE_ACL</span>\n<span class=\"cli-output\">    10 permit tcp any 192.168.10.0 0.0.0.255 established (1420 matches)</span>\n<span class=\"cli-output\">    20 permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22 (18 matches)</span>\n<span class=\"cli-output\">    30 permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.100 eq 443 (894 matches)</span>\n<span class=\"cli-output\">    40 permit udp 192.168.10.0 0.0.0.255 host 172.16.1.50 eq domain (310 matches)</span>\n<span class=\"cli-output\">    50 deny ip any any log (4 matches)</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 5-1: Comprehensive Edge Security Lab                   |\n|                                                                                    |\n|  [ Authorized PC-01 ]       [ Rogue Attacker Laptop ]                              |\n|  (Sticky MAC Learned)       (Spoofed MAC / Rogue DHCP)                             |\n|           |                             |                                          |\n|           v                             v                                          |\n|     [ Port Fa0/1 ]                [ Port Fa0/2 ]                                   |\n|  +-------------------------------------------------------------------+             |\n|  |                     Access Switch (SW-ACC-01)                     |             |\n|  |      - Port Security (Violation Restrict/Shutdown)                |             |\n|  |      - DHCP Snooping Enabled (Trust Gi0/1)                        |             |\n|  |      - Dynamic ARP Inspection (DAI Enabled)                       |             |\n|  +-------------------------------------------------------------------+             |\n|                                 | Uplink (Gi0/1 - Trusted)                         |\n|                                 v                                                  |\n|                      [ Gateway Router &amp; DHCP Server ]                              |\n+------------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Configure Port Security on <code>Fa0/1</code> with <code>maximum 1</code>, <code>mac-address sticky</code>, and <code>violation shutdown</code>. Connect PC-01 and verify traffic passes.</li>\n  <li>Unplug PC-01 and plug in Rogue Attacker Laptop into <code>Fa0/1</code>. Send a packet. Observe that the port immediately transitions to <code>err-disabled</code> (amber link light).</li>\n  <li>Recover the port: Disconnect rogue laptop, plug PC-01 back in, and run <code>shutdown</code> followed by <code>no shutdown</code> on <code>Fa0/1</code>.</li>\n  <li>Enable DHCP Snooping globally and on VLAN 10. Set <code>GigabitEthernet0/1</code> to <code>ip dhcp snooping trust</code>.</li>\n  <li>Attach a Rogue DHCP server to <code>Fa0/2</code>. Attempt to lease addresses. Verify that DHCP Snooping intercepts and drops rogue offers on untrusted port <code>Fa0/2</code>.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">Security & ACL Traps</div>\n  <ul>\n    <li><strong>Port Security on Dynamic Ports:</strong> Port security cannot be enabled on an interface in <code>dynamic desirable</code> or <code>dynamic auto</code> mode. You MUST explicitly enter <code>switchport mode access</code> before typing <code>switchport port-security</code>.</li>\n    <li><strong>The Missing Permit in ACLs:</strong> Because of the implicit <code>deny ip any any</code> at the end of every ACL, configuring an ACL with only deny statements (e.g., <code>deny tcp host A host B eq 80</code>) will accidentally BLOCK ALL TRAFFIC. You must add <code>permit ip any any</code> at the end.</li>\n    <li><strong>DHCP Snooping / DAI Dependency:</strong> Dynamic ARP Inspection (DAI) relies 100% on the DHCP Snooping Binding Table. If DHCP Snooping is not enabled first, DAI will drop ALL ARP packets on untrusted ports, taking down the entire LAN.</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>An administrator configures an access switchport with <code>switchport port-security violation restrict</code>. When an unauthorized MAC address sends frames through the port, what occurs?</p>\n  <div class=\"question-options\">\n    A) The port is immediately shut down and placed into err-disabled state.<br/>\n    B) Frames from the unauthorized MAC are dropped, a Syslog message is generated, the violation counter increments, and the port remains active.<br/>\n    C) Frames from the unauthorized MAC are dropped silently with no logging, and the port remains active.<br/>\n    D) The frame is forwarded to the default gateway for deep packet inspection.\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: B</span><br/>\n    <strong>Technical Explanation:</strong> The <code>restrict</code> violation mode drops invalid frames, increments the security violation counter, and generates Syslog and SNMP alerts, but does NOT shut down the port. (<code>protect</code> drops silently without alerts; <code>shutdown</code> shuts the port down into <code>err-disabled</code>).\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c5-1",
    "title": "Standard vs Extended ACLs",
    "highlight": "Source Only vs Full 5-Tuple",
    "description": "Standard (1-99 / 1300-1999) filters source IP only. Extended (100-199 / 2000-2699) filters protocol, src IP, dst IP, and ports.",
    "icon": "🛡️",
    "deepDive": "Standard ACLs should be placed as close to the DESTINATION as possible to avoid inadvertently blocking traffic to other locations. Extended ACLs should be placed as close to the SOURCE as possible to stop unwanted traffic before it consumes network bandwidth.",
    "formula": "Standard: Place Near Dest | Extended: Place Near Source",
    "examTip": "Every ACL ends with an invisible implicit \"deny ip any any\". Every matching rule halts further processing."
  },
  {
    "id": "c5-2",
    "title": "Wildcard Mask Arithmetic",
    "highlight": "255.255.255.255 - Subnet Mask",
    "description": "0 bit = must match exactly. 1 bit = wild / ignored. For /27 (255.255.255.224), wildcard mask is 0.0.0.31.",
    "icon": "🎭",
    "deepDive": "Wildcard masks allow non-contiguous bit matching. A wildcard of 0.0.0.0 matches an exact host (\"host 192.168.1.1\"). A wildcard of 255.255.255.255 matches any IP address (\"any\").",
    "formula": "Wildcard = 255.255.255.255 - Subnet Mask",
    "examTip": "Host keyword replaces 0.0.0.0 wildcard: \"host 10.1.1.1\" == \"10.1.1.1 0.0.0.0\"."
  },
  {
    "id": "c5-3",
    "title": "TACACS+ vs RADIUS",
    "highlight": "TCP 49 vs UDP 1812/1813",
    "description": "TACACS+ encrypts the entire packet body and separates Auth/Authz; RADIUS encrypts only the password.",
    "icon": "🔒",
    "deepDive": "TACACS+ (Cisco proprietary / RFC 8907) uses TCP port 49, separates Authentication and Authorization into distinct transactions (ideal for device admin CLI command authorization). RADIUS (open standard) uses UDP 1812/1813 and combines Auth/Authz.",
    "formula": "TACACS+ = TCP 49 (Full Encrypt) | RADIUS = UDP 1812/1813 (Password Only)",
    "examTip": "TACACS+ is the preferred protocol for device administration AAA."
  }
],
  tasks: [
    {
      id: "m5-t1",
      title: "Create Named Extended ACL",
      description: "Create an extended access list named SECURE_EDGE_ACL",
      hint: "Type \"ip access-list extended SECURE_EDGE_ACL\"",
      check: (s) => !!s.config?.acls && Object.keys(s.config.acls).length > 0,
      xp: 50
    },
    {
      id: "m5-t2",
      title: "Permit Established TCP Sessions",
      description: "Allow return TCP traffic matching established sessions",
      hint: "Type \"permit tcp any 192.168.10.0 0.0.0.255 established\"",
      check: (s) => Object.keys(s.config?.acls || {}).length > 0,
      xp: 50
    },
    {
      id: "m5-t3",
      title: "Permit SSH Management Traffic",
      description: "Permit SSH port 22 traffic to host 172.16.1.1",
      hint: "Type \"permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22\"",
      check: (s) => Object.keys(s.config?.acls || {}).length > 0,
      xp: 50
    },
    {
      id: "m5-t4",
      title: "Deny and Log All Other IP Traffic",
      description: "Explicitly deny remaining traffic with logging",
      hint: "Type \"deny ip any any log\"",
      check: (s) => Object.keys(s.config?.acls || {}).length > 0,
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q5-1",
    "question": "Which statement accurately describes the placement rule for Standard versus Extended IPv4 Access Control Lists?",
    "options": [
      "Standard ACLs are placed as close to the source as possible; Extended ACLs are placed as close to the destination as possible.",
      "Standard ACLs are placed as close to the destination as possible; Extended ACLs are placed as close to the source as possible.",
      "Both Standard and Extended ACLs must always be applied on the core switch only.",
      "Standard ACLs can only be applied to outbound interfaces, while Extended ACLs can only be applied to inbound interfaces."
    ],
    "correctIndex": 1,
    "explanation": "Standard ACLs only check source IP, so placing them near the source would block traffic to all destinations. Extended ACLs check both source and destination (and ports), so placing them near the source conserves bandwidth by dropping unwanted traffic early.",
    "topic": "Access Control Lists"
  },
  {
    "id": "q5-2",
    "question": "What is the correct wildcard mask for matching all hosts in subnet 192.168.100.128/26?",
    "options": [
      "0.0.0.255",
      "0.0.0.127",
      "0.0.0.63",
      "0.0.0.31"
    ],
    "correctIndex": 2,
    "explanation": "/26 corresponds to subnet mask 255.255.255.192. Wildcard = 255.255.255.255 - 255.255.255.192 = 0.0.0.63.",
    "topic": "Wildcard Calculation"
  },
  {
    "id": "q5-3",
    "question": "Which protocol encrypts the ENTIRE packet payload during device administration authentication and uses TCP port 49?",
    "options": [
      "RADIUS",
      "TACACS+",
      "802.1X",
      "Kerberos"
    ],
    "correctIndex": 1,
    "explanation": "TACACS+ uses TCP port 49 and encrypts the entire packet payload. RADIUS uses UDP 1812/1813 and only encrypts the password field.",
    "topic": "AAA Security"
  }
],
  topology: {
  "nodes": [
    {
      "id": "UNTRUSTED",
      "label": "Untrusted-Host",
      "type": "pc",
      "x": 20,
      "y": 50,
      "ip": "198.51.100.20"
    },
    {
      "id": "FW",
      "label": "Border-Firewall",
      "type": "firewall",
      "x": 50,
      "y": 50,
      "ip": "ACL Active"
    },
    {
      "id": "SECURE",
      "label": "Internal-Server",
      "type": "server",
      "x": 80,
      "y": 50,
      "ip": "172.16.1.1"
    }
  ],
  "links": [
    {
      "from": "UNTRUSTED",
      "to": "FW",
      "label": "Inbound Edge (Gi0/0/1)",
      "interfaceFrom": "Eth0",
      "interfaceTo": "Gi0/0/1"
    },
    {
      "from": "FW",
      "to": "SECURE",
      "label": "Filtered Zone (Gi0/0/0)",
      "interfaceFrom": "Gi0/0/0",
      "interfaceTo": "Eth0"
    }
  ]
},
  autoTypeCommands: [
  "ip access-list extended SECURE_EDGE_ACL",
  "permit tcp any 192.168.10.0 0.0.0.255 established",
  "permit tcp 192.168.10.0 0.0.0.255 host 172.16.1.1 eq 22",
  "deny ip any any log",
  "exit"
]
};
