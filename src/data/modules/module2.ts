import type { ModuleData, CliState } from '../../types';

export const module2: ModuleData = {
  id: 2,
  title: "Layer 2 Switching, STP & Wireless",
  shortName: "VLANs, STP & EtherChannel",
  icon: "🔀",
  description: "VLAN segmentation, 802.1Q trunking, Rapid PVST+ spanning tree, EtherChannel, and Port Security.",
  examWeight: "20%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\SpanningTree\\STP.pkt",
  lessons: [
  {
    "id": "m2-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header\" id=\"module-2\">Module 2: Network Access, Layer 2 Switching & Wireless</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        Enterprise Layer 2 Access Topology                         |\n|                                                                                   |\n|                   [ Core / Distribution Switch: SW-ROOT ]                         |\n|                   (Spanning Tree Priority: 4096 / Root Bridge)                    |\n|                         /                           \\                             |\n|       Port-Channel 1   /                             \\  Port-Channel 2            |\n|       (LACP Active)   /                               \\ (LACP Active)             |\n|                      v                                 v                          |\n|         [ Access Switch: SW-01 ] <----------------- [ Access Switch: SW-02 ]      |\n|                                   Port-Channel 3                                  |\n|                                   (One Port in Alternate/Discarding Mode)         |\n|             |                                             |                       |\n|       +-----+-----+                                 +-----+-----+                 |\n|       |           |                                 |           |                 |\n|    [PC-10]     [AP-01]                           [PC-20]     [IP Phone]           |\n|    (Data)      (CAPWAP)                          (Data)      (Voice + PC)         |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">The Secure Corporate Tower & Traffic Flow</div>\n  <p>Consider a 50-story corporate skyscraper with diverse departments and security demands:</p>\n  <p><strong>1. VLANs (Isolated Floors):</strong> You do not want visitors wandering into the high-security accounting vault. VLANs create separate, soundproof floors within the same physical building. People on Floor 10 (Finance) cannot talk to Floor 20 (Engineering) without passing through security turnstiles (a Router).</p>\n  <p><strong>2. 802.1Q Trunks (The Freight Elevator):</strong> When employees travel between corporate buildings, they ride in a single shared elevator. To prevent mixing people up, the elevator attendant tags a colored visitor badge to each person's jacket (802.1Q VLAN Tag) and removes it when they step onto their floor.</p>\n  <p><strong>3. Spanning Tree Protocol (Anti-Stampede Doors):</strong> If circular hallway corridors are built without control doors, a panic alarm will cause people to run in endless circles forever, multiplying until the building collapses (Broadcast Storm). STP automatically locks one hallway door (Blocking state) to keep a clean tree-like exit path, and instantly unlocks it if the main path burns down.</p>\n  <p><strong>4. EtherChannel (Multi-Lane Expressways):</strong> Rather than hiring a single courier van, you bundle 4 lanes together into a single unified super-freeway (Link Aggregation) that shares the load and keeps moving even if two lanes get flat tires.</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 VLANs & IEEE 802.1Q Encapsulation</h3>\n<p>A Virtual Local Area Network (VLAN) creates logically isolated broadcast domains on a single physical switch. By default, all ports belong to VLAN 1.</p>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        IEEE 802.1Q VLAN Tag (4 Bytes / 32 Bits)                   |\n|                                                                                   |\n|  +--------------------+-------------------+---------------+--------------------+  |\n|  |    TPID (16 bits)  |  Priority (3 bits)| DEI/CFI (1 b) |   VLAN ID (12 bits)|  |\n|  |     0x8100         |   802.1p CoS      | Drop Eligible |     0 to 4095      |  |\n|  +--------------------+-------------------+---------------+--------------------+  |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<ul>\n  <li><strong>Tag Protocol Identifier (TPID):</strong> 16-bit field fixed at <code>0x8100</code> identifying the frame as 802.1Q tagged.</li>\n  <li><strong>Priority Code Point (PCP / 802.1p CoS):</strong> 3-bit field (values 0–7) specifying Layer 2 Quality of Service (e.g., CoS 5 for Voice traffic).</li>\n  <li><strong>Drop Eligible Indicator (DEI):</strong> 1-bit flag indicating frame can be dropped during network congestion.</li>\n  <li><strong>VLAN Identifier (VID):</strong> 12-bit field allowing $2^{12} = 4096$ total VLANs:\n    <ul>\n      <li><code>VLAN 0, 4095</code>: Reserved.</li>\n      <li><code>VLAN 1</code>: Default system VLAN (carries CDP, DTP, PAgP, VTP, STP BPDUs; cannot be deleted).</li>\n      <li><code>VLAN 2 – 1001</code>: Normal range (stored in <code>vlan.dat</code> in Flash memory).</li>\n      <li><code>VLAN 1002 – 1005</code>: Legacy Token Ring / FDDI default VLANs.</li>\n      <li><code>VLAN 1006 – 4094</code>: Extended range (enterprise routing, stored in <code>running-config</code>).</li>\n    </ul>\n  </li>\n  <li><strong>Native VLAN:</strong> Frames belonging to the Native VLAN (default: VLAN 1) traverse 802.1Q trunks <em>completely untagged</em>. <strong>Security Mandate:</strong> Change the native VLAN on all trunks to an unused dummy VLAN (e.g., VLAN 999) to prevent double-tagging VLAN hopping attacks.</li>\n  <li><strong>Voice VLAN:</strong> Allows an access switchport to carry both untagged data from a workstation and 802.1Q CoS-tagged VoIP packets from an auxiliary IP Phone on a single physical cable.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.2 Dynamic Trunking Protocol (DTP)</h3>\n<p>DTP is a Cisco proprietary point-to-point protocol that automatically negotiates trunking between switch interfaces.</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Local Port Mode</th>\n      <th>Dynamic Auto</th>\n      <th>Dynamic Desirable</th>\n      <th>Trunk</th>\n      <th>Access</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Dynamic Auto</strong></td>\n      <td>Access (No trunk)</td>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td>Access</td>\n    </tr>\n    <tr>\n      <td><strong>Dynamic Desirable</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td>Access</td>\n    </tr>\n    <tr>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td><strong>Trunk</strong></td>\n      <td>Mismatch Error</td>\n    </tr>\n    <tr>\n      <td><strong>Access</strong></td>\n      <td>Access</td>\n      <td>Access</td>\n      <td>Mismatch Error</td>\n      <td>Access</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Security Best Practice:</strong> Never use DTP in production. Explicitly configure <code>switchport mode access</code> or <code>switchport mode trunk</code>, and disable negotiation using <code>switchport nonegotiate</code>.</p>\n\n<h3 class=\"subsection-header\">2.3 Spanning Tree Protocol (STP 802.1D vs RSTP 802.1w)</h3>\n<p>STP eliminates Layer 2 loops, broadcast storms, and MAC table thrashing by calculating a loop-free spanning tree topology.</p>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        STP Bridge Identifier (BID) - 8 Bytes                      |\n|                                                                                   |\n|  +------------------------+-----------------------------+----------------------+  |\n|  | Bridge Priority (4 b)  | Sys ID Ext / VLAN ID (12 b) |  Base MAC (48 bits)  |  |\n|  | (0 to 61440, step 4096)|      1 to 4094              |  00:1A:2B:3C:4D:5E   |  |\n|  +------------------------+-----------------------------+----------------------+  |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Root Bridge Election Decision Tree:</strong></p>\n<ol>\n  <li>Lowest <strong>Bridge Priority</strong> (Default is <code>32768</code>). Must be configured in multiples of 4096.</li>\n  <li>If priorities tie, the switch with the lowest numerical <strong>Base MAC Address</strong> wins.</li>\n</ol>\n\n<table>\n  <thead>\n    <tr>\n      <th>STP Feature</th>\n      <th>Legacy STP (IEEE 802.1D)</th>\n      <th>Rapid PVST+ (IEEE 802.1w)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Convergence Speed</strong></td>\n      <td>Slow (30 to 50 seconds)</td>\n      <td>Fast (Sub-second to 2 seconds via Proposal/Agreement handshake)</td>\n    </tr>\n    <tr>\n      <td><strong>Port States</strong></td>\n      <td>Blocking &rarr; Listening (15s) &rarr; Learning (15s) &rarr; Forwarding</td>\n      <td><strong>Discarding</strong> &rarr; <strong>Learning</strong> &rarr; <strong>Forwarding</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Port Roles</strong></td>\n      <td>Root Port, Designated Port, Non-Designated (Blocking)</td>\n      <td><strong>Root Port</strong>, <strong>Designated Port</strong>, <strong>Alternate Port</strong> (backup to Root), <strong>Backup Port</strong> (backup to Designated)</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Standard Path Costs (IEEE 802.1D vs 802.1w Short/Long):</strong></p>\n<ul>\n  <li>10 Mbps: Cost = 100 (Long: 2,000,000)</li>\n  <li>100 Mbps: Cost = 19 (Long: 200,000)</li>\n  <li>1 Gbps: Cost = 4 (Long: 20,000)</li>\n  <li>10 Gbps: Cost = 2 (Long: 2,000)</li>\n</ul>\n\n<p><strong>STP Hardening Toolkit:</strong></p>\n<ul>\n  <li><strong>PortFast:</strong> Immediately transitions access ports from Discarding to Forwarding, bypassing listening/learning. Configured ONLY on edge ports connected to end hosts.</li>\n  <li><strong>BPDU Guard:</strong> If a BPDU frame is received on a PortFast-enabled port, BPDU Guard instantly disables the port, putting it into <code>err-disabled</code> state to prevent rogue switches.</li>\n  <li><strong>Root Guard:</strong> Prevents an unauthorized downstream switch from becoming the Root Bridge. If superior BPDUs are received, the port transitions to <code>root-inconsistent</code> state.</li>\n  <li><strong>Loop Guard:</strong> Prevents alternate or root ports from becoming designated ports if BPDUs stop arriving due to unidirectional link failures.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.4 Link Aggregation (EtherChannel)</h3>\n<p>Bundles up to 8 active physical links into a single logical channel (Port-Channel) to multiply bandwidth and provide instant link redundancy.</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Protocol</th>\n      <th>Standard</th>\n      <th>Active Mode</th>\n      <th>Passive Mode</th>\n      <th>Channel Formation Matrix</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>LACP</strong></td>\n      <td>IEEE 802.3ad / 802.3ax (Open)</td>\n      <td><code>active</code></td>\n      <td><code>passive</code></td>\n      <td>Active + Active = <strong>Yes</strong><br/>Active + Passive = <strong>Yes</strong><br/>Passive + Passive = <strong>No</strong></td>\n    </tr>\n    <tr>\n      <td><strong>PAgP</strong></td>\n      <td>Cisco Proprietary</td>\n      <td><code>desirable</code></td>\n      <td><code>auto</code></td>\n      <td>Desirable + Desirable = <strong>Yes</strong><br/>Desirable + Auto = <strong>Yes</strong><br/>Auto + Auto = <strong>No</strong></td>\n    </tr>\n    <tr>\n      <td><strong>Static</strong></td>\n      <td>Manual (No negotiation)</td>\n      <td><code>on</code></td>\n      <td><code>on</code></td>\n      <td><code>on</code> + <code>on</code> = <strong>Yes</strong> (Risk of loops if miswired)</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3 class=\"subsection-header\">2.5 Enterprise Wireless Architectures</h3>\n<ul>\n  <li><strong>Autonomous APs (Fat APs):</strong> Standalone access points. Every AP is configured independently with its own RF, security, and VLAN mappings. Does not scale for enterprise.</li>\n  <li><strong>Split-MAC Architecture (Lightweight APs + WLC):</strong>\n    <ul>\n      <li><strong>Control and Provisioning of Wireless Access Points (CAPWAP):</strong> Encapsulates all wireless traffic between AP and Wireless LAN Controller (WLC).\n        <ul>\n          <li><strong>Control Plane Tunnel:</strong> UDP Port <code>5246</code> (Encrypted via DTLS).</li>\n          <li><strong>Data Plane Tunnel:</strong> UDP Port <code>5247</code> (Encapsulates user 802.11 frames).</li>\n        </ul>\n      </li>\n      <li><strong>Split-MAC Function Allocation:</strong>\n        <ul>\n          <li><em>Lightweight AP Handles Real-Time RF:</em> Beacon transmission, 802.11 frame ACKs, signal strength monitoring, frame queuing.</li>\n          <li><em>WLC Handles Control & Processing:</em> Client association, 802.1X/EAP authentication, 802.11 to 802.3 translation, inter-AP roaming, RF power channel assignment (RRM).</li>\n        </ul>\n      </li>\n    </ul>\n  </li>\n  <li><strong>RF Spectrum & Non-Overlapping Channels:</strong>\n    <ul>\n      <li><strong>2.4 GHz Band:</strong> 11 channels in North America (20 MHz channels). Only <strong>Channels 1, 6, and 11</strong> do not overlap. High interference.</li>\n      <li><strong>5 GHz Band:</strong> Up to 24 non-overlapping 20 MHz channels (UNII-1, UNII-2/DFS, UNII-3). Higher throughput, less wall penetration.</li>\n    </ul>\n  </li>\n  <li><strong>Wireless Security:</strong>\n    <ul>\n      <li><strong>WPA2-Personal (Pre-Shared Key - PSK):</strong> Uses 4-way handshake with AES-CCMP encryption. Vulnerable to offline dictionary brute force.</li>\n      <li><strong>WPA3-Personal (SAE - Simultaneous Authentication of Equals):</strong> Replaces PSK with the Dragonfly handshake (RFC 7664), rendering offline dictionary attacks mathematically impossible.</li>\n      <li><strong>WPA2/WPA3-Enterprise (802.1X / EAP):</strong> Integrates with central RADIUS/TACACS+ and Active Directory. Uses Extensible Authentication Protocol (EAP-TLS, PEAP) with individual user credentials.</li>\n    </ul>\n  </li>\n</ul>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: Spanning Tree & Port-Channels</h2>\n\n<h3 class=\"subsection-header\">3.1 Priority Increments & Root Bridge Calculation</h3>\n<p>Because the 16-bit Priority field is split into a 4-bit Priority and a 12-bit VLAN ID (System ID Extension), the 4 priority bits occupy values $2^{12}, 2^{13}, 2^{14}, 2^{15}$ ($4096, 8192, 16384, 32768$).</p>\n$$\text{Total Bridge Priority} = (\text{Configured Multiplier of } 4096) + \text{VLAN ID}$$\n<p><em>Example:</em> Switch configured with priority <code>4096</code> on VLAN 10:</p>\n$$\text{Calculated Priority} = 4096 + 10 = mathbf{4106}$$\n\n<h2 class=\"section-header\">4. Cisco IOS CLI Master Reference</h2>\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! ENTERPRISE LAYER 2 SWITCHING, STP, TRUNKING &amp; ETHERCHANNEL MASTER CONFIG</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-prompt\">SW-ROOT#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! Step 1: Create Enterprise VLANs</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">vlan 10</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">name Corporate_Data</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">vlan 20</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">name Voice_VoIP</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">vlan 99</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">name Management_SVI</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">vlan 999</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">name Native_Dummy_VLAN</span>\n<span class=\"cli-prompt\">SW-ROOT(config-vlan)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Step 2: Enforce Rapid PVST+ and Set Root Bridge Priorities</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">spanning-tree mode rapid-pvst</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">spanning-tree vlan 10,20,99 root primary</span>     <span class=\"cli-comment\">! Sets priority to 24576</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">spanning-tree portfast default</span>                 <span class=\"cli-comment\">! Globally enables PortFast on access ports</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">spanning-tree portfast bpduguard default</span>       <span class=\"cli-comment\">! Protects all PortFast ports</span>\n\n<span class=\"cli-comment\">! Step 3: Configure Layer 2 LACP EtherChannel (Ports Gi0/1 and Gi0/2)</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">interface range GigabitEthernet0/1 - 2</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if-range)#</span> <span class=\"cli-cmd\">channel-group 1 mode active</span>          <span class=\"cli-comment\">! LACP Active Negotiation</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if-range)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Step 4: Configure Logical Port-Channel 1 as Hardened Trunk</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">interface Port-channel 1</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">description Core-Trunk-Uplink-to-SW01</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport trunk encapsulation dot1q</span>        <span class=\"cli-comment\">! Required on older Catalyst 3560/3750</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport mode trunk</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport trunk native vlan 999</span>            <span class=\"cli-comment\">! Secure Native VLAN</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport trunk allowed vlan 10,20,99</span>       <span class=\"cli-comment\">! Restrict allowed VLANs</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport nonegotiate</span>                      <span class=\"cli-comment\">! Disable DTP</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Step 5: Configure Access Port with Voice VLAN (FastEthernet0/10)</span>\n<span class=\"cli-prompt\">SW-ROOT(config)#</span> <span class=\"cli-cmd\">interface FastEthernet0/10</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">description User-Workstation-and-Cisco-Phone</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport mode access</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport access vlan 10</span>                  <span class=\"cli-comment\">! Untagged Data VLAN</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">switchport voice vlan 20</span>                   <span class=\"cli-comment\">! 802.1p Tagged Voice VLAN</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">spanning-tree portfast</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">spanning-tree bpduguard enable</span>\n<span class=\"cli-prompt\">SW-ROOT(config-if)#</span> <span class=\"cli-cmd\">end</span></code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<pre><code><span class=\"cli-prompt\">SW-ROOT#</span> <span class=\"cli-cmd\">show interfaces trunk</span>\n<span class=\"cli-output\">Port        Mode             Encapsulation  Status        Native vlan</span>\n<span class=\"cli-output\">Po1         on               802.1q         trunking      999</span>\n\n<span class=\"cli-output\">Port        Vlans allowed on trunk</span>\n<span class=\"cli-output\">Po1         10,20,99</span>\n\n<span class=\"cli-prompt\">SW-ROOT#</span> <span class=\"cli-cmd\">show etherchannel summary</span>\n<span class=\"cli-output\">Flags:  D - down        P - bundled in port-channel</span>\n<span class=\"cli-output\">        I - stand-alone s - suspended</span>\n<span class=\"cli-output\">        H - Hot-standby (LACP only)</span>\n<span class=\"cli-output\">        R - Layer3      S - Layer2</span>\n<span class=\"cli-output\">Group  Port-channel  Protocol    Ports</span>\n<span class=\"cli-output\">------+-------------+-----------+-----------------------------------------------</span>\n<span class=\"cli-highlight\">1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)</span>\n<span class=\"cli-comment\">! Note: 'SU' indicates Layer 2 (S) and In Use (U). '(P)' indicates properly bundled.</span>\n\n<span class=\"cli-prompt\">SW-ROOT#</span> <span class=\"cli-cmd\">show spanning-tree vlan 10</span>\n<span class=\"cli-output\">VLAN0010</span>\n<span class=\"cli-output\">  Spanning tree enabled protocol rstp</span>\n<span class=\"cli-output\">  Root ID    Priority    24586</span>\n<span class=\"cli-output\">             Address     0001.9654.1200</span>\n<span class=\"cli-highlight\">             This bridge is the root</span>\n<span class=\"cli-output\">             Hello Time   2 sec  Max Age 20 sec  Forward Delay 15 sec</span>\n\n<span class=\"cli-output\">Interface           Role Sts Cost      Prio.Nbr Type</span>\n<span class=\"cli-output\">------------------- ---- --- --------- -------- --------------------------------</span>\n<span class=\"cli-output\">Po1                 Desg FWD 3         128.65   P2p</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 2-1: Redundant Triangle Topology                       |\n|                                                                                    |\n|                                [ SW-ROOT ]                                         |\n|                                /         \\                                        |\n|                     (Po1 LACP)/           \\(Po2 LACP)                             |\n|                              v             v                                       |\n|                          [ SW-01 ] ======= [ SW-02 ]                               |\n|                                    (Po3 LACP)                                      |\n+------------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Place 3 Cisco 2960 switches. Cable two Gigabit links between each pair (6 links total).</li>\n  <li>Bundle each pair into LACP channels: SW-ROOT to SW-01 (Po1), SW-ROOT to SW-02 (Po2), SW-01 to SW-02 (Po3) using <code>channel-group X mode active</code>.</li>\n  <li>Configure all Port-Channels as 802.1Q Trunks with Native VLAN 999.</li>\n  <li>Execute <code>spanning-tree vlan 10,20,99 root primary</code> on SW-ROOT.</li>\n  <li>Execute <code>show spanning-tree</code> across all switches and verify that SW-ROOT has all ports in <strong>Designated / Forwarding</strong> status, while SW-02 has one Port-Channel in <strong>Alternate / Discarding</strong> status.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">Layer 2 Troubleshooting Traps</div>\n  <ul>\n    <li><strong>EtherChannel Parameter Mismatch:</strong> If physical interfaces bundled into a Port-Channel have differing speeds, duplex settings, native VLANs, or allowed VLAN lists, the port channel will suspend the mismatched ports (<code>Gi0/1(s)</code> in <code>show etherchannel summary</code>).</li>\n    <li><strong>PortFast on Switch-to-Switch Links:</strong> Enabling PortFast on a trunk link between switches disables the loop detection hold-down timers, causing instant catastrophic broadcast storms if a loop is introduced.</li>\n    <li><strong>Native VLAN Mismatch:</strong> If SW1 has native VLAN 1 and SW2 has native VLAN 999, CDP will alert <code>%CDP-4-NATIVE_VLAN_MISMATCH</code> and traffic from VLAN 1 will leak into VLAN 999.</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>An administrator configures two switches connected via interfaces Gi0/1 and Gi0/2. On Switch A, the mode is set to <code>channel-group 1 mode desirable</code>. Which command must be entered on Switch B to form a PAgP EtherChannel?</p>\n  <div class=\"question-options\">\n    A) channel-group 1 mode active<br/>\n    B) channel-group 1 mode passive<br/>\n    C) channel-group 1 mode auto<br/>\n    D) channel-group 1 mode on\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: C</span><br/>\n    <strong>Technical Explanation:</strong> PAgP uses <code>desirable</code> and <code>auto</code> modes. <code>desirable</code> actively initiates negotiation, while <code>auto</code> passively waits. An EtherChannel forms between Desirable-Desirable and Desirable-Auto. (Active/Passive belong to LACP, and <code>on</code> is static).\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c2-1",
    "title": "Rapid PVST+ (802.1w)",
    "highlight": "Sub-Second Convergence",
    "description": "Replaces 802.1D 50-second timers with Discarding, Learning, Forwarding states and instant Proposal/Agreement handshake.",
    "icon": "🌲",
    "deepDive": "802.1w RSTP introduces Edge ports (PortFast), Root ports, Alternate ports (backup to Root), and Backup ports (backup to Designated). Synchronization occurs through an explicit point-to-point Proposal/Agreement handshake rather than waiting for timer expirations.",
    "formula": "Bridge ID = Priority (multiple of 4096) + Sys-Ext-ID (VLAN) + MAC",
    "examTip": "Lowest Bridge ID wins Root Bridge election. Default priority is 32768 + VLAN ID."
  },
  {
    "id": "c2-2",
    "title": "802.1Q Trunk Encapsulation",
    "highlight": "4-Byte Tag (VID 12-bit)",
    "description": "Inserts 4-byte 802.1Q header with TPID (0x8100), 3-bit Priority (PCP), 1-bit DEI, and 12-bit VLAN ID (0-4095).",
    "icon": "🏷️",
    "deepDive": "Standard Ethernet frames have no VLAN information. 802.1Q inserts a 4-byte tag after the Source MAC address. Native VLAN traffic travels untagged across the trunk link. Both ends of a trunk MUST agree on the native VLAN number to avoid VLAN hopping leaks.",
    "formula": "4-Byte Header: TPID (16b) + PCP (3b) + DEI (1b) + VID (12b)",
    "examTip": "Native VLAN mismatch triggers CDP error messages and causes cross-VLAN traffic leakage."
  },
  {
    "id": "c2-3",
    "title": "EtherChannel Protocols",
    "highlight": "LACP (802.3ad) vs PAgP",
    "description": "LACP (open standard) uses active/passive modes; PAgP (Cisco proprietary) uses desirable/auto modes.",
    "icon": "🔗",
    "deepDive": "LACP bundles up to 8 active physical links into one logical channel. Active initiates LACP negotiation; Passive only responds. Active-Active and Active-Passive successfully negotiate. Passive-Passive fails.",
    "formula": "LACP: Active/Passive | PAgP: Desirable/Auto",
    "examTip": "Port speed, duplex, trunking mode, allowed VLANs, and native VLAN MUST match identically across all bundled ports."
  }
],
  tasks: [
    {
      id: "m2-t1",
      title: "Set Spanning Tree Mode to Rapid-PVST",
      description: "Configure rapid per-VLAN spanning tree globally",
      hint: "Type \"spanning-tree mode rapid-pvst\"",
      check: (s) => s.config?.stpMode === 'rapid-pvst',
      xp: 50
    },
    {
      id: "m2-t2",
      title: "Create VLAN 10 Entry",
      description: "Add VLAN 10 to the local VLAN database",
      hint: "Type \"vlan 10\"",
      check: (s) => !!s.config?.vlans?.['10'],
      xp: 50
    },
    {
      id: "m2-t3",
      title: "Configure Access Port on Gi0/0/1",
      description: "Set Gi0/0/1 to switchport access mode",
      hint: "Under interface Gi0/0/1, type \"switchport mode access\"",
      check: (s) => s.config?.interfaces?.['GigabitEthernet0/0/1']?.switchportMode === 'access',
      xp: 50
    },
    {
      id: "m2-t4",
      title: "Enable Port Security",
      description: "Activate port security on interface Gi0/0/1",
      hint: "Type \"switchport port-security\"",
      check: (s) => s.config?.interfaces?.['GigabitEthernet0/0/1']?.portSecurity === true,
      xp: 50
    },
    {
      id: "m2-t5",
      title: "Set Port Security Violation Mode",
      description: "Set violation behavior to restrict or shutdown",
      hint: "Type \"switchport port-security violation restrict\"",
      check: (s) => ['restrict', 'shutdown', 'protect'].includes(s.config?.interfaces?.['GigabitEthernet0/0/1']?.psViolation || ''),
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q2-1",
    "question": "Which combination of EtherChannel modes will successfully establish an active LACP bundle?",
    "options": [
      "Active and Active",
      "Passive and Passive",
      "Auto and Auto",
      "Desirable and Passive"
    ],
    "correctIndex": 0,
    "explanation": "Active-Active and Active-Passive form an LACP EtherChannel bundle because at least one side actively initiates negotiation. Passive-Passive never initiates. Auto/Desirable belong to Cisco PAgP.",
    "topic": "EtherChannel Technologies"
  },
  {
    "id": "q2-2",
    "question": "What is the default STP Bridge Priority value on a Cisco Catalyst switch for VLAN 10 in PVST+ mode?",
    "options": [
      "32768",
      "32778",
      "4096",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "PVST+ uses the Extended System ID: Bridge Priority = Base Priority (32768) + VLAN ID (10) = 32778.",
    "topic": "Spanning Tree Protocol"
  },
  {
    "id": "q2-3",
    "question": "What is the consequence of a Port Security violation when the port is configured in \"restrict\" mode?",
    "options": [
      "The port transitions into err-disabled state and shuts down.",
      "Frames with unauthorized MACs are dropped, a Syslog message is generated, and violation counter increments.",
      "Frames are dropped silently without logging or counters.",
      "The MAC address is automatically converted to sticky and allowed."
    ],
    "correctIndex": 1,
    "explanation": "Restrict mode drops unauthorized frames, generates Syslog messages/SNMP traps, and increments the violation counter (unlike Protect which drops silently, or Shutdown which err-disables the interface).",
    "topic": "Switch Security"
  }
],
  topology: {
  "nodes": [
    {
      "id": "SW1",
      "label": "HQ-DIST-SW01",
      "type": "switch",
      "x": 25,
      "y": 50
    },
    {
      "id": "SW2",
      "label": "HQ-ACC-SW01",
      "type": "switch",
      "x": 75,
      "y": 50
    }
  ],
  "links": [
    {
      "from": "SW1",
      "to": "SW2",
      "label": "802.1Q Trunk (Gi0/1)",
      "interfaceFrom": "Gi0/1",
      "interfaceTo": "Gi0/1"
    }
  ]
},
  autoTypeCommands: [
  "spanning-tree mode rapid-pvst",
  "vlan 10",
  "name Sales_Data",
  "exit",
  "interface GigabitEthernet0/0/1",
  "switchport mode access",
  "switchport access vlan 10",
  "switchport port-security",
  "switchport port-security violation restrict",
  "no shutdown",
  "exit"
]
};
