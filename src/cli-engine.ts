import type {  CliState, CliMode, DeviceConfig, CliResult, InterfaceConfig  } from './types';

// ============================================================
// State Initialization
// ============================================================

function createDefaultInterface(): InterfaceConfig {
  return {
    ip: null,
    mask: null,
    ipv6: null,
    shutdown: true,
    description: '',
    switchportMode: null,
    accessVlan: 1,
    voiceVlan: null,
    nativeVlan: 1,
    trunkAllowedVlans: 'all',
    portSecurity: false,
    psMax: 1,
    psViolation: 'shutdown',
    psSticky: false,
    natInside: false,
    natOutside: false,
    ospfCost: null,
    channelGroup: null,
    channelMode: null,
    speed: 'auto',
    duplex: 'auto',
  };
}

const DEFAULT_INTERFACES = [
  'GigabitEthernet0/0/0',
  'GigabitEthernet0/0/1',
  'GigabitEthernet0/0/2',
  'GigabitEthernet0/1',
  'Serial0/0/0',
];

export function createInitialCliState(): CliState {
  const interfaces: Record<string, InterfaceConfig> = {};
  for (const name of DEFAULT_INTERFACES) {
    interfaces[name] = createDefaultInterface();
  }

  return {
    mode: 'user_exec',
    hostname: 'Router',
    currentInterface: null,
    currentLine: null,
    currentAcl: null,
    currentDhcpPool: null,
    config: {
      hostname: 'Router',
      domainName: '',
      domainLookupDisabled: false,
      enableSecret: false,
      enableSecretValue: '',
      username: null,
      userSecret: null,
      sshVersion2: false,
      passwordEncryption: false,
      ipv6RoutingEnabled: false,
      bannerMotd: null,
      stpMode: 'pvst',
      stpPriority: 32768,
      interfaces,
      lines: {
        'console 0': { execTimeout: null, loggingSync: false, loginLocal: false, transportSsh: false, password: null },
        'vty 0 4': { execTimeout: null, loggingSync: false, loginLocal: false, transportSsh: false, password: null },
        'vty 0 15': { execTimeout: null, loggingSync: false, loginLocal: false, transportSsh: false, password: null },
      },
      ospf: {
        processId: null,
        routerId: null,
        refBw: 100,
        passiveDefault: false,
        passiveInterfaces: [],
        noPassiveInterfaces: [],
        networks: [],
        defaultOriginate: false,
      },
      dhcpPools: {},
      dhcpExcluded: [],
      acls: {},
      vlans: {},
      natConfig: {
        insideSource: null,
        pools: {},
      },
      netconfEnabled: false,
      restconfEnabled: false,
      cdpEnabled: true,
      lldpEnabled: false,
      staticRoutes: [],
      defaultRoute: null,
    },
    history: [],
    historyIndex: -1,
  };
}

// ============================================================
// Helpers
// ============================================================

export function getPrompt(state: CliState): string {
  const host = state.config.hostname || state.hostname;
  switch (state.mode) {
    case 'user_exec': return `${host}>`;
    case 'privileged_exec': return `${host}#`;
    case 'global_config': return `${host}(config)#`;
    case 'if_config': return `${host}(config-if)#`;
    case 'line_config': return `${host}(config-line)#`;
    case 'router_ospf': return `${host}(config-router)#`;
    case 'router_eigrp': return `${host}(config-router)#`;
    case 'vlan_config': return `${host}(config-vlan)#`;
    case 'dhcp_pool': return `${host}(dhcp-config)#`;
    case 'acl_config': return `${host}(config-ext-nacl)#`; 
    default: return `${host}>`;
  }
}

function expandInterfaceName(shortName: string): string {
  const match = shortName.match(/^([a-zA-Z]+)([\d\/]+)$/);
  if (!match) return shortName;
  const prefix = match[1].toLowerCase();
  const nums = match[2];

  if (prefix.startsWith('g') || prefix.startsWith('gi')) return `GigabitEthernet${nums}`;
  if (prefix.startsWith('f') || prefix.startsWith('fa')) return `FastEthernet${nums}`;
  if (prefix.startsWith('s') || prefix.startsWith('se')) return `Serial${nums}`;
  if (prefix.startsWith('l') || prefix.startsWith('lo')) return `Loopback${nums}`;
  return shortName;
}

// ============================================================
// Command Processor
// ============================================================

export function processCommand(state: CliState, command: string): CliResult {
  const cmd = command.trim();
  if (!cmd) return { output: '', isError: false, newState: state };

  const args = cmd.split(/\s+/);
  const root = args[0].toLowerCase();
  const newState = structuredClone(state);
  
  newState.history.push(cmd);
  newState.historyIndex = newState.history.length;

  let output = '';
  let isError = false;

  const setResult = (out: string, err: boolean = false) => {
    output = out;
    isError = err;
  };

  const handleGlobalConfig = () => {
    if (cmd === 'exit' || cmd === 'end') {
      newState.mode = 'privileged_exec';
      return;
    }
    if (root === 'hostname' && args[1]) {
      newState.config.hostname = args[1];
      newState.hostname = args[1];
      return;
    }
    if (cmd === 'no ip domain-lookup') {
      newState.config.domainLookupDisabled = true;
      return;
    }
    if (root === 'ip' && args[1] === 'domain-name' && args[2]) {
      newState.config.domainName = args[2];
      return;
    }
    if (cmd.startsWith('enable secret') && args[2]) {
      newState.config.enableSecret = true;
      newState.config.enableSecretValue = args[2];
      return;
    }
    if (root === 'username' && args[2] === 'secret' && args[3]) {
      newState.config.username = args[1];
      newState.config.userSecret = args[3];
      return;
    }
    if (cmd === 'service password-encryption') {
      newState.config.passwordEncryption = true;
      return;
    }
    if (cmd.startsWith('banner motd #') && cmd.endsWith('#')) {
      newState.config.bannerMotd = command.substring(command.indexOf('#') + 1, command.lastIndexOf('#'));
      return;
    }
    if (cmd === 'ipv6 unicast-routing') {
      newState.config.ipv6RoutingEnabled = true;
      return;
    }
    if (root === 'ip' && args[1] === 'route' && args.length >= 5) {
      newState.config.staticRoutes.push({ network: args[2], mask: args[3], nextHop: args[4] });
      return;
    }
    if (root === 'ip' && args[1] === 'default-gateway' && args[2]) {
      newState.config.defaultRoute = args[2];
      return;
    }
    if ((root === 'interface' || root === 'int') && args[1]) {
      const ifName = expandInterfaceName(args[1]);
      if (!newState.config.interfaces[ifName]) {
        newState.config.interfaces[ifName] = createDefaultInterface();
      }
      newState.currentInterface = ifName;
      newState.mode = 'if_config';
      return;
    }
    if (root === 'line') {
      const lineName = args.slice(1).join(' ');
      if (newState.config.lines[lineName] !== undefined) {
        newState.currentLine = lineName;
        newState.mode = 'line_config';
        return;
      }
    }
    if (root === 'router' && args[1] === 'ospf' && args[2]) {
      newState.config.ospf.processId = parseInt(args[2]);
      newState.mode = 'router_ospf';
      return;
    }
    if (root === 'vlan' && args[1]) {
      if (!newState.config.vlans[args[1]]) {
        newState.config.vlans[args[1]] = { name: `VLAN${args[1].padStart(4, '0')}` };
      }
      newState.mode = 'vlan_config';
      return;
    }
    if (cmd === 'spanning-tree mode rapid-pvst') {
      newState.config.stpMode = 'rapid-pvst';
      return;
    }
    if (cmd === 'spanning-tree mode pvst') {
      newState.config.stpMode = 'pvst';
      return;
    }
    if (cmd.startsWith('spanning-tree vlan') && args.includes('priority')) {
       // mock implementation
       return;
    }
    if (root === 'ip' && args[1] === 'dhcp' && args[2] === 'excluded-address') {
      newState.config.dhcpExcluded.push(args.slice(3).join(' '));
      return;
    }
    if (root === 'ip' && args[1] === 'dhcp' && args[2] === 'pool' && args[3]) {
      newState.currentDhcpPool = args[3];
      if (!newState.config.dhcpPools[args[3]]) {
        newState.config.dhcpPools[args[3]] = { network: null, mask: null, defaultRouter: null, dnsServer: null, domain: null, lease: null };
      }
      newState.mode = 'dhcp_pool';
      return;
    }
    if (root === 'ip' && args[1] === 'access-list' && (args[2] === 'standard' || args[2] === 'extended') && args[3]) {
      newState.currentAcl = args[3];
      if (!newState.config.acls[args[3]]) newState.config.acls[args[3]] = [];
      newState.mode = 'acl_config';
      return;
    }
    if (cmd.startsWith('access-list ')) {
      // Legacy access-list command
      return;
    }
    if (cmd.startsWith('ip nat inside source')) {
      return;
    }
    if (cmd === 'netconf-yang') { newState.config.netconfEnabled = true; return; }
    if (cmd === 'restconf') { newState.config.restconfEnabled = true; return; }
    if (cmd === 'cdp run') { newState.config.cdpEnabled = true; return; }
    if (cmd === 'no cdp run') { newState.config.cdpEnabled = false; return; }
    if (cmd === 'lldp run') { newState.config.lldpEnabled = true; return; }
    if (cmd === 'no lldp run') { newState.config.lldpEnabled = false; return; }
    if (cmd === 'ip http secure-server') { return; }
    if (cmd.startsWith('crypto key generate rsa')) { 
      setResult('The name for the keys will be: Router.domain\n% The key modulus size is 1024 bits\n% Generating 1024 bit RSA keys, keys will be non-exportable...\n[OK] (elapsed time was 0 seconds)\n');
      return;
    }
    if (cmd === 'ip ssh version 2') { newState.config.sshVersion2 = true; return; }
    if (root === 'no') {
      return; // generic mock for no commands
    }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleIfConfig = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; newState.currentInterface = null; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; newState.currentInterface = null; return; }
    const iface = newState.config.interfaces[newState.currentInterface!];
    
    if (root === 'ip' && args[1] === 'address' && args[2] && args[3]) {
      iface.ip = args[2]; iface.mask = args[3]; return;
    }
    if (root === 'ipv6' && args[1] === 'address' && args[2]) {
      iface.ipv6 = args[2]; return;
    }
    if (root === 'no' && args[1] === 'shutdown') { iface.shutdown = false; return; }
    if (cmd === 'shutdown') { iface.shutdown = true; return; }
    if (root === 'description') { iface.description = args.slice(1).join(' '); return; }
    if (cmd === 'switchport mode access') { iface.switchportMode = 'access'; return; }
    if (cmd === 'switchport mode trunk') { iface.switchportMode = 'trunk'; return; }
    if (root === 'switchport' && args[1] === 'access' && args[2] === 'vlan' && args[3]) {
      iface.accessVlan = parseInt(args[3]); return;
    }
    if (cmd.startsWith('switchport trunk native vlan')) { iface.nativeVlan = parseInt(args[4]); return; }
    if (cmd.startsWith('switchport trunk allowed vlan')) { iface.trunkAllowedVlans = args[4]; return; }
    if (cmd.startsWith('switchport voice vlan')) { iface.voiceVlan = parseInt(args[3]); return; }
    if (cmd === 'switchport port-security') { iface.portSecurity = true; return; }
    if (cmd.startsWith('switchport port-security maximum')) { iface.psMax = parseInt(args[3]); return; }
    if (cmd.startsWith('switchport port-security violation')) { iface.psViolation = args[3] as any; return; }
    if (cmd === 'switchport port-security mac-address sticky') { iface.psSticky = true; return; }
    if (cmd === 'ip nat inside') { iface.natInside = true; return; }
    if (cmd === 'ip nat outside') { iface.natOutside = true; return; }
    if (root === 'ip' && args[1] === 'ospf' && args[2] === 'cost') { iface.ospfCost = parseInt(args[3]); return; }
    if (root === 'speed') { iface.speed = args[1]; return; }
    if (root === 'duplex') { iface.duplex = args[1]; return; }
    if (root === 'channel-group' && args.length >= 4) { iface.channelGroup = parseInt(args[1]); iface.channelMode = args[3] as any; return; }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleLineConfig = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; newState.currentLine = null; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; newState.currentLine = null; return; }
    const line = newState.config.lines[newState.currentLine!];
    
    if (root === 'exec-timeout' && args[1] && args[2]) { line.execTimeout = `${args[1]} ${args[2]}`; return; }
    if (cmd === 'logging synchronous') { line.loggingSync = true; return; }
    if (cmd === 'login local') { line.loginLocal = true; return; }
    if (cmd === 'login') { line.loginLocal = false; return; }
    if (root === 'password' && args[1]) { line.password = args[1]; return; }
    if (cmd === 'transport input ssh') { line.transportSsh = true; return; }
    if (cmd === 'transport input all' || cmd === 'transport input telnet') { return; }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleRouterOspf = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; return; }
    
    const ospf = newState.config.ospf;
    if (root === 'router-id' && args[1]) { ospf.routerId = args[1]; return; }
    if (root === 'network' && args.length >= 5) {
      ospf.networks.push({ net: args[1], wildcard: args[2], area: args[4] }); return;
    }
    if (cmd === 'passive-interface default') { ospf.passiveDefault = true; return; }
    if (root === 'passive-interface' && args[1]) { ospf.passiveInterfaces.push(expandInterfaceName(args[1])); return; }
    if (root === 'no' && args[1] === 'passive-interface' && args[2]) { ospf.noPassiveInterfaces.push(expandInterfaceName(args[2])); return; }
    if (cmd.startsWith('auto-cost reference-bandwidth')) { ospf.refBw = parseInt(args[2]); return; }
    if (cmd === 'default-information originate') { ospf.defaultOriginate = true; return; }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleVlanConfig = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; return; }
    // rudimentary
    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleDhcpPool = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; newState.currentDhcpPool = null; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; newState.currentDhcpPool = null; return; }
    
    const pool = newState.config.dhcpPools[newState.currentDhcpPool!];
    if (root === 'network' && args[1] && args[2]) { pool.network = args[1]; pool.mask = args[2]; return; }
    if (root === 'default-router' && args[1]) { pool.defaultRouter = args[1]; return; }
    if (root === 'dns-server' && args[1]) { pool.dnsServer = args[1]; return; }
    if (root === 'domain-name' && args[1]) { pool.domain = args[1]; return; }
    if (root === 'lease' && args[1]) { pool.lease = args[1]; return; }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleAclConfig = () => {
    if (cmd === 'exit') { newState.mode = 'global_config'; newState.currentAcl = null; return; }
    if (cmd === 'end') { newState.mode = 'privileged_exec'; newState.currentAcl = null; return; }
    // mock acl adding
    if (root === 'permit' || root === 'deny') {
      const acl = newState.config.acls[newState.currentAcl!];
      acl.push({ action: root as 'permit' | 'deny', protocol: args[1], source: args[2], sourceWild: args[3], dest: args[4] || 'any', destWild: args[5] || 'any', port: null, log: false });
      return;
    }

    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleShowRun = () => {
    const c = newState.config;
    let out = `Building configuration...\n\n`;
    out += `Current configuration : 1234 bytes\n!\n`;
    out += `version 15.6\nservice timestamps debug datetime msec\nservice timestamps log datetime msec\n`;
    if (c.passwordEncryption) out += `service password-encryption\n`;
    out += `!\nhostname ${c.hostname}\n!\n`;
    if (c.domainLookupDisabled) out += `no ip domain-lookup\n`;
    if (c.domainName) out += `ip domain-name ${c.domainName}\n`;
    if (c.enableSecret) out += `enable secret ${c.enableSecretValue}\n`;
    if (c.username) out += `username ${c.username} secret ${c.userSecret}\n`;
    if (c.ipv6RoutingEnabled) out += `ipv6 unicast-routing\n`;
    
    out += `!\n`;
    for (const [name, iface] of Object.entries(c.interfaces)) {
      out += `interface ${name}\n`;
      if (iface.description) out += ` description ${iface.description}\n`;
      if (iface.ip) {
        out += ` ip address ${iface.ip} ${iface.mask}\n`;
      } else {
        out += ` no ip address\n`;
      }
      if (iface.shutdown) out += ` shutdown\n`;
      out += `!\n`;
    }
    
    out += `!\nline con 0\nline vty 0 4\nline vty 5 15\n!\nend\n`;
    setResult(out);
  };

  const handlePrivilegedExec = () => {
    if (cmd === 'configure terminal' || cmd === 'conf t') {
      newState.mode = 'global_config';
      return;
    }
    if (cmd === 'show running-config' || cmd === 'sh run') {
      handleShowRun();
      return;
    }
    if (cmd === 'show startup-config') {
      setResult('startup-config is not present');
      return;
    }
    if (cmd === 'show ip interface brief' || cmd === 'sh ip int br') {
      let out = `Interface              IP-Address      OK? Method Status                Protocol\n`;
      for (const [name, iface] of Object.entries(newState.config.interfaces)) {
        const ip = iface.ip || 'unassigned';
        const status = iface.shutdown ? 'administratively down' : 'up';
        const proto = iface.shutdown ? 'down' : 'up';
        out += `${name.padEnd(22)} ${ip.padEnd(15)} YES manual ${status.padEnd(21)} ${proto}\n`;
      }
      setResult(out);
      return;
    }
    if (cmd === 'show ip route') {
       setResult(`Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP\n       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area \nGateway of last resort is not set\n\n      10.0.0.0/8 is variably subnetted, 2 subnets, 2 masks\nC        10.1.1.0/24 is directly connected, GigabitEthernet0/0/0\nL        10.1.1.1/32 is directly connected, GigabitEthernet0/0/0\n`);
       return;
    }
    if (cmd === 'show ip ospf neighbor') { setResult('Neighbor ID     Pri   State           Dead Time   Address         Interface\n192.168.1.2       1   FULL/BDR        00:00:32    10.1.1.2        GigabitEthernet0/0/0\n'); return; }
    if (cmd === 'show vlan brief') { setResult('VLAN Name                             Status    Ports\n---- -------------------------------- --------- -------------------------------\n1    default                          active    Gi0/0/0, Gi0/0/1\n'); return; }
    if (cmd === 'show spanning-tree') { setResult('VLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    32768\n             Address     0001.0001.0001\n             This bridge is the root\n'); return; }
    if (cmd === 'show interfaces') { setResult('GigabitEthernet0/0/0 is up, line protocol is up\n  Hardware is Gigabit Ethernet, address is 0001.0001.0001 (bia 0001.0001.0001)\n'); return; }
    if (cmd === 'show ip nat translations') { setResult('Pro Inside global      Inside local       Outside local      Outside global\n'); return; }
    if (cmd === 'show access-lists') { setResult('Standard IP access list 1\n    10 permit 192.168.1.0, wildcard bits 0.0.0.255\n'); return; }
    if (cmd === 'show ip dhcp binding') { setResult('IP address       Client-ID/              Lease expiration        Type\n                 Hardware address/\n                 User name\n192.168.1.10     0100.5056.c000.08       Mar 01 1993 12:00 AM    Automatic\n'); return; }
    if (cmd === 'show cdp neighbors') { setResult('Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge\n                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone, \n                  D - Remote, C - CVTA, M - Two-port Mac Relay\n\nDevice ID        Local Intrfce     Holdtme    Capability  Platform  Port ID\nSwitch           Gig 0/0/0         120             S I    3560      Gig 0/1\n'); return; }
    if (cmd === 'show ip protocols') { setResult('Routing Protocol is "ospf 1"\n  Outgoing update filter list for all interfaces is not set\n'); return; }
    if (cmd === 'show version') { setResult('Cisco IOS Software, C1900 Software (C1900-UNIVERSALK9-M), Version 15.6(3)M2\nROM: System Bootstrap, Version 15.0(1r)M16\nRouter uptime is 1 hour, 2 minutes\n'); return; }
    if (cmd === 'copy running-config startup-config' || cmd === 'write memory' || cmd === 'wr') {
      setResult('Destination filename [startup-config]? \nBuilding configuration...\n[OK]');
      return;
    }
    if (cmd === 'reload') { setResult('Proceed with reload? [confirm]\n'); return; }
    if (cmd === 'disable' || cmd === 'exit') {
      newState.mode = 'user_exec';
      return;
    }
    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  const handleUserExec = () => {
    if (cmd === 'enable' || cmd === 'en') {
      newState.mode = 'privileged_exec';
      return;
    }
    if (cmd === '?') {
      setResult(`Exec commands:\n  enable  Turn on privileged commands\n  ping    Send echo messages\n  traceroute Trace route to destination\n`);
      return;
    }
    if (root === 'ping' && args[1]) {
      setResult(`Type escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${args[1]}, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms`);
      return;
    }
    if (root === 'traceroute' && args[1]) {
      setResult(`Type escape sequence to abort.\nTracing the route to ${args[1]}\n  1 10.0.0.1 1 msec 1 msec 1 msec\n  2 ${args[1]} 2 msec 2 msec 2 msec`);
      return;
    }
    setResult(`% Invalid input detected at '^' marker.`, true);
  };

  switch (newState.mode) {
    case 'user_exec': handleUserExec(); break;
    case 'privileged_exec': handlePrivilegedExec(); break;
    case 'global_config': handleGlobalConfig(); break;
    case 'if_config': handleIfConfig(); break;
    case 'line_config': handleLineConfig(); break;
    case 'router_ospf': handleRouterOspf(); break;
    case 'vlan_config': handleVlanConfig(); break;
    case 'dhcp_pool': handleDhcpPool(); break;
    case 'acl_config': handleAclConfig(); break;
    default:
      if (cmd === 'exit') { newState.mode = 'global_config'; }
      else if (cmd === 'end') { newState.mode = 'privileged_exec'; }
      else { setResult(`% Command not implemented in this mode.`, true); }
  }

  return { output, isError, newState };
}
