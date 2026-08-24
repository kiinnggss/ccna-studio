# AI AGENT PROMPT & REPOSITORY CONTEXT: CCNA Studio

> **INSTRUCTION FOR INCOMING AI AGENT:**  
> You are continuing development, feature implementation, or maintenance on **`ccna-studio`** (origin folder: `ccna-studio`, formerly referred to as CCNA Studio Tracker / Cisco Packet Tracer Studio).  
> Read this document completely to gain 100% operational and architectural context of the application.

---

## 1. Project Identity & Origin
- **Repository:** `ccna-studio`
- **Stack:** Vite 8, React 19, TypeScript 6, Express 5 (backend sidecar), Vanilla CSS Glassmorphism Design System.
- **Origins & Evolution:**
  - **Phase 1-2:** Started as static curriculum modules and an embedded PDF study portal.
  - **Phase 3:** Rebuilt from scratch into a modular, production-grade SPA with an in-browser Cisco IOS CLI state machine, interactive SVG network topology diagram, auto-graded lab task checklist, multiple-choice quiz engine, and subnetting drill trainer.
  - **Phase 4:** Underwent a comprehensive visual & UX overhaul inspired by 7 reference designs in `inspiration/`, resulting in a **Cinematic Dark Academy** interface with glassmorphic cards, luminous glowing borders, Space Grotesk typography, and responsive toolbars.

---

## 2. Technical Architecture & File Map

```
ccna-studio/
├── index.html                      # Root HTML with Google Fonts (Space Grotesk, Inter, JetBrains Mono)
├── vite.config.ts                  # Vite config with React plugin and Express sidecar reverse proxy
├── server.cjs                      # Cross-platform Express sidecar (Packet Tracer binary launcher)
├── package.json                    # Dependencies: React 19, TypeScript 6, Vite 8, Express 5, Puppeteer
├── tsconfig.json / tsconfig.app.json # TypeScript compiler configuration
├── .gitignore                      # Standard ignores (node_modules, dist, logs)
├── inspiration/                    # 7 visual design reference assets (WebP, JPG, GIF)
├── public/
│   ├── favicon.svg                 # App icon
│   └── icons.svg                   # SVG symbol definitions
└── src/
    ├── main.tsx                    # React DOM mount
    ├── App.tsx                     # Master state orchestrator & mode switchboard
    ├── types.ts                    # Domain types (CliState, ModuleData, Task, Quiz, Progress)
    ├── cli-engine.ts               # 80+ command Cisco IOS terminal state machine
    ├── store.ts                    # LocalStorage persistence manager (XP, tasks, quiz answers)
    ├── index.css                   # 24KB zero-dependency cinematic dark academy design system
    ├── components/
    │   ├── Header.tsx              # Top bar, module title, mode tabs, Packet Tracer launch button
    │   ├── Sidebar.tsx             # Collapsible module navigation with live completion rings
    │   ├── Terminal.tsx            # Cisco IOS CLI terminal with syntax color, history, tab-complete
    │   ├── LessonView.tsx          # High-density HTML curriculum reader
    │   ├── ConceptCard.tsx         # Expandable first-principles concept cards
    │   ├── TaskChecklist.tsx       # Auto-graded configuration task verification list
    │   ├── QuizEngine.tsx          # Multi-choice exam simulator with immediate feedback
    │   ├── SubnetTrainer.tsx       # Subnetting drill tool with random problem generator
    │   ├── TopologyDiagram.tsx     # Interactive SVG network canvas with device status LEDs
    │   └── ProgressRing.tsx        # Circular SVG progress gauge
    └── data/
        ├── index.ts                # Module aggregation registry
        └── modules/
            ├── module0.ts          # CLI Foundations & Navigation
            ├── module1.ts          # Network Fundamentals & IPv4/IPv6 Subnetting
            ├── module2.ts          # Switching, VLANs, Trunking & STP/RSTP
            ├── module3.ts          # IP Routing, Static Routes & OSPFv2
            ├── module4.ts          # IP Services, DHCP, NAT/PAT & Network Management
            ├── module5.ts          # Security Fundamentals, ACLs, Port Security & DAI
            └── module6.ts          # Network Automation, SDN, REST APIs & Cisco DNA Center
```

---

## 3. Cisco IOS Simulation Engine (`src/cli-engine.ts`)

The application features a fully stateful, in-browser Cisco IOS command parser supporting 9 distinct execution modes:
1. **User EXEC Mode** (`Router>`) - Basic ping, traceroute, enable.
2. **Privileged EXEC Mode** (`Router#`) - Full `show` commands, `configure terminal`, `write memory`, `copy run start`, `reload`.
3. **Global Configuration Mode** (`Router(config)#`) - Hostname, interfaces, IP routing, OSPF, ACLs, VLANs, DHCP pools, line config.
4. **Interface Configuration Mode** (`Router(config-if)#`) - `ip address`, `no shutdown`, `switchport mode access/trunk`, `switchport access vlan`, `ip nat inside/outside`, `ip access-group`, `ip ospf area`.
5. **Subinterface Configuration Mode** (`Router(config-subif)#`) - `encapsulation dot1Q <vlan>`, subinterface IP addressing.
6. **Router OSPF Configuration Mode** (`Router(config-router)#`) - `network <net> <wildcard> area <area>`, `router-id`, `passive-interface`.
7. **Line Configuration Mode** (`Router(config-line)#`) - `password`, `login`, `transport input ssh`, `exec-timeout`.
8. **VLAN Configuration Mode** (`Router(config-vlan)#`) - `name <vlan-name>`.
9. **DHCP Pool Configuration Mode** (`Router(config-dhcp)#`) - `network`, `default-router`, `dns-server`, `domain-name`, `lease`.

### Auto-Grading Engine:
Each task in `TaskChecklist.tsx` inspects the `CliState` object returned by the terminal engine:
```typescript
checkComplete: (state: CliState) => boolean
```
When the user enters the correct IOS commands, the terminal engine updates the internal state, and the task checklist automatically marks the item as completed, increments XP, and saves to `localStorage`.

---

## 4. Design System Tokens (`src/index.css`)

- **Palette:**
  - Background: Radial gradient from `hsl(220, 40%, 6%)` to `hsl(225, 50%, 3%)`.
  - Surface Glass: `hsla(215, 30%, 10%, 0.7)` with `backdrop-filter: blur(20px)` and border `hsla(180, 60%, 70%, 0.08)`.
  - Primary Accent (Teal/Cyan): `hsl(165, 100%, 45%)`
  - Secondary Accent (Electric Blue): `hsl(200, 100%, 60%)`
  - Warning / XP (Warm Gold): `hsl(40, 95%, 60%)`
  - Success (Emerald): `hsl(145, 70%, 50%)`
  - Error (Crimson): `hsl(0, 75%, 55%)`
- **Typography:**
  - Display: `Space Grotesk`, sans-serif (700 weight for headers)
  - UI Body: `Inter`, sans-serif (400, 500, 600 weight)
  - Terminal & Code: `JetBrains Mono`, monospace (400, 500 weight)

---

## 5. How to Run on Linux & Windows

```bash
# 1. Install dependencies
npm install

# 2. Start the Packet Tracer sidecar backend
npm run server &

# 3. Start the Vite React development server
npm run dev -- --host
```
Access the UI at **`http://localhost:5173`**.

---

## 6. Actionable Next Steps for AI Agent

If tasked with continuing development, here are the top priority features:
1. **Interactive Multi-Device Topology:** Extend `TopologyDiagram.tsx` to allow clicking between multiple devices (e.g., Switch-1, Router-1, PC-1) with independent CLI state sessions.
2. **Full Mock CCNA Exam Simulator:** Add a timed 120-minute, 100-question weighted mock exam pulling questions across all 7 modules with detailed score breakdown per Cisco exam domain.
3. **PWA / Offline Packaging:** Add `vite-plugin-pwa` or Electron configuration so users can study and practice labs completely offline with no local server required.
