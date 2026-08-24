import type { ModuleData, CliState } from '../../types';

export const module0: ModuleData = {
  id: 0,
  title: "Lab Environment & CLI Foundations",
  shortName: "CLI & Foundations",
  icon: "⌨️",
  description: "Cisco IOS modes, configuration register, memory architecture, and security baselines.",
  examWeight: "5%",
  ptLabFile: "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\saves\\01 Networking\\Terminal Server\\cable_test.pkt",
  lessons: [
  {
    "id": "m0-full",
    "title": "Master Curriculum & Lab Guide",
    "content": "\n<h1 class=\"module-header first-module\" id=\"module-0\">Module 0: Lab Environment & CLI Foundations</h1>\n\n<div class=\"diagram-box\">\n+-----------------------------------------------------------------------------------+\n|                            Cisco IOS Command Hierarchy                            |\n|                                                                                   |\n|  [ User EXEC Mode ]            Router>                                            |\n|         |                      - Basic monitoring, ping, traceroute               |\n|         v (Type 'enable')                                                         |\n|  [ Privileged EXEC Mode ]      Router#                                            |\n|         |                      - Full operational inspection, debug, reload, write|\n|         v (Type 'configure terminal')                                             |\n|  [ Global Config Mode ]        Router(config)#                                    |\n|         |                      - System-wide parameters, hostnames, routing       |\n|         +-----------------------+-----------------------+                         |\n|         |                       |                       |                         |\n|         v                       v                       v                         |\n|  [ Interface Config ]    [ Line Config ]         [ Router Config ]                |\n|  Router(config-if)#      Router(config-line)#    Router(config-router)#           |\n|  - IP, speed, duplex     - Console, VTY, AUX     - OSPF, EIGRP, BGP               |\n+-----------------------------------------------------------------------------------+\n</div>\n\n<h2 class=\"section-header\">1. The Intuitive Analogy</h2>\n<div class=\"callout callout-analogy\">\n  <div class=\"callout-title\">Flight Simulator & Cockpit Access Clearances</div>\n  <p>Imagine walking into the cockpit of a commercial wide-body airliner. Before touching any instrument, three physical and operational realities govern your environment:</p>\n  <p><strong>1. Physical Controls & Telemetry Cables:</strong> You have high-pressure hydraulic lines, heavy electrical conduits, and delicate digital fly-by-wire buses. Plugging a high-voltage line into a digital sensor will fry the flight computer instantly.</p>\n  <p><strong>2. Tiered Security Clearances:</strong> You cannot manipulate the engine fuel mixture from the passenger cabin. You start in the passenger area (<em>User EXEC</em>), enter the cockpit door with a master key (<em>Privileged EXEC</em>), and unbolt the maintenance bay panel to alter the avionics firmware (<em>Global Configuration</em>).</p>\n  <p><strong>3. The Flight Simulator:</strong> No airline allows an engineer to test a radical hydraulic redesign on a live aircraft carrying 300 passengers. You test your configuration inside an exact digital twin flight simulator—<strong>Cisco Packet Tracer</strong>—where a catastrophic crash is resolved with a single click rather than an investigation.</p>\n</div>\n\n<h2 class=\"section-header\">2. Deep-Dive Technical Theory</h2>\n\n<h3 class=\"subsection-header\">2.1 Physical Media Architecture & Hardware Anatomy</h3>\n<p>Modern enterprise networks rely on three primary categories of physical Layer 1 media:</p>\n\n<table>\n  <thead>\n    <tr>\n      <th>Media Category</th>\n      <th>Physical Standard</th>\n      <th>Max Distance</th>\n      <th>Bandwidth / Throughput</th>\n      <th>Core Mechanism & Common Application</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><strong>UTP Copper (Cat5e / Cat6 / Cat6a)</strong></td>\n      <td>TIA/EIA-568-B RJ45 (8P8C)</td>\n      <td>100 meters (328 ft)</td>\n      <td>100 Mbps (Cat5) / 1 Gbps (Cat5e/6) / 10 Gbps (Cat6a)</td>\n      <td>Differential signaling across 4 twisted pairs. Twisting cancels crosstalk and Electromagnetic Interference (EMI).</td>\n    </tr>\n    <tr>\n      <td><strong>Single-Mode Fiber (SMF)</strong></td>\n      <td>OS1 / OS2 (9 &mu;m core)</td>\n      <td>10 km to 40 km+</td>\n      <td>1 Gbps to 400 Gbps+</td>\n      <td>Concentrated laser light operating at 1310 nm or 1550 nm. Negligible modal dispersion. Enterprise WAN / Campus backbones.</td>\n    </tr>\n    <tr>\n      <td><strong>Multi-Mode Fiber (MMF)</strong></td>\n      <td>OM1 / OM2 / OM3 / OM4 (50 or 62.5 &mu;m core)</td>\n      <td>300 m to 550 m</td>\n      <td>1 Gbps to 100 Gbps</td>\n      <td>LED or Vertical-Cavity Surface-Emitting Laser (VCSEL) at 850 nm / 1300 nm. Susceptible to modal dispersion over long runs. Data centers & LAN risers.</td>\n    </tr>\n    <tr>\n      <td><strong>Console / Rollover</strong></td>\n      <td>RS-232 / USB Type-B / Type-C</td>\n      <td>3 to 5 meters</td>\n      <td>9600 to 115200 baud</td>\n      <td>Out-of-Band (OOB) direct serial access to the UART controller. Bypasses the network stack for initial bootstrap and recovery.</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3 class=\"subsection-header\">2.2 Copper Cabling Pinouts: TIA/EIA 568A vs 568B</h3>\n<p>Copper Ethernet utilizes two wiring standards defined by ANSI/TIA/EIA-568. The transmit (Tx) pairs are on pins 1 and 2, while the receive (Rx) pairs are on pins 3 and 6 (for 10/100Base-T):</p>\n<ul>\n  <li><strong>TIA/EIA 568B (De facto standard):</strong> Pin 1: Orange-White, Pin 2: Orange, Pin 3: Green-White, Pin 4: Blue, Pin 5: Blue-White, Pin 6: Green, Pin 7: Brown-White, Pin 8: Brown.</li>\n  <li><strong>Straight-Through Cable:</strong> Both ends wired as 568B. Used between <em>unlike devices</em> (e.g., Switch to Router, Switch to PC, Switch to Server).</li>\n  <li><strong>Crossover Cable:</strong> One end wired as 568A, the other as 568B (swapping pins 1/2 with 3/6). Used between <em>like devices</em> (e.g., Switch to Switch, Router to Router, PC to PC, PC to Router).</li>\n  <li><strong>Auto-MDIX:</strong> Modern Cisco switchports automatically detect required Tx/Rx pin alignment and internally swap pairs, eliminating cable mismatch failures.</li>\n</ul>\n\n<h3 class=\"subsection-header\">2.3 Cisco IOS Memory Subsystems & Boot Flow</h3>\n<p>A Cisco network device is a specialized computing appliance containing four physical memory tiers:</p>\n\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                           Cisco Device Boot Sequence                               |\n|                                                                                    |\n|  [ Step 1: POST ] -------> [ Step 2: Bootstrap ] ------> [ Step 3: IOS Locate ]    |\n|  ROM runs hardware         Bootstrap code located        Bootstrap finds IOS in    |\n|  diagnostics (CPU,         in ROM executes and           Flash (or TFTP server)   |\n|  interfaces, memory).      initializes hardware.         and loads it to RAM.      |\n|                                                                    |               |\n|                                                                    v               |\n|  [ Ready CLI ] <---------- [ Step 5: Startup ] <------- [ Step 4: Config Reg ]     |\n|  Router drops to           IOS parses startup-           IOS checks config-reg     |\n|  User EXEC or setup        config into RAM as            value (e.g., 0x2102 vs   |\n|  mode if unconfigured.     running-config.               0x2142 to bypass NVRAM).  |\n+------------------------------------------------------------------------------------+\n</div>\n\n<ul>\n  <li><strong>ROM (Read-Only Memory):</strong> Stores the Power-On Self Test (POST), Bootstrap loader microcode, and ROMmon (recovery operating mode). Non-volatile.</li>\n  <li><strong>Flash Memory:</strong> High-capacity non-volatile storage holding compressed Cisco IOS images (<code>.bin</code> files) and system logs.</li>\n  <li><strong>NVRAM (Non-Volatile RAM):</strong> Stores the permanent device configuration (<code>startup-config</code>) and the 16-bit Software Configuration Register.</li>\n  <li><strong>RAM (Random Access Memory):</strong> Ultra-fast volatile memory holding the active working environment (<code>running-config</code>), Routing Table, ARP cache, MAC address table, and packet queues. Erased immediately upon power loss.</li>\n</ul>\n\n<h2 class=\"section-header\">3. Math & Logic Breakdown: Configuration Register</h2>\n<p>The Software Configuration Register is a 16-bit binary integer expressed in 4-digit hexadecimal notation (e.g., <code>0x2102</code>). It instructs the CPU bootloader how to behave during power initialization.</p>\n\n<div class=\"diagram-box\">\nHexadecimal Value:   0x2             1               0               2\nBinary Equivalent: 0010 (Bits 15-12) 0001 (Bits 11-8) 0000 (Bits 7-4) 0010 (Bits 3-0)\n</div>\n\n<p><strong>Key Bit Functions:</strong></p>\n<ul>\n  <li><strong>Boot Field (Bits 0–3):</strong>\n    <ul>\n      <li><code>0x0</code> (<code>0000</code>): Drop straight into ROMmon mode (manual <code>boot</code> command required).</li>\n      <li><code>0x1</code> (<code>0001</code>): Boot the very first IOS image found in internal Flash.</li>\n      <li><code>0x2</code> to <code>0xF</code> (<code>0010</code> to <code>1111</code>): Parse <code>boot system</code> commands in <code>startup-config</code>; default to first Flash image.</li>\n    </ul>\n  </li>\n  <li><strong>Bit 6 (Ignore NVRAM - <code>0x0040</code>):</strong>\n    <ul>\n      <li><code>0</code> (Standard value <code>0x2102</code>): Parse <code>startup-config</code> from NVRAM during boot.</li>\n      <li><code>1</code> (Recovery value <code>0x2142</code>): <strong>Bypass NVRAM completely</strong>. The router boots with a factory-blank configuration in RAM, allowing an administrator to access Privileged EXEC without knowing passwords, copy <code>startup-config</code> into RAM, reset passwords, change register back to <code>0x2102</code>, and save.</li>\n    </ul>\n  </li>\n</ul>\n\n<h2 class=\"section-header\">4. Cisco IOS CLI Master Reference</h2>\n<pre><code><span class=\"cli-comment\">! ============================================================================</span>\n<span class=\"cli-comment\">! CISCO IOS PRODUCTION BASELINE INITIALIZATION TEMPLATE</span>\n<span class=\"cli-comment\">! ============================================================================</span>\n\n<span class=\"cli-comment\">! Step 1: Elevate from User EXEC to Privileged EXEC</span>\n<span class=\"cli-prompt\">Router></span> <span class=\"cli-cmd\">enable</span>\n\n<span class=\"cli-comment\">! Step 2: Enter Global Configuration Mode</span>\n<span class=\"cli-prompt\">Router#</span> <span class=\"cli-cmd\">configure terminal</span>\n\n<span class=\"cli-comment\">! Step 3: Assign a standardized enterprise hostname</span>\n<span class=\"cli-prompt\">Router(config)#</span> <span class=\"cli-cmd\">hostname HQ-CORE-RTR-01</span>\n\n<span class=\"cli-comment\">! Step 4: Disable automatic DNS broadcast resolution on mistyped commands</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">no ip domain-lookup</span>\n\n<span class=\"cli-comment\">! Step 5: Define system domain name (required for RSA key generation)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip domain-name enterprise.internal</span>\n\n<span class=\"cli-comment\">! Step 6: Generate RSA cryptographic key pair (min 2048-bit for modern security)</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">crypto key generate rsa modulus 2048</span>\n\n<span class=\"cli-comment\">! Step 7: Enforce SSH Version 2 exclusively and configure session policies</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip ssh version 2</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip ssh time-out 60</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">ip ssh authentication-retries 3</span>\n\n<span class=\"cli-comment\">! Step 8: Create local administrator user with modern scrypt (Type 9) hash</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">username netadmin algorithm-type scrypt secret CiscoNetAdminPass2026!</span>\n\n<span class=\"cli-comment\">! Step 9: Configure Privileged EXEC secret with scrypt hash</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">enable algorithm-type scrypt secret MasterEnablePass2026!</span>\n\n<span class=\"cli-comment\">! Step 10: Enable reversible weak-password obfuscation for legacy cleartext items</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">service password-encryption</span>\n\n<span class=\"cli-comment\">! Step 11: Configure physical console line parameters</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">line console 0</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">exec-timeout 5 0</span>            <span class=\"cli-comment\">! Logout after 5 minutes idle</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">logging synchronous</span>         <span class=\"cli-comment\">! Prevent log interruptions during typing</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">login local</span>                 <span class=\"cli-comment\">! Authenticate against local username DB</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Step 12: Configure Virtual Terminal (VTY) lines for remote SSH management</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">line vty 0 4</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">exec-timeout 10 0</span>           <span class=\"cli-comment\">! 10 minute idle timeout</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">logging synchronous</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">login local</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">transport input ssh</span>         <span class=\"cli-comment\">! Block Telnet completely; permit SSH only</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config-line)#</span> <span class=\"cli-cmd\">exit</span>\n\n<span class=\"cli-comment\">! Step 13: Configure legal banner warning against unauthorized intrusion</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">banner motd ^C</span>\n<span class=\"cli-comment\">*******************************************************************************</span>\n<span class=\"cli-comment\">* UNAUTHORIZED ACCESS TO THIS SYSTEM IS STRICTLY PROHIBITED BY FEDERAL LAW.   *</span>\n<span class=\"cli-comment\">* ALL ACTIVITIES ARE MONITORED AND RECORDED. DISCONNECT IMMEDIATELY.          *</span>\n<span class=\"cli-comment\">*******************************************************************************</span>\n<span class=\"cli-cmd\">^C</span>\n\n<span class=\"cli-comment\">! Step 14: Save active volatile running-config permanently into NVRAM</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01(config)#</span> <span class=\"cli-cmd\">end</span>\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">copy running-config startup-config</span>\n<span class=\"cli-comment\">Destination filename [startup-config]? [Enter]</span>\n<span class=\"cli-output\">Building configuration...</span>\n<span class=\"cli-output\">[OK]</span></code></pre>\n\n<h2 class=\"section-header\">5. Verification & Diagnostics</h2>\n<p>Execute the following commands to inspect the hardware, operating system, and memory states:</p>\n\n<pre><code><span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show version</span>\n<span class=\"cli-output\">Cisco IOS Software, ISR Software (X86_64_LINUX_IOSD-UNIVERSALK9-M), Version 17.3.4</span>\n<span class=\"cli-output\">ROM: IOS-XE ROMMON</span>\n<span class=\"cli-output\">HQ-CORE-RTR-01 uptime is 3 weeks, 2 days, 4 hours, 18 minutes</span>\n<span class=\"cli-output\">System image file is \"bootflash:packages.conf\"</span>\n<span class=\"cli-output\">cisco ISR4331/K9 with 1795898K/6147K bytes of physical memory.</span>\n<span class=\"cli-output\">3 Gigabit Ethernet interfaces</span>\n<span class=\"cli-highlight\">Configuration register is 0x2102</span>  <span class=\"cli-comment\">&lt;-- Confirms normal NVRAM parsing on boot</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show ip ssh</span>\n<span class=\"cli-highlight\">SSH Enabled - version 2.0</span>\n<span class=\"cli-output\">Authentication timeout: 60 secs; Authentication retries: 3</span>\n\n<span class=\"cli-prompt\">HQ-CORE-RTR-01#</span> <span class=\"cli-cmd\">show file systems</span>\n<span class=\"cli-output\">File Systems:</span>\n<span class=\"cli-output\">     Size(b)     Free(b)      Type  Flags  Prefixes</span>\n<span class=\"cli-output\">* 3242000000  1843200000      disk     rw  bootflash:</span>\n<span class=\"cli-output\">      262144      254120     nvram     rw  nvram:</span></code></pre>\n\n<h2 class=\"section-header\">6. Hands-on Packet Tracer Lab Blueprint</h2>\n<div class=\"diagram-box\">\n+------------------------------------------------------------------------------------+\n|                         Lab 0-1: Topology Architecture                             |\n|                                                                                    |\n|  +--------------------+                         +--------------------+             |\n|  |   Admin PC-01      |=========================|   HQ-CORE-RTR-01   |             |\n|  |  (Console / OOB)   |  RS-232 to RJ45 Rollover|  Cisco ISR 4321    |             |\n|  +--------------------+                         +--------------------+             |\n|            |                                              |                        |\n|            | Copper Straight-Through                      | Copper Straight-Through|\n|            v                                              v                        |\n|  +-------------------------------------------------------------------+             |\n|  |                   HQ-ACC-SW-01 (Cisco Catalyst 2960)              |             |\n|  +-------------------------------------------------------------------+             |\n+------------------------------------------------------------------------------------+\n</div>\n\n<table>\n  <thead>\n    <tr>\n      <th>Source Device</th>\n      <th>Source Port</th>\n      <th>Destination Device</th>\n      <th>Destination Port</th>\n      <th>Physical Medium</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Admin PC-01</td>\n      <td>RS-232 (Serial)</td>\n      <td>HQ-CORE-RTR-01</td>\n      <td>Console (RJ45)</td>\n      <td>Rollover Serial Cable</td>\n    </tr>\n    <tr>\n      <td>Admin PC-01</td>\n      <td>FastEthernet0</td>\n      <td>HQ-ACC-SW-01</td>\n      <td>FastEthernet0/1</td>\n      <td>Copper Straight-Through (Cat6)</td>\n    </tr>\n    <tr>\n      <td>HQ-CORE-RTR-01</td>\n      <td>GigabitEthernet0/0/0</td>\n      <td>HQ-ACC-SW-01</td>\n      <td>GigabitEthernet0/1</td>\n      <td>Copper Straight-Through (Cat6)</td>\n    </tr>\n  </tbody>\n</table>\n\n<p><strong>Step-by-Step Lab Tasks:</strong></p>\n<ol>\n  <li>Open Packet Tracer, place one ISR 4321 Router, one 2960 Switch, and one PC. Connect cables per the table.</li>\n  <li>Click <strong>Admin PC-01</strong> &rarr; <strong>Desktop Tab</strong> &rarr; <strong>Terminal</strong>. Accept defaults (9600 baud, 8 data bits, no parity, 1 stop bit).</li>\n  <li>When prompted <code>Would you like to enter the initial configuration dialog? [yes/no]:</code>, enter <code>no</code>.</li>\n  <li>Apply the complete initialization template from Section 4.</li>\n  <li>Save configuration with <code>copy running-config startup-config</code>.</li>\n  <li>Reload the router using <code>reload</code> and confirm that your custom hostname and security banners persist.</li>\n</ol>\n\n<h2 class=\"section-header\">7. Exam Traps, Troubleshooting Scenarios & Review Questions</h2>\n\n<div class=\"callout callout-trap\">\n  <div class=\"callout-title\">Critical Exam & Production Traps</div>\n  <ul>\n    <li><strong>The Destructive Copy Error:</strong> Executing <code>copy startup-config running-config</code> when intending to save. This merges the older NVRAM file into RAM, overwriting recent unsaved changes. Always use <code>copy running-config startup-config</code> or <code>write memory</code>.</li>\n    <li><strong>The Forgotten 'login local' Command:</strong> Configuring <code>username admin secret Pass123!</code> and setting <code>line vty 0 4</code> with <code>transport input ssh</code>, but failing to enter <code>login local</code>. The device refuses SSH connections because no authentication mechanism is active on the line.</li>\n    <li><strong>The Typo Hang:</strong> Failing to enter <code>no ip domain-lookup</code>. If you type <code>enabke</code> at the CLI, IOS treats it as a hostname and broadcasts DNS queries to <code>255.255.255.255</code>, locking the terminal for up to 60 seconds.</li>\n  </ul>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 1</div>\n  <p>An engineer executes <code>config-register 0x2142</code> on a core router and reboots. What behavior occurs?</p>\n  <div class=\"question-options\">\n    A) The router boots into ROMmon mode immediately.<br/>\n    B) The router boots into the first IOS image in Flash, completely ignoring the startup-config in NVRAM.<br/>\n    C) The router erases the contents of Flash and NVRAM permanently.<br/>\n    D) The router enters setup mode and forces password encryption.\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: B</span><br/>\n    <strong>Technical Explanation:</strong> Bit 6 of the configuration register (<code>0x0040</code>) tells the CPU to ignore the contents of NVRAM during the boot cycle. The device boots clean into User EXEC mode without loading existing passwords or configurations, allowing password recovery.\n  </div>\n</div>\n\n<div class=\"question-box\">\n  <div class=\"question-title\">Diagnostic Question 2</div>\n  <p>Which keyboard sequence aborts a hung terminal lookup or infinite ping on Cisco IOS?</p>\n  <div class=\"question-options\">\n    A) Ctrl + C<br/>\n    B) Ctrl + Z<br/>\n    C) Ctrl + Shift + 6<br/>\n    D) Esc + X\n  </div>\n  <div class=\"answer-box\">\n    <span class=\"answer-badge\">Correct Answer: C</span><br/>\n    <strong>Technical Explanation:</strong> <code>Ctrl + Shift + 6</code> (often documented as <code>Ctrl + ^</code>) sends a software interrupt signal to the Cisco IOS scheduler, terminating runaway diagnostic processes like DNS resolution broadcasts and traceroutes.\n  </div>\n</div>\n"
  }
],
  conceptCards: [
  {
    "id": "c0-1",
    "title": "Configuration Register",
    "highlight": "0x2102 vs 0x2142",
    "description": "0x2102 parses NVRAM normally. 0x2142 sets Bit 6 (0x0040) to bypass NVRAM startup-config for password recovery.",
    "icon": "🔑",
    "deepDive": "The 16-bit configuration register controls how the router boots. Bits 0-3 define the boot field (0=ROMmon, 1=Boot first IOS in Flash, 2-F=Examine boot system commands in NVRAM). Bit 6 (0x0040) tells IOS to ignore NVRAM during boot, enabling password recovery without losing the configuration file.",
    "formula": "Config Register = 0x2102 (Normal) | 0x2142 (Bypass NVRAM)",
    "examTip": "Exam Trap: Bit 6 does NOT erase NVRAM. It simply instructs the bootstrap loader to ignore it during bootup."
  },
  {
    "id": "c0-2",
    "title": "Memory Architecture",
    "highlight": "ROM / Flash / NVRAM / RAM",
    "description": "ROM holds POST and ROMmon; Flash stores IOS image; NVRAM stores startup-config; RAM holds running-config.",
    "icon": "🧠",
    "deepDive": "RAM is volatile working memory holding the running-config, routing tables, and ARP cache. NVRAM is non-volatile holding the startup-config (512KB). Flash is non-volatile holding the Cisco IOS .bin binary files. ROM holds the bootstrap code, power-on self test (POST), and ROMmon recovery environment.",
    "formula": "RAM = Volatile (Running) | NVRAM = Non-volatile (Startup) | Flash = OS Storage",
    "examTip": "Executing \"copy startup-config running-config\" merges old config into RAM! To save, always execute \"copy running-config startup-config\"."
  },
  {
    "id": "c0-3",
    "title": "Navigation & Escape Sequences",
    "highlight": "Ctrl+Shift+6 / Tab / ?",
    "description": "Ctrl+Shift+6 sends an interrupt signal to abort hung DNS lookups; Tab auto-completes commands; ? displays context help.",
    "icon": "⚡",
    "deepDive": "When a command typo is entered without \"no ip domain-lookup\", IOS treats it as a hostname and broadcasts DNS queries to 255.255.255.255, hanging the terminal for up to 60 seconds. Pressing Ctrl+Shift+6 sends an escape break signal to the IOS scheduler.",
    "formula": "Interrupt: Ctrl+Shift+6 | Auto-complete: Tab | Context Help: ?",
    "examTip": "Always configure \"no ip domain-lookup\" and \"logging synchronous\" in production to avoid console freezes."
  }
],
  tasks: [
    {
      id: "m0-t1",
      title: "Enter Privileged EXEC Mode",
      description: "Elevate from User EXEC (Router>) to Privileged EXEC (Router#)",
      hint: "Type \"enable\" or \"en\"",
      check: (s) => s.mode !== 'user_exec',
      xp: 50
    },
    {
      id: "m0-t2",
      title: "Enter Global Config Mode",
      description: "Enter configuration mode to modify device settings",
      hint: "Type \"configure terminal\" or \"conf t\"",
      check: (s) => ['global_config', 'if_config', 'line_config', 'router_ospf', 'vlan_config', 'dhcp_pool', 'acl_config'].includes(s.mode),
      xp: 50
    },
    {
      id: "m0-t3",
      title: "Configure System Hostname",
      description: "Set router hostname to HQ-CORE-RTR-01",
      hint: "Type \"hostname HQ-CORE-RTR-01\"",
      check: (s) => s.config?.hostname === 'HQ-CORE-RTR-01',
      xp: 50
    },
    {
      id: "m0-t4",
      title: "Disable DNS Domain Lookup",
      description: "Prevent terminal hangs caused by mistyped commands",
      hint: "Type \"no ip domain-lookup\"",
      check: (s) => s.config?.domainLookupDisabled === true,
      xp: 50
    },
    {
      id: "m0-t5",
      title: "Set Enable Secret Password",
      description: "Configure an encrypted enable secret password",
      hint: "Type \"enable secret CiscoAdminPass123!\"",
      check: (s) => s.config?.enableSecret === true,
      xp: 50
    },
    {
      id: "m0-t6",
      title: "Configure Line Console 0",
      description: "Set console line parameters (timeout & logging)",
      hint: "Type \"line console 0\" then \"logging synchronous\"",
      check: (s) => s.config?.lines?.['console 0']?.loggingSync === true,
      xp: 50
    },
    {
      id: "m0-t7",
      title: "Configure VTY Lines with SSH",
      description: "Enable local login on VTY lines 0 through 4",
      hint: "Type \"line vty 0 4\" then \"login local\"",
      check: (s) => s.config?.lines?.['vty 0 4']?.loginLocal === true,
      xp: 50
    }
  ],
  quizQuestions: [
  {
    "id": "q0-1",
    "question": "An engineer executes \"config-register 0x2142\" on a core router and reboots. What behavior occurs?",
    "options": [
      "The router boots into ROMmon mode immediately.",
      "The router boots into the first IOS image in Flash, completely ignoring the startup-config in NVRAM.",
      "The router erases the contents of Flash and NVRAM permanently.",
      "The router enters setup mode and forces password encryption."
    ],
    "correctIndex": 1,
    "explanation": "Bit 6 of the configuration register (0x0040) tells the CPU to ignore the contents of NVRAM during the boot cycle. The device boots clean into User EXEC mode without loading existing passwords or configurations, allowing password recovery.",
    "topic": "CLI & Boot Architecture"
  },
  {
    "id": "q0-2",
    "question": "Which keyboard sequence aborts a hung terminal lookup or infinite ping on Cisco IOS?",
    "options": [
      "Ctrl + C",
      "Ctrl + Z",
      "Ctrl + Shift + 6",
      "Esc + X"
    ],
    "correctIndex": 2,
    "explanation": "Ctrl + Shift + 6 (often documented as Ctrl + ^) sends a software interrupt signal to the Cisco IOS scheduler, terminating runaway diagnostic processes like DNS resolution broadcasts and traceroutes.",
    "topic": "CLI Shortcuts"
  },
  {
    "id": "q0-3",
    "question": "What is the primary difference between \"enable password\" and \"enable secret\"?",
    "options": [
      "enable password uses Type 7 reversible encryption, while enable secret uses Type 5 MD5 or Type 9 scrypt hashing.",
      "enable password requires 15 characters minimum, while enable secret has no length requirement.",
      "enable password applies only to VTY lines, while enable secret applies to the console port.",
      "enable secret is stored in Flash memory, while enable password is stored in NVRAM."
    ],
    "correctIndex": 0,
    "explanation": "enable password uses weak, easily decrypted Type 7 Vigenere encryption. enable secret uses secure one-way cryptographic hashing (Type 5 MD5 or Type 8/9 SHA-256/scrypt) and always takes precedence over enable password.",
    "topic": "Device Security"
  }
],
  topology: {
  "nodes": [
    {
      "id": "PC1",
      "label": "Admin-PC-01",
      "type": "pc",
      "x": 20,
      "y": 50,
      "ip": "192.168.10.50"
    },
    {
      "id": "R1",
      "label": "HQ-CORE-RTR-01",
      "type": "router",
      "x": 80,
      "y": 50,
      "ip": "Gi0/0/0"
    }
  ],
  "links": [
    {
      "from": "PC1",
      "to": "R1",
      "label": "Rollover Console (RS-232)",
      "interfaceFrom": "RS232",
      "interfaceTo": "Console"
    }
  ]
},
  autoTypeCommands: [
  "enable",
  "configure terminal",
  "hostname HQ-CORE-RTR-01",
  "no ip domain-lookup",
  "enable secret CiscoAdminPass123!",
  "line console 0",
  "logging synchronous",
  "exit",
  "line vty 0 4",
  "login local",
  "exit"
]
};
