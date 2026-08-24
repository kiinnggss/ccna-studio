import type { ModuleData, CliState } from '../../types';

export const module4: ModuleData = {
  id: 4,
  title: "IP Services, NAT & Network Management",
  shortName: "NAT, DHCP, NTP & QoS",
  icon: "🔧",
  description: "NAT/PAT translation, DHCP pool configuration, NTP synchronization, SNMP monitoring, and QoS traffic shaping.",
  examWeight: "10%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\NAT\\NAT.pkt",
  lessons: [
  {
    "id": "m4-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header\" id=\"module-4\">Module 4: IP Services & Network Management</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        Enterprise IP Services Architecture                        |\n|                                                                                   |\n|  [ Internal LAN Hosts ]        [ Edge Gateway Router ]          [ Public Internet ]|\n|  192.168.10.0/24               (PAT / NAT Overload)             203.0.113.1        |\n|  Inside Local                  Inside Global                    Outside Global     |\n|                                                                                   |\n|  +--------------------+        +---------------------+          +---------------+  |\n|  | Host: 192.168.10.50| ====>  | NAT Translation     | =======> | Web Server:   |  |\n|  | Port: 54321        |        | 203.0.113.1:54321   |          | 93.184.216.34 |  |\n|  +--------------------+        +---------------------+          | Port: 443     |  |\n|                                                                 +---------------+  |\n|  [ Management Plane Services ]                                                     |\n|  - DHCP Server / Relay (UDP 67/68)                                                |\n|  - NTP Time Client / Server (UDP 123 - Stratum 1/2)                                |\n|  - SNMPv3 Telemetry (UDP 161/162 - AuthPriv AES-128)                              |\n|  - Syslog Daemon (UDP 514 - Severity 0-7 Logging)                                 |\n|  - Quality of Service (QoS MQC - DSCP EF 46 for VoIP LLQ)                         |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">The Grand International Luxury Hotel</div>\n  <p>Consider running a 1,000-room luxury hotel:</p>\n  <p><strong>1. Port Address Translation / PAT (The Hotel PBX Telephone System):</strong> The hotel only pays for 1 public external phone number. When guests in Rooms 101, 205, and 812 call outside, the PBX switchboard routes all calls through the single main line and assigns unique extension numbers (Port Numbers) so incoming replies reach the exact correct room.</p>\n  <p><strong>2. DHCP & Relay (The Automated Check-In Desk):</strong> As guests arrive, the front desk assigns them an available room key, Wi-Fi password, and hotel map (IP, Subnet Mask, Gateway, DNS). If guests arrive at an auxiliary annex building, an usher (<strong>DHCP Relay Agent</strong>) delivers their request across town to the main hotel desk.</p>\n  <p><strong>3. NTP (The Synchronized Grand Clock Tower):</strong> If every department runs on slightly different clocks, wake-up calls and kitchen reservations fail. The hotel synchronizes all clocks to the national atomic clock tower (Stratum 0/1).</p>\n  <p><strong>4. QoS (The Emergency Siren vs. Delivery Carts):</strong> When an ambulance arrives at the hotel gate, security opens a dedicated priority siren lane (Low Latency Queuing for Voice) while standard laundry trucks wait in the back alley (Best-Effort data).</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 Network Address Translation (NAT) Terminology & Types</h3>\n<p>NAT (RFC 3022) conserves IPv4 address space by mapping private RFC 1918 addresses to globally routable public IPs.</p>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        NAT 4-Address Architecture Matrix                          |\n|                                                                                   |\n|  Inside Local    : Private IP of inside host (e.g., 192.168.10.50)                |\n|  Inside Global   : Public IP representing inside host to outside (203.0.113.1)    |\n|  Outside Local   : Destination IP as seen by inside network (198.51.100.5)        |\n|  Outside Global  : Actual public IP assigned to destination host (198.51.100.5)   |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<ul>\n  <li><strong>Static NAT:</strong> One-to-one (1:1) mapping between a private IP and a permanent public IP. Used for inbound enterprise web/mail servers.</li>\n  <li><strong>Dynamic NAT:</strong> Many-to-many (M:N) mapping from a pool of public IPs. If the pool is exhausted, subsequent outbound sessions are dropped.</li>\n  <li><strong>Port Address Translation (PAT / NAT Overload):</strong> Many-to-one (M:1) mapping. Thousands of internal private hosts share a single public IP address. The router multiplexes traffic using unique Layer 4 Source Port numbers (16-bit field allows $approx 64,000$ concurrent tracking sessions per public IP).</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.2 Dynamic Host Configuration Protocol (DHCP) & Relay</h3>\n<p>DHCP operates over UDP ports <code>67</code> (Server) and <code>68</code> (Client) via the 4-step <strong>DORA</strong> lifecycle:</p>\n\n<div class=\"diagram-box\">\n[ Client ] ------------------ Discover (Broadcast) -----------------> [ DHCP Server ]\n           <------------------- Offer (Unicast/Bcast) ---------------\n           ------------------- Request (Broadcast) ------------------>\n           <----------------- Acknowledge (Unicast/Bcast) -----------\n</div>\n\n<ul>\n  <li><strong>Discover:</strong> Client broadcasts <code>255.255.255.255</code> from source <code>0.0.0.0</code> looking for an available DHCP server.</li>\n  <li><strong>Offer:</strong> Server reserves an IP and unicasts/broadcasts proposed IP, subnet mask, default gateway, and DNS servers.</li>\n  <li><strong>Request:</strong> Client broadcasts acceptance of the offer so other DHCP servers can release their reserved unselected offers.</li>\n  <li><strong>Acknowledge (ACK):</strong> Server commits the binding to its database and assigns lease timers (T1 renewal at 50%, T2 rebinding at 87.5%).</li>\n  <li><strong>DHCP Relay Agent (<code>ip helper-address</code>):</strong> Routers drop Layer 3 broadcasts by default. When an access router interface receives a DHCP Discover broadcast on a client subnet, <code>ip helper-address &lt;Server_IP&gt;</code> converts the broadcast into a directed Layer 3 unicast packet sent straight to the central DHCP server. It forwards 8 UDP broadcast services: Port 37 (Time), 49 (TACACS), 53 (DNS), 67/68 (BOOTP/DHCP), 69 (TFTP), 137 (NetBIOS Name), 138 (NetBIOS Datagram).</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.3 Network Time Protocol (NTP) Hierarchy</h3>\n<p>NTP (UDP Port <code>123</code>) synchronizes network clocks across hierarchical <strong>Stratum</strong> levels (0 to 15):</p>\n<ul>\n  <li><strong>Stratum 0:</strong> High-precision physical atomic cesium clocks or GPS satellites. (Cannot be attached directly to a network).</li>\n  <li><strong>Stratum 1:</strong> Primary network time servers directly connected via physical serial cables to Stratum 0 devices.</li>\n  <li><strong>Stratum 2:</strong> Servers that synchronize over the network from Stratum 1 servers. (Clients sync from Stratum 2 &rarr; Stratum 3, etc.).</li>\n  <li><strong>Stratum 16:</strong> Synchronized connection lost / invalid clock source. Traffic rejected.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.4 Network Telemetry: Syslog & SNMP</h3>\n\n<h4 class=\"subsubsection-header\">Syslog Severity Levels (0–7)</h4>\n<p>Syslog (UDP Port <code>514</code>) formats log messages as: <code>%FACILITY-SEVERITY-MNEMONIC: Message-text</code>.</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Level</th>\n      <th>Severity Name</th>\n      <th>Operational Definition & Example Trigger</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>0</strong></td>\n      <td>Emergency</td>\n      <td>System completely unusable; kernel panic or total hardware failure.</td>\n    </tr>\n    <tr>\n      <td><strong>1</strong></td>\n      <td>Alert</td>\n      <td>Immediate action required; core database corruption or ISP uplink severed.</td>\n    </tr>\n    <tr>\n      <td><strong>2</strong></td>\n      <td>Critical</td>\n      <td>Critical condition; primary hardware component failure (e.g., redundant PSU failed).</td>\n    </tr>\n    <tr>\n      <td><strong>3</strong></td>\n      <td>Error</td>\n      <td>Error condition; interface transceivers reporting loss of signal.</td>\n    </tr>\n    <tr>\n      <td><strong>4</strong></td>\n      <td>Warning</td>\n      <td>Warning condition; memory utilization exceeds 85%, high CPU threshold.</td>\n    </tr>\n    <tr>\n      <td><strong>5</strong></td>\n      <td>Notice</td>\n      <td>Normal but significant event; interface transitioned UP or DOWN, OSPF adjacency formed.</td>\n    </tr>\n    <tr>\n      <td><strong>6</strong></td>\n      <td>Informational</td>\n      <td>Normal operational message; user logged into CLI, ACL permit log.</td>\n    </tr>\n    <tr>\n      <td><strong>7</strong></td>\n      <td>Debugging</td>\n      <td>Detailed diagnostics generated by active <code>debug</code> CLI commands.</td>\n    </tr>\n  </tbody>\n</table>\n<p><em>Mnemonic:</em> <strong>E</strong>very <strong>A</strong>wesome <strong>C</strong>isco <strong>E</strong>ngineer <strong>W</strong>ill <strong>N</strong>eed <strong>I</strong>ce <strong>D</strong>rinks.</p>\n\n<h4 class=\"subsubsection-header\">SNMPv1/v2c vs. SNMPv3</h4>\n<ul>\n  <li><strong>SNMPv1 / SNMPv2c:</strong> Uses cleartext Community Strings (Read-Only / Read-Write). Vulnerable to packet sniffing.</li>\n  <li><strong>SNMPv3 Security Models (USM):</strong>\n    <ul>\n      <li><code>noAuthNoPriv</code>: Username matching only; no authentication hash, no encryption.</li>\n      <li><code>authNoPriv</code>: Message authentication via HMAC-MD5 or HMAC-SHA; no packet encryption.</li>\n      <li><code>authPriv</code>: Full enterprise security. HMAC-SHA authentication + AES-128 / AES-256 encryption.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3 class=\"subsection-header\">2.5 Quality of Service (QoS) Architecture</h3>\n\n<table>\n  <thead>\n    <tr>\n      <th>Traffic Category</th>\n      <th>Max One-Way Latency</th>\n      <th>Max Jitter (Delay Variation)</th>\n      <th>Max Packet Loss</th>\n      <th>Bandwidth Demand</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>VoIP Voice (Audio)</strong></td>\n      <td>&le; 150 ms</td>\n      <td>&le; 30 ms</td>\n      <td>&le; 1%</td>\n      <td>Low (32 to 128 kbps, constant bit rate)</td>\n    </tr>\n    <tr>\n      <td><strong>Interactive Video</strong></td>\n      <td>&le; 200 to 400 ms</td>\n      <td>&le; 30 to 50 ms</td>\n      <td>&le; 0.1% to 1%</td>\n      <td>High (1 Mbps to 20 Mbps+, variable burst)</td>\n    </tr>\n    <tr>\n      <td><strong>Best-Effort Data</strong></td>\n      <td>Non-critical</td>\n      <td>Non-critical</td>\n      <td>TCP retransmission handles loss</td>\n      <td>Elastic (Consumes remaining available bandwidth)</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Classification & Marking Standards:</strong></p>\n<ul>\n  <li><strong>Layer 2: 802.1p CoS (3 bits):</strong> Values 0–7 within the 802.1Q tag. CoS 5 = Voice, CoS 3 = Call Signaling, CoS 0 = Best Effort.</li>\n  <li><strong>Layer 3: DSCP (Differentiated Services Code Point - 6 bits / 64 values):</strong>\n    <ul>\n      <li><code>Default / CS0</code>: Best Effort (DSCP 0).</li>\n      <li><code>Expedited Forwarding (EF)</code>: <strong>DSCP 46</strong> (Binary <code>101110</code>). Dedicated strictly for real-time Voice payload.</li>\n      <li><code>Assured Forwarding (AF)</code>: 4 classes, 3 drop precedences (e.g., AF41 = DSCP 34, AF42 = DSCP 36, AF43 = DSCP 38).</li>\n    </ul>\n  </li>\n</ul>\n\n<p><strong>Congestion Management & Avoidance:</strong></p>\n<ul>\n  <li><strong>Queuing Algorithms:</strong>\n    <ul>\n      <li><em>FIFO (First In First Out):</em> Default; no prioritization.</li>\n      <li><em>CBWFQ (Class-Based Weighted Fair Queuing):</em> Guarantees bandwidth percentages to distinct classes.</li>\n      <li><em>LLQ (Low Latency Queuing):</em> Adds a <strong>Strict Priority Queue</strong> to CBWFQ for DSCP EF Voice packets, guaranteeing immediate scheduling ahead of all data queues.</li>\n    </ul>\n  </li>\n  <li><strong>Traffic Conditioning:</strong>\n    <ul>\n      <li><em>Policing:</em> Drops or re-marks packets that exceed a traffic rate. Generates a sharp, rigid traffic profile.</li>\n      <li><em>Shaping:</em> Buffers excess packets in software queues to smooth traffic bursts into an even flow.</li>\n    </ul>\n  </li>\n</ul>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: DSCP AF Formulas</h2>\n<p>Assured Forwarding uses the format <strong>$\text{AF}_{XY}$</strong> where $X = \text{Class (1--4)}$ and $Y = \text{Drop Precedence (1--3)}$:</p>\n$$\text{Decimal DSCP Value} = 8X + 2Y$$\n<p><em>Example: Calculate DSCP for $\text{AF}_{32}$ (Class 3, Medium Drop Precedence):</em></p>\n$$\text{DSCP} = (8 \times 3) + (2 \times 2) = 24 + 4 = mathbf{28} quad (\text{Binary: } 011100_2)$$\n\n<h2 class=\"section-header\">4. Cisco IOS CLI Master Reference</h2>\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! CISCO IOS IP SERVICES, NAT/PAT, DHCP, NTP, SYSLOG &amp; QOS MASTER CONFIG</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 1. DHCP SERVER &amp; EXCLUSIONS</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip dhcp excluded-address 192.168.10.1 192.168.10.10</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip dhcp pool CORPORATE_LAN_POOL</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">network 192.168.10.0 255.255.255.0</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">default-router 192.168.10.1</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">dns-server 8.8.8.8 1.1.1.1</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">domain-name enterprise.internal</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">lease 7 0 0</span>                     <span class=\"cli-comment\">! 7 Days lease</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">option 150 ip 192.168.10.5</span>         <span class=\"cli-comment\">! Cisco TFTP Server for IP Phones</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(dhcp-config)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 2. PORT ADDRESS TRANSLATION (PAT / NAT OVERLOAD)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/0</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">ip nat inside</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/1</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">ip nat outside</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip access-list standard NAT_PERMIT_ACL</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-std-nacl)#</span> <span class=\"cli-cmd\">permit 192.168.10.0 0.0.0.255</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-std-nacl)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip nat inside source list NAT_PERMIT_ACL interface GigabitEthernet0/0/1 overload</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 3. NTP SYNCHRONIZATION WITH AUTHENTICATION</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ntp authenticate</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ntp authentication-key 1 md5 NTPMasterSecretPass1!</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ntp trusted-key 1</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">ntp server 216.239.35.0 key 1 prefer</span>   <span class=\"cli-comment\">! Public Stratum 1 Time Server</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 4. SECURE SNMPv3 (AuthPriv USM MODEL)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">snmp-server view SNMP_READ_VIEW iso included</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">snmp-server group SECURE_NMS_GRP v3 priv read SNMP_READ_VIEW</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">snmp-server user nmsadmin SECURE_NMS_GRP v3 auth sha AuthPass123! priv aes 128 PrivPass123!</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 5. REMOTE SYSLOG LOGGING</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">logging host 192.168.10.100</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">logging trap informational</span>              <span class=\"cli-comment\">! Send Severity 0-6 to Syslog Server</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">logging source-interface GigabitEthernet0/0/0</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">service timestamps log datetime msec</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 6. MODULAR QUALITY OF SERVICE CLI (MQC) FOR VOIP LLQ</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">class-map match-any VOICE_TRAFFIC_CLASS</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-cmap)#</span> <span class=\"cli-cmd\">match dscp ef</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-cmap)#</span> <span class=\"cli-cmd\">match ip precedence 5</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-cmap)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">policy-map WAN_EDGE_QOS_POLICY</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap)#</span> <span class=\"cli-cmd\">class VOICE_TRAFFIC_CLASS</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class=\"cli-cmd\">priority percent 30</span>              <span class=\"cli-comment\">! Strict Priority Queue (LLQ)</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class=\"cli-cmd\">exit</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap)#</span> <span class=\"cli-cmd\">class class-default</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class=\"cli-cmd\">fair-queue</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap-c)#</span> <span class=\"cli-cmd\">exit</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-pmap)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/1</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">service-policy output WAN_EDGE_QOS_POLICY</span>\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">end</span></code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<pre><code><span class=\"cli-prompt\">HQ-EDGE-RTR-01#</span> <span class=\"cli-cmd\">show ip nat translations</span>\n<span class=\"cli-output\">Pro Inside global          Inside local           Outside local         Outside global</span>\n<span class=\"cli-highlight\">tcp 203.0.113.1:54321      192.168.10.50:54321    93.184.216.34:443     93.184.216.34:443</span>\n<span class=\"cli-output\">udp 203.0.113.1:60112      192.168.10.52:60112    8.8.8.8:53            8.8.8.8:53</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01#</span> <span class=\"cli-cmd\">show ip dhcp binding</span>\n<span class=\"cli-output\">IP address       Client-ID/Hardware address     Lease expiration        Type</span>\n<span class=\"cli-output\">192.168.10.11    0100.5079.6668.00              Aug 24 2026 02:15 PM    Automatic</span>\n\n<span class=\"cli-prompt\">HQ-EDGE-RTR-01#</span> <span class=\"cli-cmd\">show ntp status</span>\n<span class=\"cli-highlight\">Clock is synchronized, stratum 2, reference is 216.239.35.0</span>\n<span class=\"cli-output\">nominal freq is 250.0000 Hz, actual freq is 249.9990 Hz, precision is 2**18</span>\n<span class=\"cli-output\">reference time is E8D3921B.432B1A00 (14:32:05.262 UTC Mon Aug 17 2026)</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 4-1: Edge PAT, DHCP & Relay Lab                        |\n|                                                                                    |\n|  [ Branch PC-01 ]                                             [ Central Services ] |\n|  DHCP Client                                                  Syslog / NTP Server  |\n|         |                                                             |            |\n|         v                                                             v            |\n|  [ Branch Switch ] ---> [ Branch RTR ] ===== [ HQ Core RTR ] ---> [ HQ Switch ]     |\n|   (VLAN 10)             Gi0/0 (Helper)       (DHCP Server)                         |\n|                         ip helper-address                                          |\n|                         172.16.1.1                                                 |\n+------------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Configure HQ Core RTR as DHCP Server for Branch Subnet <code>192.168.10.0/24</code>.</li>\n  <li>Configure Branch RTR interface <code>GigabitEthernet0/0</code> with IP <code>192.168.10.1/24</code> and command <code>ip helper-address 172.16.1.1</code>.</li>\n  <li>Open Branch PC-01, set IP Configuration to <strong>DHCP</strong>. Verify that PC-01 receives an IP address in the <code>192.168.10.X</code> range across the routed boundary.</li>\n  <li>Configure PAT Overload on HQ Core Router's WAN interface. Verify outbound connectivity from PC-01 to Public Web Server.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">IP Services Traps</div>\n  <ul>\n    <li><strong>Forgetting 'overload' Keyword:</strong> If you configure <code>ip nat inside source list 1 interface Gi0/0/1</code> without the trailing keyword <strong><code>overload</code></strong>, the router performs Dynamic NAT instead of PAT. The very first host consumes the single public IP and all other hosts are completely blocked.</li>\n    <li><strong>Inverted NAT Interfaces:</strong> Assigning <code>ip nat inside</code> to the Internet port and <code>ip nat outside</code> to the LAN port breaks NAT translation and halts traffic.</li>\n    <li><strong>DHCP Exclusion Range Placement:</strong> <code>ip dhcp excluded-address</code> must be entered in <em>Global Configuration Mode</em>, NOT within the <code>dhcp-config</code> sub-mode.</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>Which DSCP marking value represents Expedited Forwarding (EF) for voice payload traffic?</p>\n  <div class=\"question-options\">\n    A) DSCP 0<br/>\n    B) DSCP 24<br/>\n    C) DSCP 34<br/>\n    D) DSCP 46\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: D</span><br/>\n    <strong>Technical Explanation:</strong> Expedited Forwarding (EF) is defined in RFC 3246 with binary value <code>101110</code>, which equals decimal <strong>46</strong> (equivalent to legacy IP Precedence 5). It is used to direct voice packets into the strict Low Latency Queue (LLQ).\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c4-1",
    "title": "PAT / NAT Overload",
    "highlight": "Many-to-One Port Multiplexing",
    "description": "Thousands of internal private hosts share a single public IP address using unique Layer 4 source ports.",
    "icon": "🔄",
    "deepDive": "Port Address Translation (PAT) modifies both the Layer 3 IP and Layer 4 source port on outbound packets. Up to ~64,000 concurrent sessions can be maintained per public IP address. Inbound return packets are de-multiplexed using the translation state table.",
    "formula": "ip nat inside source list <ACL> interface <IF> overload",
    "examTip": "Forgetting the \"overload\" keyword converts PAT into dynamic 1-to-1 NAT, locking out all subsequent hosts."
  },
  {
    "id": "c4-2",
    "title": "DHCP DORA Exchange",
    "highlight": "Discover -> Offer -> Request -> ACK",
    "description": "Discover (Broadcast) -> Offer (Unicast/Broadcast) -> Request (Broadcast) -> ACK (Unicast/Broadcast).",
    "icon": "📡",
    "deepDive": "A DHCP client broadcasts a Discover packet on UDP port 67. DHCP servers reply with an Offer containing an IP lease. The client broadcasts a Request accepting the parameters. The server confirms with an Acknowledgment. DHCP Relay (\"ip helper-address\") forwards UDP broadcasts across routers.",
    "formula": "Client: UDP 68 | Server: UDP 67 | Relay: ip helper-address",
    "examTip": "ip dhcp excluded-address must be executed in Global Config mode, NOT inside the dhcp pool sub-mode."
  },
  {
    "id": "c4-3",
    "title": "QoS & Low Latency Queuing",
    "highlight": "DSCP EF 46 (Priority LLQ)",
    "description": "Voice packets require <=150ms one-way latency, <=30ms jitter, and <=1% loss. Routed into Strict Priority LLQ.",
    "icon": "🎙️",
    "deepDive": "Differentiated Services Code Point (DSCP) uses 6 bits in the IP header (0-63). Expedited Forwarding (EF, value 46 / 101110) guarantees strict priority queuing for VoIP payload. Assured Forwarding (AF) classes provide guaranteed bandwidth with variable drop probabilities.",
    "formula": "DSCP EF = 46 (Voice Payload) | CS3 = 24 (Voice Signaling)",
    "examTip": "Voice payload uses UDP RTP ports (16384-32767) marked DSCP EF (46)."
  }
],
  tasks: [
    {
      id: "m4-t1",
      title: "Exclude Gateway DHCP Range",
      description: "Reserve addresses from being dynamically assigned",
      hint: "Type \"ip dhcp excluded-address 192.168.10.1 192.168.10.10\"",
      check: (s) => s.config?.dhcpExcluded?.length > 0,
      xp: 50
    },
    {
      id: "m4-t2",
      title: "Create DHCP Pool CORPORATE_LAN",
      description: "Configure dynamic IP pool parameters",
      hint: "Type \"ip dhcp pool CORPORATE_LAN\" then \"network 192.168.10.0 255.255.255.0\"",
      check: (s) => !!s.config?.dhcpPools?.['CORPORATE_LAN'],
      xp: 50
    },
    {
      id: "m4-t3",
      title: "Configure NAT Inside Interface",
      description: "Designate Gi0/0/0 as inside NAT boundary",
      hint: "Under Gi0/0/0, type \"ip nat inside\"",
      check: (s) => s.config?.interfaces?.['GigabitEthernet0/0/0']?.natInside === true,
      xp: 50
    },
    {
      id: "m4-t4",
      title: "Configure NAT Outside Interface",
      description: "Designate Gi0/0/1 as outside NAT boundary",
      hint: "Under Gi0/0/1, type \"ip nat outside\"",
      check: (s) => s.config?.interfaces?.['GigabitEthernet0/0/1']?.natOutside === true,
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q4-1",
    "question": "Which DSCP marking value represents Expedited Forwarding (EF) for real-time voice payload traffic?",
    "options": [
      "DSCP 0 (Best Effort)",
      "DSCP 24 (CS3)",
      "DSCP 34 (AF41)",
      "DSCP 46 (EF)"
    ],
    "correctIndex": 3,
    "explanation": "Expedited Forwarding (EF) is defined in RFC 3246 with binary value 101110, which equals decimal 46. It is used to direct real-time voice payload into strict Low Latency Queuing.",
    "topic": "Quality of Service"
  },
  {
    "id": "q4-2",
    "question": "What is the function of the \"ip helper-address\" command when applied to a router interface?",
    "options": [
      "It translates private IP addresses to public IPs using NAT.",
      "It intercepts client UDP broadcasts (like DHCP Discover) and forwards them as unicast to a centralized server.",
      "It synchronizes the local router clock with an external Stratum 1 NTP server.",
      "It protects switch ports from rogue DHCP server injections."
    ],
    "correctIndex": 1,
    "explanation": "\"ip helper-address\" enables the router to act as a DHCP Relay Agent, converting UDP broadcast traffic (port 67) into unicast packets directed to a remote DHCP server IP.",
    "topic": "DHCP Services"
  },
  {
    "id": "q4-3",
    "question": "Which Syslog severity level represents an Error condition?",
    "options": [
      "Level 1",
      "Level 2",
      "Level 3",
      "Level 4"
    ],
    "correctIndex": 2,
    "explanation": "Syslog levels range from 0 (Emergency) to 7 (Debug). Level 3 is Error, Level 2 is Critical, Level 1 is Alert, and Level 0 is Emergency.",
    "topic": "Network Management"
  }
],
  topology: {
  "nodes": [
    {
      "id": "LAN",
      "label": "Inside-LAN",
      "type": "pc",
      "x": 20,
      "y": 50,
      "ip": "192.168.10.100"
    },
    {
      "id": "R1",
      "label": "NAT-Gateway",
      "type": "router",
      "x": 50,
      "y": 50,
      "ip": "Gi0/0/0"
    },
    {
      "id": "WAN",
      "label": "Internet-ISP",
      "type": "cloud",
      "x": 80,
      "y": 50,
      "ip": "203.0.113.1"
    }
  ],
  "links": [
    {
      "from": "LAN",
      "to": "R1",
      "label": "Inside NAT (Gi0/0/0)",
      "interfaceFrom": "Fa0",
      "interfaceTo": "Gi0/0/0"
    },
    {
      "from": "R1",
      "to": "WAN",
      "label": "Outside NAT (Gi0/0/1)",
      "interfaceFrom": "Gi0/0/1",
      "interfaceTo": "Eth0"
    }
  ]
},
  autoTypeCommands: [
  "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
  "ip dhcp pool CORPORATE_LAN",
  "network 192.168.10.0 255.255.255.0",
  "default-router 192.168.10.1",
  "exit",
  "interface GigabitEthernet0/0/0",
  "ip nat inside",
  "exit",
  "interface GigabitEthernet0/0/1",
  "ip nat outside",
  "exit"
]
};
