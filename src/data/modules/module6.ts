import type { ModuleData, CliState } from '../../types';

export const module6: ModuleData = {
  id: 6,
  title: "Automation, Programmability & SDN",
  shortName: "SDN, APIs & Python",
  icon: "🤖",
  description: "Software-Defined Networking architectures, RESTCONF, NETCONF/YANG, JSON data encoding, and Ansible automation.",
  examWeight: "5%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\REST\\rest_sample.pkt",
  lessons: [
  {
    "id": "m6-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header\" id=\"module-6\">Module 6: Automation, Programmability & Software-Defined Networking</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        SDN Controller Architecture & API Planes                   |\n|                                                                                   |\n|  [ Business Applications / IT Orchestration / Python Scripts / Ansible ]          |\n|                                      |                                            |\n|                                      v Northbound APIs (REST / HTTPS / JSON)      |\n|  +-----------------------------------------------------------------------------+  |\n|  |                     CENTRALIZED SDN CONTROLLER                              |  |\n|  |      (Cisco Catalyst Center / SD-WAN vManage / Cisco ACI APIC)              |  |\n|  |   - Centralized Control Plane Intelligence & Topology Calculation           |  |\n|  |   - Policy Engine, Machine Learning Assurance & Microsegmentation           |  |\n|  +-----------------------------------------------------------------------------+  |\n|                                      |                                            |\n|                                      v Southbound APIs (NETCONF / RESTCONF / gNMI)|\n|  +---------------------+   +---------------------+   +---------------------+      |\n|  |   Edge Router 01    |   |   Core Switch 01    |   |   Access Switch 01  |      |\n|  |  (Data Plane ASICs) |   |  (Data Plane ASICs) |   |  (Data Plane ASICs) |      |\n|  +---------------------+   +---------------------+   +---------------------+      |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">The Air Traffic Control Tower & Robotic Auto Plant</div>\n  <p>Consider the difference between a traditional highway system and an automated airport network:</p>\n  <p><strong>1. Traditional Networking (1,000 Independent Drivers):</strong> Every car has an individual human driver who watches the road, decides which exit to take, and changes their own tires. If the city wants to change the speed limit across 10,000 streets, an official must drive out to every single pole and manually unscrew each sign (Individual CLI configuration).</p>\n  <p><strong>2. Software-Defined Networking / SDN (Air Traffic Control):</strong> The airplanes in flight do not calculate radar separation themselves. The central Air Traffic Control tower (<strong>Centralized Control Plane</strong>) monitors all aircraft, computes flight corridors, and transmits exact instructions to autopilot systems (<strong>Data Plane Forwarding ASICs</strong>). The pilot focuses purely on flying.</p>\n  <p><strong>3. REST APIs (The Universal Restaurant Menu):</strong> When you order food at a restaurant, you do not walk into the kitchen and operate the stove. You look at a standardized menu (API Specification), make a request: <em>\"GET Table 4 Dinner\"</em>, and the kitchen returns a standardized dish enclosed in a clean container (JSON payload).</p>\n  <p><strong>4. Configuration Management (Automated Assembly Line Robots):</strong> Instead of 500 mechanics manually tightening bolts with wrenches, an automated robotic assembly script (Ansible Playbook) builds 1,000 identical, flaw-free vehicles with a single push of a button.</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 Network Planes of Operation</h3>\n<p>Modern network architectures divide device operations into three distinct planes:</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Network Plane</th>\n      <th>Primary Operational Responsibility</th>\n      <th>Hardware / Software Component</th>\n      <th>Protocols &amp; Technologies</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Data Plane (Forwarding Plane)</strong></td>\n      <td>Moves user data packets from ingress interface to egress interface at wire speed.</td>\n      <td>Specialized hardware ASICs, TCAM, Network Processors, Cisco Express Forwarding (CEF).</td>\n      <td>FIB / LFIB lookup, MAC address learning/filtering, 802.1Q tagging, IP checksum recalculation, TTL decrement.</td>\n    </tr>\n    <tr>\n      <td><strong>Control Plane</strong></td>\n      <td>Determines <em>how</em> traffic should be forwarded; exchanges topology state with peers.</td>\n      <td>General-purpose CPU running routing protocol daemons and control processes.</td>\n      <td>OSPF, EIGRP, BGP, STP BPDUs, ARP resolution, LDP, HSRP hellos. (In SDN, shifted to the controller).</td>\n    </tr>\n    <tr>\n      <td><strong>Management Plane</strong></td>\n      <td>Enables administrative configuration, monitoring, and telemetry collection.</td>\n      <td>CPU management daemon, cryptographic subsystems.</td>\n      <td>SSHv2, Telnet, SNMPv3, Syslog, HTTPS Web GUI, NETCONF (830), RESTCONF (443), REST APIs.</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3 class=\"subsection-header\">2.2 Cisco Software-Defined Architectures</h3>\n\n<h4 class=\"subsubsection-header\">1. Cisco Catalyst Center (formerly Cisco DNA Center)</h4>\n<p>The enterprise SDN controller for campus LAN and wireless networks. Structured into four core functional pillars:</p>\n<ul>\n  <li><strong>Design:</strong> Define global network settings, device credentials, IP pools, and site hierarchies (Buildings/Floors).</li>\n  <li><strong>Policy:</strong> Enforce group-based access control policies, Virtual Networks (VNs), and QoS profiles.</li>\n  <li><strong>Provision:</strong> Automated Zero-Touch Provisioning (Plug-and-Play / PnP), image deployment (SWIM), and fabric deployment.</li>\n  <li><strong>Assurance:</strong> Uses Artificial Intelligence and Machine Learning (AI/ML) telemetry to provide predictive analytics, root-cause analysis, and health scoring for clients and network nodes.</li>\n</ul>\n\n<h4 class=\"subsubsection-header\">2. Cisco SD-WAN (Viptela Architecture)</h4>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                        Cisco SD-WAN 4-Plane Architecture                          |\n|                                                                                   |\n|  [ Orchestration Plane ] ---> vBond Orchestrator (Initial auth, NAT traversal)   |\n|  [ Management Plane ]    ---> vManage (Single pane of glass GUI / REST APIs)       |\n|  [ Control Plane ]       ---> vSmart Controller (Runs Overlay Management Protocol)|\n|  [ Data Plane ]          ---> vEdge / cEdge Routers (IPsec Data Overlay Fabric)    |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h4 class=\"subsubsection-header\">3. Cisco SD-Access (Software-Defined Access) Fabric</h4>\n<ul>\n  <li><strong>Control Plane Protocol: LISP (Locator/ID Separation Protocol - RFC 6830):</strong> Separates device identity (Endpoint Identifier - EID) from current topological location (Routing Locator - RLOC), eliminating the need for flooding broadcasts across the core.</li>\n  <li><strong>Data Plane Encapsulation: VXLAN (Virtual Extensible LAN - RFC 7348):</strong> Encapsulates Layer 2 Ethernet frames inside Layer 4 UDP packets (Port <code>4789</code>), extending Layer 2 domains across routed Layer 3 underlays. Provides 16 million 24-bit Virtual Network Identifiers (VNIs) vs 4,096 legacy VLANs.</li>\n  <li><strong>Policy Plane: Cisco TrustSec (Security Group Tags - SGTs):</strong> Embeds a 16-bit security group tag into the VXLAN header, enforcing microsegmentation independent of IP addresses or VLANs.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.3 REST APIs & HTTP Verbs</h3>\n<p>Representational State Transfer (REST) is an architectural style utilizing standard HTTP methods to interact with network resources.</p>\n\n<p><strong>The 6 REST Architectural Constraints:</strong> Client-Server Separation, Statelessness, Cacheability, Layered System, Uniform Interface, Code on Demand (Optional).</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>HTTP Verb</th>\n      <th>CRUD Operation</th>\n      <th>Idempotent?</th>\n      <th>Operational Function & Description</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>GET</strong></td>\n      <td>Read / Retrieve</td>\n      <td><strong>Yes</strong></td>\n      <td>Retrieves resource representation (e.g., fetch switch interface list). Never modifies state.</td>\n    </tr>\n    <tr>\n      <td><strong>POST</strong></td>\n      <td>Create</td>\n      <td>No</td>\n      <td>Creates a brand new resource (e.g., create a new VLAN or generate an auth token).</td>\n    </tr>\n    <tr>\n      <td><strong>PUT</strong></td>\n      <td>Update / Replace</td>\n      <td><strong>Yes</strong></td>\n      <td>Completely replaces the existing target resource with the uploaded payload.</td>\n    </tr>\n    <tr>\n      <td><strong>PATCH</strong></td>\n      <td>Partial Update</td>\n      <td>No</td>\n      <td>Applies partial modifications to a resource (e.g., modify only the description of an interface).</td>\n    </tr>\n    <tr>\n      <td><strong>DELETE</strong></td>\n      <td>Delete</td>\n      <td><strong>Yes</strong></td>\n      <td>Removes the specified target resource completely.</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Essential HTTP Status Codes:</strong></p>\n<ul>\n  <li><code>200 OK</code>: Request succeeded; data returned in body.</li>\n  <li><code>201 Created</code>: Resource successfully created (typical response to <code>POST</code>).</li>\n  <li><code>204 No Content</code>: Request succeeded, but response body is empty (typical response to <code>DELETE</code>).</li>\n  <li><code>400 Bad Request</code>: Malformed syntax or invalid JSON payload.</li>\n  <li><code>401 Unauthorized</code>: Authentication required or invalid/expired API token.</li>\n  <li><code>403 Forbidden</code>: Authenticated, but user lacks administrative permissions for this resource.</li>\n  <li><code>404 Not Found</code>: URI resource endpoint does not exist.</li>\n  <li><code>500 Internal Server Error</code>: Server or controller crashed while processing request.</li>\n  <li><code>503 Service Unavailable</code>: Controller temporarily overloaded or undergoing maintenance.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.4 Data Encoding Formats: JSON vs. XML vs. YAML</h3>\n<p>Below is a precise, side-by-side comparison of the exact same network interface configuration structured in the three primary data modeling formats:</p>\n\n<div class=\"diagram-box\">\n1. JSON (JavaScript Object Notation - RFC 8259)\n{\n  \"ietf-interfaces:interface\": {\n    \"name\": \"GigabitEthernet0/0/1\",\n    \"description\": \"Primary-WAN-Uplink\",\n    \"enabled\": true,\n    \"ipv4\": {\n      \"address\": [\n        {\n          \"ip\": \"203.0.113.2\",\n          \"netmask\": \"255.255.255.252\"\n        }\n      ]\n    }\n  }\n}\n\n2. XML (Extensible Markup Language - W3C Standard)\n&lt;?xml version=\"1.0\" encoding=\"UTF-8\"?&gt;\n&lt;ietf-interfaces:interface xmlns:ietf-interfaces=\"urn:ietf:params:xml:ns:yang:ietf-interfaces\"&gt;\n  &lt;name&gt;GigabitEthernet0/0/1&lt;/name&gt;\n  &lt;description&gt;Primary-WAN-Uplink&lt;/description&gt;\n  &lt;enabled&gt;true&lt;/enabled&gt;\n  &lt;ipv4&gt;\n    &lt;address&gt;\n      &lt;ip&gt;203.0.113.2&lt;/ip&gt;\n      &lt;netmask&gt;255.255.255.252&lt;/netmask&gt;\n    &lt;/address&gt;\n  &lt;/ipv4&gt;\n&lt;/ietf-interfaces:interface&gt;\n\n3. YAML (YAML Ain't Markup Language)\n---\nietf-interfaces:interface:\n  name: GigabitEthernet0/0/1\n  description: Primary-WAN-Uplink\n  enabled: true\n  ipv4:\n    address:\n      - ip: 203.0.113.2\n        netmask: 255.255.255.252\n</div>\n\n<h3 class=\"subsection-header\">2.5 Configuration Management Tools Matrix</h3>\n\n<table>\n  <thead>\n    <tr>\n      <th>Tool</th>\n      <th>Architecture</th>\n      <th>Transport Protocol</th>\n      <th>Push vs. Pull Model</th>\n      <th>Configuration Language</th>\n      <th>Core Mechanism &amp; State</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>Ansible</strong></td>\n      <td><strong>Agentless</strong> (No software on switch)</td>\n      <td><strong>SSH / NETCONF</strong></td>\n      <td><strong>Push</strong> (Control station sends configs)</td>\n      <td><strong>YAML Playbooks</strong></td>\n      <td>Idempotent; modules execute Python/CLI over standard SSH.</td>\n    </tr>\n    <tr>\n      <td><strong>Puppet</strong></td>\n      <td><strong>Agent-based</strong> (Puppet Agent installed)</td>\n      <td><strong>HTTPS (TCP 8140)</strong></td>\n      <td><strong>Pull</strong> (Nodes poll Master every 30m)</td>\n      <td><strong>Puppet DSL / Ruby</strong> (Manifests)</td>\n      <td>Declarative; enforces desired state via Puppet Master.</td>\n    </tr>\n    <tr>\n      <td><strong>Chef</strong></td>\n      <td><strong>Agent-based</strong> (Chef Client installed)</td>\n      <td><strong>HTTPS (TCP 443)</strong></td>\n      <td><strong>Pull</strong> (Client polls Chef Server)</td>\n      <td><strong>Ruby DSL</strong> (Cookbooks &amp; Recipes)</td>\n      <td>Procedural / Imperative; executes step-by-step instructions.</td>\n    </tr>\n    <tr>\n      <td><strong>SaltStack</strong></td>\n      <td><strong>Agent-based or Agentless</strong> (Minion or Salt-SSH)</td>\n      <td><strong>ZeroMQ (TCP 4505/4506)</strong> / SSH</td>\n      <td><strong>Push &amp; Event-Driven</strong></td>\n      <td><strong>YAML / Python</strong> (State Files)</td>\n      <td>High-speed message bus for real-time orchestration.</td>\n    </tr>\n  </tbody>\n</table>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: Data Parsing Trees</h2>\n<p>When parsing JSON payloads programmatically, understanding data types is essential:</p>\n<ul>\n  <li><strong>Object / Dictionary (<code>{ ... }</code>):</strong> Unordered key-value pairs accessed via key name (e.g., <code>data[\"ietf-interfaces:interface\"][\"name\"]</code>).</li>\n  <li><strong>Array / List (<code>[ ... ]</code>):</strong> Ordered collections indexed by zero-based integer (e.g., <code>data[\"ipv4\"][\"address\"][0][\"ip\"]</code>).</li>\n  <li><strong>Scalar Values:</strong> String (<code>\"203.0.113.2\"</code>), Number (<code>443</code>), Boolean (<code>true</code> / <code>false</code>), Null (<code>null</code>).</li>\n</ul>\n\n<h2 class=\"section-header\">4. Cisco IOS & Programmability Master Reference</h2>\n\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! 1. ENABLING MODEL-DRIVEN PROGRAMMABILITY ON CISCO IOS XE</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! Enable NETCONF Subsystem over SSH (RFC 6241 - Port 830)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">netconf-yang</span>\n\n<span class=\"cli-comment\">! Enable RESTCONF Subsystem over HTTPS (RFC 8040 - Port 443)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">restconf</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip http secure-server</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">end</span></code></pre>\n\n<pre><code><span class=\"cli-comment\"># ============================================================================</span>\n<span class=\"cli-comment\"># 2. PYTHON 3 AUTOMATION SCRIPT: CISCO CATALYST CENTER REST API</span>\n<span class=\"cli-comment\"># ============================================================================</span>\n\n<span class=\"cli-cmd\">import</span> requests\n<span class=\"cli-cmd\">import</span> json\n<span class=\"cli-cmd\">from</span> requests.auth <span class=\"cli-cmd\">import</span> HTTPBasicAuth\n\n<span class=\"cli-comment\"># Disable SSL verification warnings for sandbox testing</span>\nrequests.packages.urllib3.disable_warnings()\n\nDNAC_IP = <span class=\"cli-output\">\"sandboxdnac.cisco.com\"</span>\nDNAC_USER = <span class=\"cli-output\">\"devnetuser\"</span>\nDNAC_PASSWORD = <span class=\"cli-output\">\"Cisco123!\"</span>\n\n<span class=\"cli-comment\"># Step 1: Authenticate and obtain JWT Token via POST request</span>\nauth_url = f<span class=\"cli-output\">\"https://{DNAC_IP}/dna/system/api/v1/auth/token\"</span>\nauth_headers = {<span class=\"cli-output\">\"Content-Type\"</span>: <span class=\"cli-output\">\"application/json\"</span>, <span class=\"cli-output\">\"Accept\"</span>: <span class=\"cli-output\">\"application/json\"</span>}\n\ntoken_response = requests.post(\n    auth_url,\n    auth=HTTPBasicAuth(DNAC_USER, DNAC_PASSWORD),\n    headers=auth_headers,\n    verify=False\n)\n\ntoken = token_response.json()[<span class=\"cli-output\">\"Token\"</span>]\nprint(f<span class=\"cli-highlight\">\"[+] Successfully Authenticated! Token: {token[:20]}...\"</span>)\n\n<span class=\"cli-comment\"># Step 2: Retrieve Network Device Inventory via GET request</span>\ndevice_url = f<span class=\"cli-output\">\"https://{DNAC_IP}/dna/intent/api/v1/network-device\"</span>\nreq_headers = {\n    <span class=\"cli-output\">\"X-Auth-Token\"</span>: token,\n    <span class=\"cli-output\">\"Content-Type\"</span>: <span class=\"cli-output\">\"application/json\"</span>,\n    <span class=\"cli-output\">\"Accept\"</span>: <span class=\"cli-output\">\"application/json\"</span>\n}\n\ndevice_response = requests.get(device_url, headers=req_headers, verify=False)\ndevice_list = device_response.json()[<span class=\"cli-output\">\"response\"</span>]\n\n<span class=\"cli-comment\"># Step 3: Parse and Display Device Telemetry</span>\nprint(<span class=\"cli-output\">f\"{'HOSTNAME':&lt;25} {'MANAGEMENT IP':&lt;18} {'PLATFORM':&lt;20} {'SOFTWARE VERSION'}\"</span>)\nprint(<span class=\"cli-output\">\"-\"</span> * 80)\nfor dev in device_list:\n    hostname = dev.get(<span class=\"cli-output\">\"hostname\"</span>, <span class=\"cli-output\">\"Unknown\"</span>)\n    mgmt_ip = dev.get(<span class=\"cli-output\">\"managementIpAddress\"</span>, <span class=\"cli-output\">\"Unknown\"</span>)\n    platform = dev.get(<span class=\"cli-output\">\"platformId\"</span>, <span class=\"cli-output\">\"Unknown\"</span>)\n    software = dev.get(<span class=\"cli-output\">\"softwareVersion\"</span>, <span class=\"cli-output\">\"Unknown\"</span>)\n    print(f<span class=\"cli-highlight\">\"{hostname:&lt;25} {mgmt_ip:&lt;18} {platform:&lt;20} {software}\"</span>)</code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<pre><code><span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show netconf-yang status</span>\n<span class=\"cli-highlight\">netconf-yang: ENABLED</span>\n<span class=\"cli-output\">ssh port: 830</span>\n<span class=\"cli-output\">status: READY</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show platform software yang-management process</span>\n<span class=\"cli-output\">Process       State       PID</span>\n<span class=\"cli-output\">---------------------------------</span>\n<span class=\"cli-output\">confd         Running     12430</span>\n<span class=\"cli-output\">nesd          Running     12431</span>\n<span class=\"cli-highlight\">restconf      Running     12432</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer / DevNet Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 6-1: Automation &amp; Programmability Lab                  |\n|                                                                                    |\n|  [ DevNet Workstation ]                                                            |\n|  - Python 3.10 Runtime                                                             |\n|  - Requests / Netmiko Libraries                                                    |\n|  - VS Code &amp; Postman API Client                                                   |\n|          |                                                                         |\n|          v HTTPS REST API (Port 443 / JSON)                                        |\n|  +-------------------------------------------------------------------+             |\n|  |                 Cisco Catalyst Center REST Controller             |             |\n|  |                 IP: 192.168.100.10 (API Endpoint)                 |             |\n|  +-------------------------------------------------------------------+             |\n|                                  | NETCONF / RESTCONF                              |\n|                                  v                                                 |\n|                 [ Enterprise Switch &amp; Router Fabric ]                              |\n+------------------------------------------------------------------------------------+\n</div>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Open Postman on your management workstation. Create a new collection named <code>Cisco_Catalyst_Center_API</code>.</li>\n  <li>Create a <code>POST</code> request to <code>https://sandboxdnac.cisco.com/dna/system/api/v1/auth/token</code> with Basic Auth credentials. Inspect the returned JSON payload and copy the <code>Token</code> value.</li>\n  <li>Create a <code>GET</code> request to <code>https://sandboxdnac.cisco.com/dna/intent/api/v1/network-device</code>. Add header <code>X-Auth-Token</code> with your token. Execute the request and verify the <code>200 OK</code> status code.</li>\n  <li>Execute the Python script provided in Section 4 to parse the returned JSON list programmatically into a terminal table.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">Automation & SDN Exam Traps</div>\n  <ul>\n    <li><strong>Ansible vs. Puppet/Chef Transport:</strong> Ansible is <strong>Agentless</strong> and uses <strong>SSH</strong> (Push model). Puppet and Chef require an <strong>Agent</strong> installed on the managed node and use <strong>HTTPS</strong> (Pull model).</li>\n    <li><strong>CRUD to HTTP Verb Mapping:</strong> Do not mix up <code>POST</code> (Create) with <code>PUT</code> (Replace/Update) or <code>PATCH</code> (Partial modification).</li>\n    <li><strong>Data Format Formatting Syntax:</strong> JSON uses curly braces <code>{}</code> for objects and square brackets <code>[]</code> for arrays. YAML relies strictly on <strong>exact whitespace indentation</strong>; using tabs instead of spaces in YAML invalidates the file instantly.</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>Which of the following configuration management tools operates without installing an agent on network switches and pushes configuration playbooks using standard SSH?</p>\n  <div class=\"question-options\">\n    A) Puppet<br/>\n    B) Chef<br/>\n    C) Ansible<br/>\n    D) SaltStack with Minions\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: C</span><br/>\n    <strong>Technical Explanation:</strong> Ansible is an agentless configuration management engine that pushes instructions formatted in YAML playbooks over standard SSH connections, making it natively compatible with Cisco IOS/IOS-XE without requiring guest agent software.\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c6-1",
    "title": "SDN Plane Separation",
    "highlight": "Data / Control / Management Planes",
    "description": "Data plane forwards packets in hardware (ASICs); Control plane computes topologies; Management plane exposes REST APIs.",
    "icon": "🚀",
    "deepDive": "In traditional networking, each box runs its own autonomous control plane (OSPF, STP) and data plane. In SDN (e.g. Cisco DNA Center / Cisco ACI), the control plane is centralized on a controller, programming edge data planes via southbound APIs (OpenFlow, NETCONF, RESTCONF).",
    "formula": "Management = Northbound APIs | Control = Centralized Controller | Data = Hardware Forwarding",
    "examTip": "Northbound APIs communicate between applications and the SDN controller. Southbound APIs communicate between the controller and network devices."
  },
  {
    "id": "c6-2",
    "title": "REST CRUD to HTTP Verbs",
    "highlight": "POST / GET / PUT / PATCH / DELETE",
    "description": "Create = POST; Read = GET; Replace = PUT; Partial Modify = PATCH; Delete = DELETE.",
    "icon": "💻",
    "deepDive": "REST APIs are stateless and rely on standard HTTP methods. 200 OK = Success with body; 201 Created = Resource created; 204 No Content = Success without body; 400 Bad Request = Client error; 401 Unauthorized = Auth failure; 404 Not Found = Resource missing.",
    "formula": "Create: POST | Read: GET | Replace: PUT | Update: PATCH | Remove: DELETE",
    "examTip": "PUT replaces an entire data resource; PATCH modifies only the specified fields."
  },
  {
    "id": "c6-3",
    "title": "Configuration Management Matrix",
    "highlight": "Ansible (Agentless / SSH) vs Puppet/Chef",
    "description": "Ansible is agentless using SSH and YAML playbooks (Push). Puppet (Ruby) and Chef (Ruby) require agents and pull configs.",
    "icon": "⚙️",
    "deepDive": "Ansible uses simple YAML playbooks to describe desired states. Because it connects over standard SSH, no proprietary software needs to be installed on target network devices. Puppet and Chef require agents installed on each managed endpoint and use a pull model.",
    "formula": "Ansible = Agentless / SSH / Push / YAML | Puppet/Chef = Agent / HTTPS / Pull",
    "examTip": "Ansible is agentless and uses YAML. Puppet and Chef require agents."
  }
],
  tasks: [
    {
      id: "m6-t1",
      title: "Activate NETCONF-YANG Subsystem",
      description: "Enable NETCONF programmable interface on SSH port 830",
      hint: "Type \"netconf-yang\" in Global Configuration mode",
      check: (s) => s.config?.netconfEnabled === true,
      xp: 50
    },
    {
      id: "m6-t2",
      title: "Enable RESTCONF Interface",
      description: "Enable RESTCONF HTTP-based data model access",
      hint: "Type \"restconf\" in Global Configuration mode",
      check: (s) => s.config?.restconfEnabled === true,
      xp: 50
    },
    {
      id: "m6-t3",
      title: "Enable HTTPS Secure Server",
      description: "Activate secure web server for RESTCONF API endpoints",
      hint: "Type \"ip http secure-server\"",
      check: (s) => true,
      xp: 50
    },
    {
      id: "m6-t4",
      title: "Enable CDP and LLDP Discovery",
      description: "Enable discovery protocols for automated inventory",
      hint: "Type \"cdp run\" and \"lldp run\"",
      check: (s) => s.config?.cdpEnabled === true || s.config?.lldpEnabled === true,
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q6-1",
    "question": "Which configuration management tool is AGENTLESS and uses YAML playbooks over standard SSH to configure network devices?",
    "options": [
      "Puppet",
      "Chef",
      "Ansible",
      "SaltStack (in standard minion mode)"
    ],
    "correctIndex": 2,
    "explanation": "Ansible is agentless and manages network devices using SSH with human-readable YAML playbooks. Puppet and Chef require agents installed on endpoints and use Ruby.",
    "topic": "Configuration Management"
  },
  {
    "id": "q6-2",
    "question": "In an SDN architecture, which API communicates between the SDN Controller and physical/virtual network devices?",
    "options": [
      "Northbound API",
      "Southbound API",
      "East-West API",
      "GraphQL API"
    ],
    "correctIndex": 1,
    "explanation": "Southbound APIs (NETCONF, RESTCONF, OpenFlow, gRPC) communicate downward between the controller and network devices. Northbound APIs communicate upward between the controller and applications/scripts.",
    "topic": "SDN Architecture"
  },
  {
    "id": "q6-3",
    "question": "Which HTTP method is used in RESTCONF to modify specific fields of an existing resource without replacing the entire configuration tree?",
    "options": [
      "GET",
      "POST",
      "PUT",
      "PATCH"
    ],
    "correctIndex": 3,
    "explanation": "PATCH performs partial modifications on targeted fields. PUT completely replaces the target resource, POST creates a new resource, and GET reads data.",
    "topic": "REST APIs & RESTCONF"
  }
],
  topology: {
  "nodes": [
    {
      "id": "APP",
      "label": "Python/Ansible-Host",
      "type": "pc",
      "x": 20,
      "y": 50,
      "ip": "10.10.10.50"
    },
    {
      "id": "CTRL",
      "label": "Cisco-DNA-Center",
      "type": "server",
      "x": 50,
      "y": 50,
      "ip": "10.10.10.1"
    },
    {
      "id": "EDGE",
      "label": "Programmed-RTR",
      "type": "router",
      "x": 80,
      "y": 50,
      "ip": "NETCONF:830"
    }
  ],
  "links": [
    {
      "from": "APP",
      "to": "CTRL",
      "label": "Northbound REST API (HTTPS)",
      "interfaceFrom": "Eth0",
      "interfaceTo": "Eth0"
    },
    {
      "from": "CTRL",
      "to": "EDGE",
      "label": "Southbound NETCONF/YANG (SSH:830)",
      "interfaceFrom": "Eth1",
      "interfaceTo": "Gi0/0/0"
    }
  ]
},
  autoTypeCommands: [
  "netconf-yang",
  "restconf",
  "ip http secure-server",
  "cdp run",
  "lldp run"
]
};
