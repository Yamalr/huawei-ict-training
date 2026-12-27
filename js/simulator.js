/* Simulateur VRP simplifié : vues, invites, configuration en mémoire, display, missions vérifiées. */
(function () {
  const IFN = s => {
    const m = s.replace(/\s+/g, "").match(/^(gigabitethernet|gi|ge|g)(\d+\/\d+\/\d+(\.\d+)?)$/i); if (m) return "GigabitEthernet" + m[2];
    const v = s.replace(/\s+/g, "").match(/^vlanif(\d+)$/i); if (v) return "Vlanif" + v[1];
    const l = s.replace(/\s+/g, "").match(/^loopback(\d+)$/i); if (l) return "LoopBack" + l[1];
    const e = s.replace(/\s+/g, "").match(/^eth-trunk(\d+)$/i); if (e) return "Eth-Trunk" + e[1];
    return null;
  };
  const ALLOW = {
    user: ["system-view", "display", "save", "ping", "tracert", "reboot", "dir", "quit", "return", "reset"],
    system: ["sysname", "vlan", "interface", "ospf", "aaa", "user-interface", "ip", "stp", "dhcp", "acl", "lldp", "ipv6", "stelnet", "telnet", "rsa", "ssh", "nat", "info-center", "clock", "ntp-service", "snmp-agent", "lacp", "undo", "display", "quit", "return", "save", "rip", "port-group"],
    interface: ["ip", "port", "undo", "shutdown", "description", "stp", "dot1q", "arp", "vrrp", "ospf", "dhcp", "nat", "traffic-filter", "ipv6", "trunkport", "mode", "eth-trunk", "port-security", "port-isolate", "max", "display", "quit", "return", "ospfv3"],
    vlan: ["description", "name", "undo", "display", "quit", "return"],
    ospf: ["area", "silent-interface", "default-route-advertise", "import-route", "bandwidth-reference", "undo", "display", "quit", "return"],
    area: ["network", "stub", "nssa", "authentication-mode", "abr-summary", "undo", "display", "quit", "return"],
    aaa: ["local-user", "undo", "display", "quit", "return"],
    ui: ["authentication-mode", "protocol", "user", "set", "acl", "idle-timeout", "undo", "display", "quit", "return"],
    pool: ["network", "gateway-list", "dns-list", "excluded-ip-address", "lease", "undo", "display", "quit", "return"],
    acl: ["rule", "undo", "display", "quit", "return"]
  };
  function newSim() { return {host: "Huawei", stack: [], cfg: {global: [], sections: []}, saved: false}; }
  const findSec = (s, head) => s.cfg.sections.find(x => x.head === head);
  function enter(s, type, head, parent) {
    let sec = parent ? parent.children.find(c => c.head === head) : findSec(s, head);
    if (!sec) { sec = {head, lines: [], children: []}; (parent ? parent.children : s.cfg.sections).push(sec); }
    s.stack.push({type, sec, head});
  }
  function prompt(s) {
    if (!s.stack.length) return `<${s.host}>`;
    const top = s.stack[s.stack.length - 1], t = top.type, h = top.head;
    const label = t === "system" ? "" : t === "interface" ? "-" + h.replace("interface ", "")
      : t === "vlan" ? "-" + h.replace(" ", "") : t === "ospf" ? "-ospf-" + h.split(" ")[1] : t === "area" ? `-ospf-${s.stack[s.stack.length - 2].head.split(" ")[1]}-area-0.0.0.${h.split(" ")[1]}`
      : t === "aaa" ? "-aaa" : t === "ui" ? "-ui-vty0-4" : t === "pool" ? "-ip-pool-" + h.split(" ")[2] : t === "acl" ? (+h.split(" ").pop() >= 3000 ? "-acl-adv-" : "-acl-basic-") + h.split(" ").pop() : "";
    return `[${s.host}${label}]`;
  }
  function render(s) {
    const out = ["#", ` sysname ${s.host}`, "#"];
    s.cfg.global.forEach(l => out.push(l)); if (s.cfg.global.length) out.push("#");
    const sec = (x, ind) => { out.push(ind + x.head); x.lines.forEach(l => out.push(ind + " " + l)); x.children.forEach(c => sec(c, ind + " ")); };
    s.cfg.sections.forEach(x => { sec(x, ""); out.push("#"); });
    out.push("return"); return out.join("\n");
  }
  function addLine(arr, line) { const key = line.split(" ").slice(0, 2).join(" "); const repl = ["port link-type", "port default", "ip address", "stp mode", "port trunk pvid", "description"];
    if (repl.some(r => line.startsWith(r))) { const i = arr.findIndex(l => l.startsWith(key)); if (i >= 0) { arr[i] = line; return; } }
    if (!arr.includes(line)) arr.push(line); }
  function undo(arr, rest) { const i = arr.findIndex(l => l.startsWith(rest)); if (i >= 0) { arr.splice(i, 1); return true; } return false; }

  function exec(s, raw) {
    const line = raw.trim().replace(/\s+/g, " "); if (!line) return "";
    const w = line.split(" "), c = w[0].toLowerCase(), top = s.stack[s.stack.length - 1], view = top ? top.type : "user";
    if (line === "?") return "Commandes de cette vue : " + ALLOW[view].join(", ");
    if (!ALLOW[view].includes(c)) return `Error: Unrecognized command found at '^' position.`;
    if (c === "return") { s.stack = []; return ""; }
    if (c === "quit") { if (s.stack.length) s.stack.pop(); return s.stack.length || view !== "user" ? "" : "(déconnexion simulée)"; }
    if (c === "save") { s.saved = true; return "The current configuration will be written to the device. Are you sure to continue? (y/n)[n]:y\nSave the configuration successfully."; }
    if (c === "display") {
      const what = w.slice(1).join(" ");
      if (/^cu/.test(w[1] || "")) return render(s);
      if (w[1] === "this") { if (!top || top.type === "system") return render(s); const x = top.sec; return ["#", x.head, ...x.lines.map(l => " " + l), "#", "return"].join("\n"); }
      if (/^vlan/.test(what)) { const ids = new Set(["1"]); s.cfg.global.filter(l => l.startsWith("vlan batch")).forEach(l => l.replace("vlan batch ", "").replace(/(\d+) to (\d+)/g, (m, a, b) => { const r = []; for (let i = +a; i <= +b; i++) r.push(i); return r.join(" "); }).split(" ").forEach(v => ids.add(v)));
        s.cfg.sections.filter(x => /^vlan \d+$/.test(x.head)).forEach(x => ids.add(x.head.split(" ")[1]));
        return "VID  Status  Ports\n" + [...ids].sort((a, b) => a - b).map(v => `${v.padEnd(5)}enable  ${s.cfg.sections.filter(x => x.head.startsWith("interface") && (x.lines.includes("port default vlan " + v) || x.lines.some(l => l.startsWith("port trunk allow-pass vlan") && (l.split(" ").includes(v) || l.endsWith(" all"))))).map(x => x.head.replace("interface GigabitEthernet", "GE")).join(" ")}`).join("\n"); }
      if (/^ip int/.test(what)) return "Interface                         IP Address/Mask      Physical   Protocol\n" + s.cfg.sections.filter(x => x.head.startsWith("interface")).map(x => { const ip = x.lines.find(l => l.startsWith("ip address")); const down = x.lines.includes("shutdown");
        if (!ip) return null; const p = ip.split(" "); const mask = p[3].includes(".") ? p[3].split(".").reduce((n, o) => n + (+o).toString(2).split("1").length - 1, 0) : p[3];
        return `${x.head.replace("interface ", "").padEnd(34)}${(p[2] + "/" + mask).padEnd(21)}${down ? "*down" : "up"}         ${down ? "down" : "up"}`; }).filter(Boolean).join("\n");
      return "(Cet affichage n'est pas simulé ici. Essayez : display current-configuration, display this, display vlan, display ip interface brief.)";
    }
    if (view === "user") { if (c === "system-view") { s.stack.push({type: "system", sec: null, head: ""}); return "Enter system view, return user view with return command."; }
      if (c === "ping" || c === "tracert") return "(Le simulateur ne transmet pas de paquets : vérifiez votre configuration avec display.)";
      if (c === "reboot") { if (!s.saved) { s.cfg = {global: [], sections: []}; s.host = "Huawei"; return "Redémarrage sans enregistrement : configuration perdue."; } return "Redémarrage : la configuration enregistrée est conservée."; }
      if (c === "reset") { s.cfg = {global: [], sections: []}; s.host = "Huawei"; s.saved = false; return "Configuration effacée."; }
      return "Info: commande acceptée."; }
    if (c === "undo") { const rest = w.slice(1).join(" ");
      if (view === "system") { if (w[1] === "sysname") { s.host = "Huawei"; return ""; }
        const i = s.cfg.sections.findIndex(x => x.head === rest || (IFN(w.slice(2).join("")) && x.head === "interface " + IFN(w.slice(2).join("")))); if (i >= 0) { s.cfg.sections.splice(i, 1); return ""; }
        return undo(s.cfg.global, rest) ? "" : "Error: The configuration does not exist."; }
      if (rest === "shutdown") { undo(top.sec.lines, "shutdown"); return ""; }
      return undo(top.sec.lines, rest) ? "" : "Error: The configuration does not exist."; }
    if (view === "system") {
      if (c === "sysname") { if (!w[1]) return "Error: Incomplete command."; s.host = w[1]; return ""; }
      if (c === "interface") { const n = IFN(w.slice(1).join(" ")); if (!n) return "Error: Wrong parameter found at '^' position."; enter(s, "interface", "interface " + n); return ""; }
      if (c === "vlan" && w[1] === "batch") { addLine(s.cfg.global, line); return ""; }
      if (c === "vlan" && /^\d+$/.test(w[1] || "")) { if (+w[1] < 1 || +w[1] > 4094) return "Error: Wrong parameter found at '^' position."; enter(s, "vlan", "vlan " + w[1]); return ""; }
      if (c === "ospf") { const id = /^\d+$/.test(w[1] || "") ? w[1] : "1"; const head = `ospf ${id}${w.includes("router-id") ? " router-id " + w[w.indexOf("router-id") + 1] : ""}`;
        const ex = s.cfg.sections.find(x => x.head.startsWith(`ospf ${id}`)); if (ex) { if (head.length > ex.head.length) ex.head = head; s.stack.push({type: "ospf", sec: ex, head: ex.head}); } else enter(s, "ospf", head); return ""; }
      if (c === "aaa") { enter(s, "aaa", "aaa"); return ""; }
      if (c === "user-interface") { enter(s, "ui", "user-interface vty 0 4"); return ""; }
      if (c === "ip" && w[1] === "pool" && w[2]) { enter(s, "pool", `ip pool ${w[2]}`); return ""; }
      if (c === "acl") { const n = w[w.length - 1]; if (!/^\d{4}$/.test(n)) return "Error: Wrong parameter found at '^' position."; enter(s, "acl", `acl number ${n}`); return ""; }
      addLine(s.cfg.global, line); return "";
    }
    if (view === "ospf" && c === "area") { enter(s, "area", "area 0.0.0." + (w[1] || "0").replace("0.0.0.", ""), top.sec); return ""; }
    if (view === "interface" && c === "port" && w[1] === "link-type" && !["access", "trunk", "hybrid"].includes(w[2])) return "Error: Wrong parameter found at '^' position.";
    if (view === "interface" && c === "port" && w[1] === "default" && !top.sec.lines.includes("port link-type access")) return "Error: Please configure the port as an access port first (port link-type access).";
    if (view === "interface" && c === "port" && w[1] === "trunk" && !top.sec.lines.includes("port link-type trunk")) return "Error: Please configure the port as a trunk port first (port link-type trunk).";
    if (view === "interface" && c === "ip" && w[1] === "address" && !/^\d+\.\d+\.\d+\.\d+$/.test(w[2] || "")) return "Error: Wrong parameter found at '^' position.";
    addLine(top.sec.lines, line); return "";
  }

  // Missions : la vérification lit la configuration simulée.
  const has = (s, head, line) => { const sec = s.cfg.sections.find(x => x.head === head); return !!sec && (!line || sec.lines.includes(line)); };
  const vlanExists = (s, v) => s.cfg.sections.some(x => x.head === "vlan " + v) || s.cfg.global.some(l => l.startsWith("vlan batch") && (l.split(" ").includes(String(v)) || /(\d+) to (\d+)/.test(l) && (() => { const m = l.match(/(\d+) to (\d+)/); return v >= +m[1] && v <= +m[2]; })()));
  window.SIM_MISSIONS = [
    {title: "Nom et VLAN", task: "Nommez l'équipement SW1, créez les VLAN 10 et 20, enregistrez.", check: s => [[s.host === "SW1", "Nom SW1"], [vlanExists(s, 10) && vlanExists(s, 20), "VLAN 10 et 20 créés"], [s.saved, "Configuration enregistrée"]]},
    {title: "Port access", task: "Mettez GigabitEthernet0/0/1 en access dans le VLAN 10 et déclarez-le port de bordure.", check: s => [[vlanExists(s, 10), "VLAN 10 existe"], [has(s, "interface GigabitEthernet0/0/1", "port link-type access"), "GE0/0/1 en access"], [has(s, "interface GigabitEthernet0/0/1", "port default vlan 10"), "GE0/0/1 dans le VLAN 10"], [has(s, "interface GigabitEthernet0/0/1", "stp edged-port enable"), "Port de bordure"]]},
    {title: "Trunk", task: "Faites de GigabitEthernet0/0/24 un trunk qui autorise les VLAN 10 et 20.", check: s => [[has(s, "interface GigabitEthernet0/0/24", "port link-type trunk"), "GE0/0/24 en trunk"], [has(s, "interface GigabitEthernet0/0/24") && s.cfg.sections.find(x => x.head === "interface GigabitEthernet0/0/24").lines.some(l => /^port trunk allow-pass vlan( \d+)*( 10)( \d+)*/.test(l) && l.split(" ").includes("20")), "VLAN 10 et 20 autorisés"]]},
    {title: "Passerelles Vlanif", task: "Créez Vlanif10 (192.168.10.254/24) et Vlanif20 (192.168.20.254/24).", check: s => [[has(s, "interface Vlanif10", "ip address 192.168.10.254 24") || has(s, "interface Vlanif10", "ip address 192.168.10.254 255.255.255.0"), "Vlanif10 adressée"], [has(s, "interface Vlanif20", "ip address 192.168.20.254 24") || has(s, "interface Vlanif20", "ip address 192.168.20.254 255.255.255.0"), "Vlanif20 adressée"]]},
    {title: "DHCP par interface", task: "Activez DHCP et faites distribuer les adresses du VLAN 10 par Vlanif10, avec le DNS 8.8.8.8.", check: s => [[s.cfg.global.includes("dhcp enable"), "dhcp enable"], [has(s, "interface Vlanif10", "dhcp select interface"), "dhcp select interface sur Vlanif10"], [has(s, "interface Vlanif10", "dhcp server dns-list 8.8.8.8"), "DNS 8.8.8.8"]]},
    {title: "OSPF", task: "Lancez OSPF 1 avec le Router ID 1.1.1.1 et annoncez 192.168.10.0/24 et 10.1.12.0/24 dans l'aire 0.", check: s => { const o = s.cfg.sections.find(x => x.head === "ospf 1 router-id 1.1.1.1"), a = o && o.children.find(c => c.head === "area 0.0.0.0");
      return [[!!o, "ospf 1 router-id 1.1.1.1"], [!!a, "Aire 0"], [!!a && a.lines.includes("network 192.168.10.0 0.0.0.255"), "Réseau 192.168.10.0/24"], [!!a && a.lines.includes("network 10.1.12.0 0.0.0.255"), "Réseau 10.1.12.0/24"]]; }},
    {title: "Accès SSH", task: "Créez l'utilisateur local admin (mot de passe chiffré, niveau 15, service SSH), activez le serveur SSH et n'autorisez que SSH en AAA sur les VTY.", check: s => { const a = s.cfg.sections.find(x => x.head === "aaa"), u = s.cfg.sections.find(x => x.head === "user-interface vty 0 4");
      return [[!!a && a.lines.some(l => /^local-user admin password irreversible-cipher \S+/.test(l)), "Utilisateur admin avec mot de passe"], [!!a && a.lines.includes("local-user admin privilege level 15"), "Niveau 15"], [!!a && a.lines.includes("local-user admin service-type ssh"), "Service SSH"], [s.cfg.global.includes("stelnet server enable"), "stelnet server enable"], [!!u && u.lines.includes("authentication-mode aaa"), "VTY en AAA"], [!!u && u.lines.includes("protocol inbound ssh"), "SSH seulement"]]; }},
    {title: "ACL et Easy IP", task: "Créez l'ACL 2000 qui autorise 192.168.0.0/16, puis activez Easy IP sur GigabitEthernet0/0/2 et une route par défaut vers 202.1.1.1.", check: s => { const a = s.cfg.sections.find(x => x.head === "acl number 2000");
      return [[!!a && a.lines.some(l => /^rule( \d+)? permit source 192\.168\.0\.0 0\.0\.255\.255$/.test(l)), "Règle de l'ACL 2000"], [has(s, "interface GigabitEthernet0/0/2", "nat outbound 2000"), "nat outbound 2000 sur GE0/0/2"], [s.cfg.global.some(l => /^ip route-static 0\.0\.0\.0 (0|0\.0\.0\.0) 202\.1\.1\.1$/.test(l)), "Route par défaut"]]; }}
  ];
  window.VRPSim = {newSim, exec, prompt, render};
})();
