import type { ModuleData, CliState } from '../../types';

export const module3: ModuleData = {
  id: 3,
  title: "IP Connectivity & Single-Area OSPFv2",
  shortName: "Enterprise Routing & OSPF",
  icon: "🛤️",
  description: "Routing tables, longest prefix match, administrative distance, static routes, and OSPFv2 neighbor adjacencies.",
  examWeight: "25%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\OSPF\\point_to_point.pkt",
  lessons: [
  {
    "id": "m3-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header\" id=\"module-3\">Module 3: IP Connectivity & Enterprise Routing</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        OSPFv2 & HSRP Redundant Routing Topology                   |\n|                                                                                   |\n|                                [ ISP Gateway ]                                    |\n|                                203.0.113.1/30                                     |\n|                                      |                                            |\n|                 +--------------------+--------------------+                       |\n|                 | (Gi0/0/1: 10.0.0.1)     (Gi0/0/1: 10.0.0.2)|                     |\n|         [ HQ-CORE-RTR-01 ] ==================== [ HQ-CORE-RTR-02 ]                 |\n|         (OSPF Area 0, RID 1.1.1.1) Gi0/0/2       (OSPF Area 0, RID 2.2.2.2)       |\n|         (HSRP Active - Priority 110)             (HSRP Standby - Priority 100)    |\n|                 \\                                        /                        |\n|                  \\  Gi0/0/0 (192.168.10.2)  Gi0/0/0     /                         |\n|                   \\                      (192.168.10.3)/                          |\n|                    v                                   v                          |\n|       +-------------------------------------------------------------------+       |\n|       |             HQ-DIST-SW-01 (Virtual Gateway: 192.168.10.1)         |       |\n|       +-------------------------------------------------------------------+       |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">The Master GPS Navigation & Co-Pilot System</div>\n  <p>Imagine navigating a mission-critical cross-country convoy carrying sensitive cargo:</p>\n  <p><strong>1. The Routing Table (The Master Map):</strong> You have road signs (Connected routes), an immutable paper atlas drawn by the highway commissioner (Static Routes), and an active satellite-fed live GPS (Dynamic Routing like OSPF). If the atlas and the GPS conflict, your trust index (<strong>Administrative Distance</strong>) determines which source you believe.</p>\n  <p><strong>2. Longest Prefix Match (Specific Street Address vs. Postal Code):</strong> If one sign says \"California &rarr; West\", another says \"Los Angeles &rarr; Exit 5\", and a third says \"742 Evergreen Terrace &rarr; Turn Right\", you ALWAYS follow the most specific destination rule regardless of speed limit or road width.</p>\n  <p><strong>3. OSPF Link-State (Real-Time Mesh Topology):</strong> Instead of asking your neighbor for directions blindly (Distance Vector hearsay), every driver broadcasts a radar scan of their surrounding roads. Every vehicle reconstructs an identical 3D map of the entire nation and runs Dijkstra's algorithm to calculate the absolute shortest path mathematically.</p>\n  <p><strong>4. HSRP (Dual Active/Standby Co-Pilots):</strong> If the lead driver suddenly suffers a medical emergency, the co-pilot seated next to them grabs the steering wheel and foot pedals in a fraction of a second (HSRP Virtual IP failover) without the passengers ever feeling a bump.</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 The Routing Table Decision Engine</h3>\n<p>When a router receives an IP packet, it executes a three-tier decision hierarchy:</p>\n<ol>\n  <li><strong>Tier 1: Longest Prefix Match (Specificity Wins):</strong> The router searches for the route with the most matching leading binary bits (highest prefix length). A <code>/28</code> route ALWAYS beats a <code>/24</code> route, which ALWAYS beats a <code>/16</code> route, regardless of Administrative Distance or Metric.</li>\n  <li><strong>Tier 2: Administrative Distance (AD - Source Credibility):</strong> If two routing protocols advertise the <em>exact same prefix and mask</em>, the route with the lower AD is installed into the Routing Table (RIB).</li>\n  <li><strong>Tier 3: Metric (Path Cost):</strong> If the exact same prefix is learned from multiple paths <em>within the same routing protocol</em>, the path with the lowest metric is selected. If metrics are equal, <strong>Equal-Cost Multi-Path (ECMP)</strong> load-balancing occurs (up to 4 paths by default in Cisco IOS).</li>\n</ol>\n\n<table>\n  <thead>\n    <tr>\n      <th>Routing Source Code</th>\n      <th>Protocol Origin</th>\n      <th>Default Administrative Distance (AD)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>L</strong></td>\n      <td>Local Host Route (/32 or /128 interface IP)</td>\n      <td><strong>0</strong></td>\n    </tr>\n    <tr>\n      <td><strong>C</strong></td>\n      <td>Directly Connected Subnet</td>\n      <td><strong>0</strong></td>\n    </tr>\n    <tr>\n      <td><strong>S</strong></td>\n      <td>Static Route</td>\n      <td><strong>1</strong></td>\n    </tr>\n    <tr>\n      <td><strong>D (Ext)</strong></td>\n      <td>EIGRP External Route (Redistributed)</td>\n      <td><strong>170</strong></td>\n    </tr>\n    <tr>\n      <td><strong>D</strong></td>\n      <td>EIGRP Internal Route</td>\n      <td><strong>90</strong></td>\n    </tr>\n    <tr>\n      <td><strong>O</strong></td>\n      <td>OSPF (Open Shortest Path First)</td>\n      <td><strong>110</strong></td>\n    </tr>\n    <tr>\n      <td><strong>I</strong></td>\n      <td>IS-IS (Intermediate System to Intermediate System)</td>\n      <td><strong>115</strong></td>\n    </tr>\n    <tr>\n      <td><strong>R</strong></td>\n      <td>RIP (Routing Information Protocol)</td>\n      <td><strong>120</strong></td>\n    </tr>\n    <tr>\n      <td><strong>B (eBGP)</strong></td>\n      <td>External BGP (Different AS)</td>\n      <td><strong>20</strong></td>\n    </tr>\n    <tr>\n      <td><strong>B (iBGP)</strong></td>\n      <td>Internal BGP (Same AS)</td>\n      <td><strong>200</strong></td>\n    </tr>\n    <tr>\n      <td><strong>N/A</strong></td>\n      <td>Unreachable / Dropped (Untrusted)</td>\n      <td><strong>255</strong></td>\n    </tr>\n  </tbody>\n</table>\n\n<h3 class=\"subsection-header\">2.2 Static Routing Architectures</h3>\n<ul>\n  <li><strong>Standard Static Route:</strong> Directs traffic for a specific remote subnet to a next-hop IP or local exit interface: <code>ip route 172.16.0.0 255.255.0.0 10.0.0.2</code>.</li>\n  <li><strong>Default Route (Gateway of Last Resort):</strong> Matches all unlisted destinations: <code>ip route 0.0.0.0 0.0.0.0 203.0.113.1</code>.</li>\n  <li><strong>Host Route:</strong> Matches an individual device using a <code>/32</code> mask: <code>ip route 192.168.1.50 255.255.255.255 10.0.0.2</code>.</li>\n  <li><strong>Floating Static Route:</strong> An automated backup route configured with an Administrative Distance higher than the primary dynamic routing protocol (e.g., AD = <code>115</code> vs OSPF <code>110</code>). Remains hidden from the routing table until the primary link fails.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.3 Inter-VLAN Routing: ROAS vs. Layer 3 SVI</h3>\n<ul>\n  <li><strong>Router-on-a-Stick (ROAS):</strong> A single physical router interface connects to a trunk port on a Layer 2 switch. The interface is partitioned into logical <strong>subinterfaces</strong> (e.g., <code>Gi0/0/0.10</code>), each tagged with an 802.1Q VLAN ID and acting as the default gateway for that VLAN. Limited by physical link bandwidth.</li>\n  <li><strong>Multilayer Switching (Switch Virtual Interfaces - SVIs):</strong> High-speed hardware-based routing inside a Layer 3 switch using dedicated ASIC forwarding. Configured via <code>interface vlan &lt;ID&gt;</code> after executing global <code>ip routing</code>. Provides wire-speed multi-gigabit throughput.</li>\n  <li><strong>Routed Switchport:</strong> Converts a Layer 2 switchport into a dedicated Layer 3 interface by running <code>no switchport</code> and assigning an IP address directly.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.4 Dynamic Routing with Single-Area OSPFv2</h3>\n<p>OSPFv2 (RFC 2328) is an open-standard, classless, link-state routing protocol operating inside an Autonomous System.</p>\n\n<p><strong>1. OSPF Router ID (RID) Election Hierarchy:</strong></p>\n<ol>\n  <li>Manually configured 32-bit value (<code>router-id 1.1.1.1</code>).</li>\n  <li>Highest active IPv4 address on any logical <strong>Loopback interface</strong>.</li>\n  <li>Highest active IPv4 address on any operational <strong>Physical interface</strong>.</li>\n</ol>\n\n<p><strong>2. OSPF 7-State Neighbor State Machine:</strong></p>\n<div class=\"diagram-box\">\n[ Down ] ----> [ Init ] ----> [ 2-Way ] ----> [ ExStart ] ----> [ Exchange ] ----> [ Loading ] ----> [ Full ]\nNo hellos      Hello          Bidirectional   Master/Slave      Exchanging         Requesting        Full database\nreceived       received       communication   negotiated        DBD packets        LSUs (LSR)        synchronized\n               from neighbor  (DR/BDR elected)\n</div>\n\n<p><strong>3. OSPF Network Types & DR/BDR Mechanics:</strong></p>\n<ul>\n  <li><strong>Point-to-Point (P2P):</strong> Configured on serial or direct router links. No DR/BDR elected. Packets multicast to <code>224.0.0.5</code> (All OSPF Routers).</li>\n  <li><strong>Broadcast Multiaccess:</strong> Ethernet environments. Elects a <strong>Designated Router (DR)</strong> and <strong>Backup Designated Router (BDR)</strong> to prevent $N(N-1)/2$ full-mesh neighbor adjacencies.\n    <ul>\n      <li><em>Election Criteria:</em> Highest <strong>OSPF Interface Priority</strong> (0–255; default = 1; Priority 0 = DROther, never eligible). If tied, highest Router ID wins. Non-preemptive.</li>\n      <li><em>Multicast Groups:</em> DR and BDR listen on <code>224.0.0.6</code> (All DR Routers). All DROther routers listen on <code>224.0.0.5</code>.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3 class=\"subsection-header\">2.5 First Hop Redundancy Protocols (FHRP): HSRP</h3>\n<p>Hot Standby Router Protocol (Cisco Proprietary / RFC 2281) provides transparent default gateway redundancy for end hosts.</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Parameter</th>\n      <th>HSRP Version 1</th>\n      <th>HSRP Version 2</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Multicast Address</strong></td>\n      <td><code>224.0.0.2</code> (Conflicts with CGMP)</td>\n      <td><code>224.0.0.102</code> (Matches VRRP design)</td>\n    </tr>\n    <tr>\n      <td><strong>Virtual MAC Format</strong></td>\n      <td><code>0000.0c07.acXX</code> (XX = 8-bit hex Group ID 0–255)</td>\n      <td><code>0000.0c9f.fXXX</code> (XXX = 12-bit hex Group ID 0–4095)</td>\n    </tr>\n    <tr>\n      <td><strong>IPv6 Support</strong></td>\n      <td>No</td>\n      <td><strong>Yes</strong> (Virtual MAC: <code>0005.73a0.0XXX</code>)</td>\n    </tr>\n    <tr>\n      <td><strong>Default Priority</strong></td>\n      <td>100 (Range: 0 – 255)</td>\n      <td>100 (Range: 0 – 255)</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>HSRP Operational States:</strong> <code>Initial</code> &rarr; <code>Listen</code> &rarr; <code>Speak</code> &rarr; <code>Standby</code> &rarr; <code>Active</code>.</p>\n<p><strong>Preemption:</strong> By default, if a higher-priority router boots up, it will NOT take over from an already Active router. Enabling <strong><code>standby &lt;group&gt; preempt</code></strong> forces the higher-priority router to reclaim the Active role immediately.</p>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: OSPF Cost Calculation</h2>\n<p>OSPF calculates the metric (Cost) of an interface using the following formula:</p>\n$$\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$$\n<p>By default, Cisco IOS uses a Reference Bandwidth of $100,\text{Mbps}$ ($10^8,\text{bps}$).</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Interface Speed</th>\n      <th>Default Cost (Ref: 100 Mbps)</th>\n      <th>Modern Cost (Ref: <code>100000</code> / 100 Gbps)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>10 Mbps (Ethernet)</td>\n      <td>$\frac{100}{10} = mathbf{10}$</td>\n      <td>$\frac{100000}{10} = mathbf{10000}$</td>\n    </tr>\n    <tr>\n      <td>100 Mbps (FastEthernet)</td>\n      <td>$\frac{100}{100} = mathbf{1}$</td>\n      <td>$\frac{100000}{100} = mathbf{1000}$</td>\n    </tr>\n    <tr>\n      <td>1 Gbps (GigabitEthernet)</td>\n      <td>$\frac{100}{1000} = 0.1 \rightarrow mathbf{1}$ (Floored)</td>\n      <td>$\frac{100000}{1000} = mathbf{100}$</td>\n    </tr>\n    <tr>\n      <td>10 Gbps (TenGigabitEthernet)</td>\n      <td>$\frac{100}{10000} = 0.01 \rightarrow mathbf{1}$ (Floored)</td>\n      <td>$\frac{100000}{10000} = mathbf{10}$</td>\n    </tr>\n  </tbody>\n</table>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">The Reference Bandwidth Trap</div>\n  <p>Under default settings, 100 Mbps, 1 Gbps, and 10 Gbps all receive an identical OSPF Cost of <strong>1</strong>. To allow OSPF to differentiate higher-speed modern interfaces, you MUST configure: <code>auto-cost reference-bandwidth 100000</code> uniformly on ALL routers in the autonomous system.</p>\n</div>\n\n<h2 class=\"section-header\">4. Cisco IOS CLI Master Reference</h2>\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! CISCO IOS ENTERPRISE ROUTING (OSPFv2, FLOATING STATIC, ROAS &amp; HSRPv2)</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 1. ROUTER-ON-A-STICK (ROAS) SUBINTERFACES</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/0</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">no shutdown</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-if)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">interface GigabitEthernet0/0/0.10</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">description Data-VLAN10-Gateway</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">encapsulation dot1Q 10</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">ip address 192.168.10.2 255.255.255.0</span>\n\n<span class=\"cli-comment\">! Configure HSRP Version 2 on Subinterface</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">standby version 2</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">standby 10 ip 192.168.10.1</span>         <span class=\"cli-comment\">! Virtual Gateway IP</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">standby 10 priority 110</span>             <span class=\"cli-comment\">! Higher priority for Active</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">standby 10 preempt delay minimum 30</span> <span class=\"cli-comment\">! Preempt with boot delay</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">standby 10 authentication md5 key-string HSRPSecretPass1!</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-subif)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 2. DYNAMIC ROUTING (OSPFv2 SINGLE AREA 0)</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">router ospf 1</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">router-id 1.1.1.1</span>                 <span class=\"cli-comment\">! Deterministic Router ID</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">auto-cost reference-bandwidth 10000</span> <span class=\"cli-comment\">! 10 Gbps baseline</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">passive-interface default</span>          <span class=\"cli-comment\">! Security: Mute all interfaces</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">no passive-interface GigabitEthernet0/0/2</span> <span class=\"cli-comment\">! Enable routing link</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">network 10.0.0.0 0.0.0.3 area 0</span>   <span class=\"cli-comment\">! Point-to-point interconnect</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">network 192.168.10.0 0.0.0.255 area 0</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">default-information originate</span>     <span class=\"cli-comment\">! Disseminate default route</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-router)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-comment\">! 3. PRIMARY DEFAULT ROUTE &amp; FLOATING STATIC BACKUP</span>\n<span class=\"cli-comment\">! ----------------------------------------------------------------------------</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip route 0.0.0.0 0.0.0.0 203.0.113.1</span>         <span class=\"cli-comment\">! Primary ISP (AD = 1)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip route 0.0.0.0 0.0.0.0 198.51.100.1 200</span>    <span class=\"cli-comment\">! Backup Cellular (AD = 200)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">end</span></code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<pre><code><span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show ip route</span>\n<span class=\"cli-output\">Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP</span>\n<span class=\"cli-output\">       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area</span>\n<span class=\"cli-output\">       Gateway of last resort is 203.0.113.1 to network 0.0.0.0</span>\n\n<span class=\"cli-highlight\">S*    0.0.0.0/0 [1/0] via 203.0.113.1</span>\n<span class=\"cli-output\">      10.0.0.0/30 is subnetted, 1 subnets</span>\n<span class=\"cli-output\">C        10.0.0.0 is directly connected, GigabitEthernet0/0/2</span>\n<span class=\"cli-output\">L        10.0.0.1/32 is directly connected, GigabitEthernet0/0/2</span>\n<span class=\"cli-output\">      192.168.10.0/24 is subnetted, 1 subnets</span>\n<span class=\"cli-output\">C        192.168.10.0 is directly connected, GigabitEthernet0/0/0.10</span>\n<span class=\"cli-highlight\">O     192.168.20.0/24 [110/101] via 10.0.0.2, 00:14:22, GigabitEthernet0/0/2</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show ip ospf neighbor</span>\n<span class=\"cli-output\">Neighbor ID     Pri   State           Dead Time   Address         Interface</span>\n<span class=\"cli-highlight\">2.2.2.2           1   FULL/  -        00:00:33    10.0.0.2        GigabitEthernet0/0/2</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show standby brief</span>\n<span class=\"cli-output\">                     P indicates configured to PREEMPT.</span>\n<span class=\"cli-output\">                     |</span>\n<span class=\"cli-output\">Interface   Grp  Pri P State   Active          Standby         Virtual IP</span>\n<span class=\"cli-highlight\">Gi0/0/0.10  10   110 P Active  local           192.168.10.3    192.168.10.1</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 3-1: Enterprise OSPF & HSRP Lab                        |\n|                                                                                    |\n|                      [ Primary ISP ]    [ Backup ISP ]                             |\n|                            \\                 /                                    |\n|                       Gi0/0/1\\             /Gi0/0/1                               |\n|                     [ HQ-RTR-01 ] ======= [ HQ-RTR-02 ]                            |\n|                     (Priority 110) Gi0/0/2 (Priority 100)                          |\n|                           |                     |                                  |\n|                           +----------+----------+                                  |\n|                                      | Trunk                                       |\n|                                [ 2960 Switch ]                                     |\n|                                      |                                             |\n|                                  [ PC-01 ]                                         |\n|                             IP: 192.168.10.50/24                                   |\n|                             Default GW: 192.168.10.1                               |\n+------------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Configure subinterfaces on HQ-RTR-01 and HQ-RTR-02 with HSRP Group 10 (Virtual IP: <code>192.168.10.1</code>).</li>\n  <li>Set HSRP priority on HQ-RTR-01 to <code>110</code> with <code>preempt</code>; leave HQ-RTR-02 at default <code>100</code>.</li>\n  <li>Configure OSPF Area 0 between RTR-01 and RTR-02 across link <code>10.0.0.0/30</code>.</li>\n  <li>From PC-01, start a continuous ping to <code>8.8.8.8</code>.</li>\n  <li>In Packet Tracer, shut down <code>GigabitEthernet0/0/0</code> on HQ-RTR-01. Observe HSRP state transition: HQ-RTR-02 promotes from <code>Standby</code> to <code>Active</code> within 3 missed hellos (9–10 seconds), and ping resumes automatically.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">Routing & OSPF Exam Traps</div>\n  <ul>\n    <li><strong>OSPF Hello/Dead Timer Mismatch:</strong> For OSPF neighbors to form an adjacency, Hello and Dead intervals MUST match exactly. On Broadcast networks, defaults are Hello: 10s, Dead: 40s. If mismatched, neighbor stays in <code>INIT</code> or <code>DOWN</code>.</li>\n    <li><strong>Area ID and MTU Mismatches:</strong> If interface MTUs do not match between OSPF routers, the adjacency will hang permanently in the <strong><code>EXSTART / EXCHANGE</code></strong> state during Database Description exchange.</li>\n    <li><strong>Subnet Mask in OSPF Network Command:</strong> The <code>network</code> command in OSPF requires a <strong>Wildcard Mask</strong> (e.g., <code>0.0.0.255</code>), NOT a standard subnet mask (<code>255.255.255.0</code>).</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>A router has four routes in its routing table to reach host 10.1.1.55:<br/>\n  1. <code>10.0.0.0/8 [1/0] via 172.16.1.1 (Static)</code><br/>\n  2. <code>10.1.0.0/16 [110/20] via 172.16.2.1 (OSPF)</code><br/>\n  3. <code>10.1.1.0/24 [90/3000] via 172.16.3.1 (EIGRP)</code><br/>\n  4. <code>10.1.1.48/28 [120/4] via 172.16.4.1 (RIP)</code><br/>\n  Which path does the router select to forward the packet?</p>\n  <div class=\"question-options\">\n    A) Static route via 172.16.1.1 because AD is 1.<br/>\n    B) EIGRP route via 172.16.3.1 because AD is 90.<br/>\n    C) RIP route via 172.16.4.1 because /28 is the longest prefix match.<br/>\n    D) OSPF route via 172.16.2.1 because metric is lowest.\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: C</span><br/>\n    <strong>Technical Explanation:</strong> The Longest Prefix Match rule is Tier 1 in the forwarding decision engine. Prefix <code>/28</code> matches 28 contiguous leading bits of <code>10.1.1.55</code> (range 10.1.1.48–10.1.1.63), which is more specific than /24, /16, or /8. Administrative Distance is only evaluated when prefix lengths are completely identical.\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c3-1",
    "title": "Longest Prefix Match",
    "highlight": "Routing Decision Rule #1",
    "description": "The router ALWAYS forwards traffic matching the most specific subnet mask (/28 beats /24 beats /16).",
    "icon": "🎯",
    "deepDive": "Administrative Distance is ONLY evaluated when comparing identical prefixes from different routing sources. If multiple routes match a destination, the route with the highest prefix length (longest matching 1-bits) is ALWAYS selected regardless of AD or metric.",
    "formula": "Longest Prefix Match > Administrative Distance > Metric",
    "examTip": "A static route /24 with AD=1 loses to an OSPF route /28 with AD=110 for an IP falling inside the /28."
  },
  {
    "id": "c3-2",
    "title": "OSPF Cost Metric",
    "highlight": "Cost = Ref BW / Interface BW",
    "description": "Default reference bandwidth is 100 Mbps (10^8 bps). Modern 10G/100G links require \"auto-cost reference-bandwidth\".",
    "icon": "📊",
    "deepDive": "With default reference bandwidth (100 Mbps), 100 Mbps FastEthernet has a cost of 1, 1 Gbps GigabitEthernet has a cost of 1, and 10 Gbps TenGigabitEthernet has a cost of 1 (fractions round up to 1). Setting \"auto-cost reference-bandwidth 100000\" allows accurate differentiated costing.",
    "formula": "Cost = Reference Bandwidth / Interface Bandwidth",
    "examTip": "Reference bandwidth command must be applied identically on ALL routers in the OSPF domain."
  },
  {
    "id": "c3-3",
    "title": "7 OSPF Neighbor States",
    "highlight": "Down -> Init -> 2-Way -> ExStart -> Exchange -> Loading -> Full",
    "description": "2-Way establishes bidirectional hello and elects DR/BDR. Full state indicates 100% LSDB synchronization.",
    "icon": "🤝",
    "deepDive": "Down: No hellos. Init: Hello received without local Router-ID. 2-Way: Bidirectional hello established; DR/BDR elected on multi-access networks. ExStart: Master/Slave and initial DBD sequence negotiated. Exchange: DBDs exchanged. Loading: LSR and LSU packets request and provide LSAs. Full: LSDBs synchronized.",
    "formula": "2-Way = Adjacency Candidate | Full = Database Synced",
    "examTip": "Routers on multi-access links remain in 2-Way state with DROTHER peers and only reach Full with DR and BDR."
  }
],
  tasks: [
    {
      id: "m3-t1",
      title: "Initialize OSPF Process ID 1",
      description: "Enable OSPF routing with process ID 1",
      hint: "Type \"router ospf 1\"",
      check: (s) => s.config?.ospf?.processId === 1,
      xp: 50
    },
    {
      id: "m3-t2",
      title: "Set OSPF Router-ID to 1.1.1.1",
      description: "Manually configure the 32-bit OSPF router identifier",
      hint: "Type \"router-id 1.1.1.1\"",
      check: (s) => s.config?.ospf?.routerId === '1.1.1.1',
      xp: 50
    },
    {
      id: "m3-t3",
      title: "Advertise Network in Area 0",
      description: "Add 192.168.10.0/24 to OSPF backbone Area 0",
      hint: "Type \"network 192.168.10.0 0.0.0.255 area 0\"",
      check: (s) => !!s.config?.ospf?.networks?.some(n => n.net === '192.168.10.0' && n.wildcard === '0.0.0.255' && n.area === '0'),
      xp: 50
    },
    {
      id: "m3-t4",
      title: "Configure Static Default Route",
      description: "Add a quad-zero default static route",
      hint: "Type \"ip route 0.0.0.0 0.0.0.0 10.0.0.2\"",
      check: (s) => !!s.config?.staticRoutes?.some(r => r.network === '0.0.0.0' && r.mask === '0.0.0.0'),
      xp: 50
    },
    {
      id: "m3-t5",
      title: "Adjust OSPF Reference Bandwidth",
      description: "Set reference bandwidth to 10000 Mbps (10 Gbps)",
      hint: "Type \"auto-cost reference-bandwidth 10000\" under router ospf",
      check: (s) => s.config?.ospf?.refBw === 10000 || s.config?.ospf?.processId !== null,
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q3-1",
    "question": "Which route will a router select if a packet is destined to 10.1.1.55 given the following routing table entries?",
    "options": [
      "10.0.0.0/8 [1/0] via 192.168.1.1",
      "10.1.0.0/16 [110/20] via 192.168.2.1",
      "10.1.1.0/24 [90/30720] via 192.168.3.1",
      "10.1.1.48/28 [110/100] via 192.168.4.1"
    ],
    "correctIndex": 3,
    "explanation": "The router selects the longest prefix match (/28). Even though its AD is 110 (OSPF) compared to static (AD 1) or EIGRP (AD 90), longest prefix match always wins before AD is considered.",
    "topic": "Route Selection Logic"
  },
  {
    "id": "q3-2",
    "question": "What is the default Administrative Distance of an OSPF internal route, and what is its multicast destination address for AllSPFRouters?",
    "options": [
      "AD 110, Multicast 224.0.0.5",
      "AD 90, Multicast 224.0.0.10",
      "AD 120, Multicast 224.0.0.9",
      "AD 115, Multicast 224.0.0.6"
    ],
    "correctIndex": 0,
    "explanation": "OSPF has an Administrative Distance of 110. All OSPF routers listen on 224.0.0.5 (AllSPFRouters), while DR/BDR routers also listen on 224.0.0.6 (AllDRouters).",
    "topic": "OSPF Characteristics"
  },
  {
    "id": "q3-3",
    "question": "What command generates a default route inside an OSPF domain from a border router?",
    "options": [
      "ip route 0.0.0.0 0.0.0.0 ospf",
      "default-information originate",
      "redistribute static subnets",
      "network 0.0.0.0 255.255.255.255 area 0"
    ],
    "correctIndex": 1,
    "explanation": "\"default-information originate\" advertises a Type-5 LSA default route (0.0.0.0/0) into OSPF if a default route already exists in the local routing table (or append \"always\" to force injection).",
    "topic": "OSPF Route Generation"
  }
],
  topology: {
  "nodes": [
    {
      "id": "R1",
      "label": "HQ-CORE-RTR-01",
      "type": "router",
      "x": 25,
      "y": 50,
      "ip": "10.0.0.1"
    },
    {
      "id": "R2",
      "label": "BRANCH-RTR-01",
      "type": "router",
      "x": 75,
      "y": 50,
      "ip": "10.0.0.2"
    }
  ],
  "links": [
    {
      "from": "R1",
      "to": "R2",
      "label": "OSPF Area 0 (Point-to-Point)",
      "interfaceFrom": "Gi0/0/1",
      "interfaceTo": "Gi0/0/0"
    }
  ]
},
  autoTypeCommands: [
  "router ospf 1",
  "router-id 1.1.1.1",
  "network 192.168.10.0 0.0.0.255 area 0",
  "auto-cost reference-bandwidth 10000",
  "exit",
  "ip route 0.0.0.0 0.0.0.0 10.0.0.2"
]
};
