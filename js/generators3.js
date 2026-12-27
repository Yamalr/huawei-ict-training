/* Générateurs avancés : centres de données, BGP, IS-IS, multicast, pare-feu. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffleIdx = n => Array.from({length: n}, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  function mcq(t, q, good, wrongs, e) {
    const opts = [String(good)];
    for (const w of wrongs) { const s = String(w); if (w !== undefined && !opts.includes(s) && opts.length < 4) opts.push(s); }
    const order = shuffleIdx(opts.length);
    return {t, q, o: order.map(i => opts[i]), a: [order.indexOf(0)], e, gen: true};
  }
  const hex = n => n.toString(16).padStart(2, "0").toUpperCase();
  const gcd = (a, b) => b ? gcd(b, a % b) : a;

  const G3 = {
    vxlanMtu() {
      const m = pick([1500, 1500, 1400, 1450, 9000, 8950]);
      return mcq("DCN", `Servers send IP packets of up to ${m} bytes (no VLAN tag inside the VXLAN segment). What is the minimum IP MTU of the underlay links to avoid fragmentation?`,
        m + 50, [m + 8, m + 36, m + 54, m],
        `Paquet IP du serveur ${m} + Ethernet interne 14 + VXLAN 8 + UDP 8 + IP externe 20 = ${m + 50} octets.`);
    },
    oversub() {
      const n = pick([24, 32, 40, 48]), s = pick([10, 25]), u = pick([2, 4, 6, 8]), up = pick([40, 100]);
      const down = n * s, top = u * up, g = gcd(down, top);
      const good = `${down / g}:${top / g}`;
      return mcq("DCN", `A leaf has ${n} × ${s} Gbit/s server ports and ${u} × ${up} Gbit/s uplinks to the spines. What is its oversubscription ratio?`,
        good, [`${top / g}:${down / g}`, `${n}:${u}`, `${Math.max(1, Math.round(down / top) + 1)}:1`, `${s}:${up}`],
        `${down} Gbit/s vers les serveurs / ${top} Gbit/s vers les spines = ${good}.`);
    },
    fabricLinks() {
      const sp = R(2, 8), lf = R(6, 48), k = pick([1, 1, 2]);
      return mcq("DCN", `A spine-leaf fabric has ${sp} spines and ${lf} leaves. Each leaf has ${k} link(s) to each spine. How many fabric links are there?`,
        sp * lf * k, [sp + lf, sp * lf * k * 2, (sp + lf) * k, lf * (lf - 1) / 2, sp * lf * k + sp, sp * lf],
        `Liens = spines × leafs × liens par paire = ${sp} × ${lf} × ${k} = ${sp * lf * k}. Le nombre de chemins ECMP entre deux leafs vaut ${sp * k}.`);
    },
    bgpBest() {
      const steps = [
        ["LOCAL_PREF", () => { const a = R(110, 300), b = R(50, 100); return [`LOCAL_PREF ${a}`, `LOCAL_PREF ${b}`, "la LOCAL_PREF la plus haute gagne"]; }],
        ["AS_PATH", () => { const a = R(1, 2), b = a + R(1, 3); return [`AS_PATH length ${a}`, `AS_PATH length ${b}`, "l'AS_PATH le plus court gagne (LOCAL_PREF égales)"]; }],
        ["ORIGIN", () => pick([["ORIGIN IGP", "ORIGIN Incomplete", "IGP passe avant EGP puis Incomplete"], ["ORIGIN EGP", "ORIGIN Incomplete", "IGP passe avant EGP puis Incomplete"]])],
        ["MED", () => { const a = R(0, 50), b = a + R(10, 100); return [`MED ${a}`, `MED ${b}`, "le MED le plus petit gagne (même AS voisin, attributs précédents égaux)"]; }],
        ["EBGP", () => ["learned from EBGP", "learned from IBGP", "EBGP passe avant IBGP"]],
        ["IGP", () => { const a = R(2, 20), b = a + R(5, 40); return [`IGP cost ${a} to the next hop`, `IGP cost ${b} to the next hop`, "le coût IGP vers le saut suivant le plus faible gagne"]; }]];
      const [name, f] = pick(steps), [win, lose, why] = f(), swap = Math.random() < .5;
      const A = swap ? lose : win, B = swap ? win : lose;
      return mcq("Advanced Routing", `Two BGP routes to the same prefix are equal in every attribute checked before ${name}. Route A: ${A}. Route B: ${B}. Which one is selected?`,
        swap ? "Route B" : "Route A", [swap ? "Route A" : "Route B", "Both, load balanced by default", "Neither, the prefix is dropped"],
        `La route retenue est celle dont le critère est meilleur : ${why}.`);
    },
    isisNet() {
      const area = `49.${String(R(1, 99)).padStart(4, "0")}`, sys = `${String(R(0, 9999)).padStart(4, "0")}.${String(R(0, 9999)).padStart(4, "0")}.${String(R(1, 9999)).padStart(4, "0")}`;
      const net = `${area}.${sys}.00`, ask = pick(["area", "system"]);
      return ask === "area"
        ? mcq("Advanced Routing", `What is the IS-IS area ID in the NET ${net}?`, area, [sys, `${area}.${sys}`, "00"], `NET = aire (${area}) . identifiant système sur 6 octets (${sys}) . NSEL 00.`)
        : mcq("Advanced Routing", `What is the IS-IS system ID in the NET ${net}?`, sys, [area, `${sys}.00`, `${area}.${sys.slice(0, 9)}`], `L'identifiant système fait toujours 6 octets, juste avant le NSEL : ${sys}.`);
    },
    mcastMac() {
      const a = R(224, 239), b = R(0, 255), c = R(0, 255), d = R(0, 255);
      const mac = `01-00-5E-${hex(b & 127)}-${hex(c)}-${hex(d)}`;
      return mcq("Advanced Routing", `Which MAC address does the multicast group ${a}.${b}.${c}.${d} map to?`,
        mac, [`01-00-5E-${hex(b | 128)}-${hex(c)}-${hex(d)}`, `01-00-5E-${hex(c)}-${hex(b & 127)}-${hex(d)}`, `FF-FF-FF-${hex(b)}-${hex(c)}-${hex(d)}`, `01-80-C2-${hex(b & 127)}-${hex(c)}-${hex(d)}`],
        `01-00-5E puis les 23 bits de poids faible : le bit de poids fort du 2e octet (${b}) est ignoré, d'où ${hex(b & 127)}.`);
    },
    mcastOverlap() {
      const a = R(224, 238), b = R(0, 127), c = R(0, 255), d = R(1, 255), a2 = a + 1;
      const good = `${a2}.${b + 128}.${c}.${d}`;
      return mcq("Advanced Routing", `Which multicast group shares the same MAC address as ${a}.${b}.${c}.${d}?`,
        good, [`${a}.${b}.${(c + 1) % 256}.${d}`, `${a}.${b}.${c}.${(d + 1) % 256}`, `${a}.${(b + 1) % 128}.${c}.${d}`],
        "Seuls les 23 derniers bits comptent : le premier octet et le bit de poids fort du 2e octet peuvent changer sans changer l'adresse MAC (32 groupes par MAC).");
    },
    fwDirection() {
      const z = [["local", 100], ["trust", 85], ["dmz", 50], ["untrust", 5]];
      let i = R(1, 3), j = R(1, 3); while (j === i) j = R(1, 3);
      const [s, ls] = z[i], [d, ld] = z[j], good = ls > ld ? "Outbound" : "Inbound";
      return mcq("Security", `On a Huawei firewall, traffic goes from the ${s} zone (level ${ls}) to the ${d} zone (level ${ld}). What is this direction called?`,
        good, [good === "Outbound" ? "Inbound" : "Outbound", "Local", "Bidirectional"],
        "D'une zone de niveau élevé vers une zone de niveau plus bas : outbound ; dans l'autre sens : inbound.");
    },
    ipsecProto() {
      const items = [["ESP", "IP protocol 50"], ["AH", "IP protocol 51"], ["IKE", "UDP 500"], ["IKE with NAT traversal", "UDP 4500"], ["LDP sessions", "TCP 646"], ["BGP", "TCP 179"], ["VXLAN", "UDP 4789"], ["OSPF", "IP protocol 89"], ["VRRP", "IP protocol 112"]];
      const k = R(0, items.length - 1), [n, g] = items[k];
      return mcq(k < 4 ? "Security" : "Advanced Routing", `Which protocol or port does ${n} use?`, g, items.filter((_, x) => x !== k).map(x => x[1]).sort(() => Math.random() - .5), `${n} : ${g}.`);
    }
  };
  Object.assign(window.GENERATORS, G3);
  window.GEN_LIST.push(
    ["vxlanMtu", "MTU de l'underlay VXLAN", "DCN"], ["oversub", "Taux de sursouscription", "DCN"], ["fabricLinks", "Liens d'une fabrique spine-leaf", "DCN"],
    ["bgpBest", "Meilleure route BGP", "Advanced Routing"], ["isisNet", "Lire un NET IS-IS", "Advanced Routing"], ["mcastMac", "Adresse MAC multicast", "Advanced Routing"],
    ["mcastOverlap", "Groupes multicast sur la même MAC", "Advanced Routing"], ["fwDirection", "Sens du trafic entre zones", "Security"], ["ipsecProto", "Protocoles et ports", "Security"]);
})();
