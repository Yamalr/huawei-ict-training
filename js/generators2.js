/* Générateurs avancés : VLSM, ACL, OSPF, table MAC, NAT, EUI-64, VRRP, DHCP. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const ipToInt = s => s.split(".").reduce((n, o) => n * 256 + (+o), 0);
  const intToIp = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join(".");
  const shuffleIdx = n => Array.from({length: n}, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  function mcq(t, q, good, wrongs, e) {
    const opts = [String(good)];
    for (const w of wrongs) { const s = String(w); if (w !== undefined && !opts.includes(s) && opts.length < 4) opts.push(s); }
    const order = shuffleIdx(opts.length);
    return {t, q, o: order.map(i => opts[i]), a: [order.indexOf(0)], e, gen: true};
  }
  // Vérifie une correspondance avec masque générique (0 = bit vérifié), y compris non contigu.
  const wmatch = (ip, base, wild) => { for (let i = 0; i < 4; i++) { const a = ip[i], b = base[i], w = wild[i]; if (((a ^ b) & (~w & 255)) !== 0) return false; } return true; };
  const oct = s => s.split(".").map(Number);

  const G2 = {
    vlsm() {
      const base = `192.168.${R(1, 250)}.0`, b = ipToInt(base);
      const depts = [["Production", R(65, 120)], ["Bureaux", R(30, 60)], ["Direction", R(10, 28)], ["Liaison WAN", 2]];
      let cur = b; const plan = depts.map(([n, h]) => { let p = 30; while (2 ** (32 - p) - 2 < h) p--; const net = cur; cur += 2 ** (32 - p); return {n, h, p, net}; });
      const k = R(0, 3), x = plan[k];
      const good = `${intToIp(x.net)}/${x.p}`;
      return mcq("IPv4", `Network ${base}/24 is split with VLSM, largest need first, in this order: ${depts.map(d => `${d[0]} (${d[1]} hosts)`).join(", ")}. Which subnet does ${x.n} get?`,
        good, [`${intToIp(x.net)}/${x.p + 1}`, `${intToIp(x.net + 2 ** (32 - x.p))}/${x.p}`, `${intToIp(x.net)}/${x.p - 1}`, `${intToIp(b)}/${x.p}`],
        `Plan : ${plan.map(p => `${p.n} ${intToIp(p.net)}/${p.p}`).join(" ; ")}. On attribue d'abord le plus grand besoin, chaque bloc commence à la fin du précédent.`);
    },
    aclMatch() {
      const n3 = R(1, 250), src = [10, R(0, 255), n3, R(1, 254)];
      const rules = [
        {id: 5, act: pick(["permit", "deny"]), base: `10.${src[1]}.${n3}.${src[3]}`, w: "0.0.0.0"},
        {id: 10, act: pick(["permit", "deny"]), base: `10.${src[1]}.${n3}.0`, w: "0.0.0.255"},
        {id: 15, act: pick(["permit", "deny"]), base: `10.${src[1]}.0.0`, w: "0.0.255.255"}];
      if (Math.random() < 0.5) rules[0].base = `10.${src[1]}.${n3}.${(src[3] + R(1, 50)) % 254 + 1}`;
      if (Math.random() < 0.3) rules[1].base = `10.${src[1]}.${(n3 + 1) % 255}.0`;
      if (Math.random() < 0.2) rules[2].base = `10.${(src[1] + 1) % 255}.0.0`;
      const hit = rules.find(r => wmatch(src, oct(r.base), oct(r.w)));
      const good = hit ? `Rule ${hit.id}: ${hit.act}` : "No rule matches: the packet is permitted";
      return mcq("Services", `ACL 2000 is applied with traffic-filter inbound: ${rules.map(r => `rule ${r.id} ${r.act} source ${r.base} ${r.w}`).join("; ")}. A packet arrives from ${src.join(".")}. What happens?`,
        good, rules.map(r => `Rule ${r.id}: ${r.act}`).concat(["No rule matches: the packet is permitted", "No rule matches: the packet is denied"]),
        "Les règles sont lues dans l'ordre croissant ; la première qui correspond s'applique. Avec traffic-filter, un paquet sans correspondance est autorisé.");
    },
    wildcardOdd() {
      const third = R(0, 255), last = R(1, 254), odd = Math.random() < 0.5;
      const base = `192.168.${third}.${odd ? 1 : 0}`, ip = `192.168.${third}.${last}`, ok = wmatch(oct(ip), oct(base), [0, 0, 0, 254]);
      return mcq("Services", `Does ${ip} match "rule permit source ${base} 0.0.0.254"?`, ok ? "Yes" : "No", ok ? ["No", "Only if the rule is first", "The wildcard is invalid"] : ["Yes", "Only if the rule is first", "The wildcard is invalid"],
        `Le masque 0.0.0.254 ne vérifie que le dernier bit : la règle couvre les adresses ${odd ? "impaires" : "paires"} de 192.168.${third}.0/24 ; ${last} est ${last % 2 ? "impair" : "pair"}.`);
    },
    drElection() {
      const rs = ["R1", "R2", "R3", "R4"].map((n, i) => ({n, pri: pick([0, 1, 1, 1, 10, 100]), id: `${i + 1}.${i + 1}.${i + 1}.${i + 1}`}));
      rs.forEach(r => r.id = pick(["1.1.1.1", "2.2.2.2", "3.3.3.3", "4.4.4.4", "5.5.5.5", "6.6.6.6"]));
      const uniq = new Set(rs.map(r => r.id)); if (uniq.size < 4) rs.forEach((r, i) => r.id = `${i + 1}0.0.0.${R(1, 9)}`);
      const el = rs.filter(r => r.pri > 0).sort((a, b) => b.pri - a.pri || (ipToInt(b.id) - ipToInt(a.id)));
      const good = el.length ? `${el[0].n} is DR${el[1] ? `, ${el[1].n} is BDR` : ", no BDR"}` : "No DR is elected";
      const wr = rs.flatMap(a => rs.filter(b => b !== a).map(b => `${a.n} is DR, ${b.n} is BDR`)).filter(x => x !== good);
      return mcq("Routing", `Four OSPF routers start at the same time on one Ethernet segment. ${rs.map(r => `${r.n}: priority ${r.pri}, Router ID ${r.id}`).join("; ")}. Which routers become DR and BDR?`,
        good, [wr[R(0, wr.length - 1)], wr[R(0, wr.length - 1)], wr[R(0, wr.length - 1)], "No DR is elected"],
        "Priorité la plus haute, puis Router ID le plus haut ; la priorité 0 exclut le routeur. (Si un DR existe déjà, il reste : l'élection n'est pas préemptive.)");
    },
    ospfMismatch() {
      const cases = [
        ["ospf timer hello 5", "", "Hello and Dead intervals do not match", "Les intervalles Hello et Dead doivent être identiques des deux côtés."],
        ["ospf authentication-mode md5 1 cipher Huawei@123", "", "Authentication does not match", "L'authentification doit être configurée de la même façon des deux côtés."],
        ["", "", "The two interfaces are in different areas", "Les deux interfaces du lien doivent être dans la même aire."],
        ["ip address 10.1.12.1 25", "", "The network masks do not match", "Sur un réseau broadcast, les masques doivent être identiques."],
        ["", "", "Both routers have the same Router ID", "Les Router ID doivent être différents ; deux identiques empêchent le voisinage."]];
      const k = R(0, cases.length - 1), c = cases[k];
      const a1 = k === 2 ? "area 0" : "area 0", a2 = k === 2 ? "area 1" : "area 0", id2 = k === 4 ? "1.1.1.1" : "2.2.2.2";
      const q = `R1 and R2 do not become OSPF neighbors. R1: ospf 1 router-id 1.1.1.1, ${a1}, network 10.1.12.0 0.0.0.255; interface ip address 10.1.12.1 24${c[0] ? "; " + c[0] : ""}. R2: ospf 1 router-id ${id2}, ${a2}, network 10.1.12.0 0.0.0.255; interface ip address 10.1.12.2 24. What is the cause?`;
      return mcq("Routing", q.replace("ip address 10.1.12.1 24; ip address 10.1.12.1 25", "ip address 10.1.12.1 25"), c[2], cases.map(x => x[2]).filter(x => x !== c[2]).sort(() => Math.random() - .5), c[3]);
    },
    macForward() {
      const macs = ["5489-98aa-0001", "5489-98aa-0002", "5489-98aa-0003", "5489-98aa-0004"];
      const table = macs.slice(0, 3).map((m, i) => [m, `GE0/0/${i + 1}`]);
      const dst = pick(macs.concat(["ffff-ffff-ffff"])), inPort = pick(["GE0/0/1", "GE0/0/2", "GE0/0/3", "GE0/0/4"]);
      const ent = table.find(t => t[0] === dst);
      const good = dst === "ffff-ffff-ffff" || !ent ? `Flooded to all ports of the VLAN except ${inPort}` : ent[1] === inPort ? "Discarded (destination is on the receiving port)" : `Forwarded only out of ${ent[1]}`;
      return mcq("Fundamentals", `The MAC table of a switch (one VLAN) is: ${table.map(t => `${t[0]} → ${t[1]}`).join(", ")}. A frame to ${dst} arrives on ${inPort}. What does the switch do?`,
        good, [`Flooded to all ports of the VLAN except ${inPort}`, "Discarded (destination is on the receiving port)", `Forwarded only out of GE0/0/${R(1, 3)}`, "Sent to the default gateway"],
        "Destination connue : un seul port ; inconnue ou diffusion : inondation dans le VLAN sauf le port d'arrivée ; destination sur le port d'arrivée : trame filtrée. Le commutateur apprend aussi l'adresse source.");
    },
    natStatic() {
      const n = R(10, 200), pub = `202.${R(1, 99)}.${R(1, 254)}.`;
      const map = [[`192.168.1.${n}`, pub + "10"], [`192.168.1.${n + 1}`, pub + "11"]], k = R(0, 1), dir = Math.random() < 0.5;
      const good = dir ? map[k][1] : map[k][0];
      return mcq("Services", dir ? `R1 has "nat static global ${map[0][1]} inside ${map[0][0]}" and "nat static global ${map[1][1]} inside ${map[1][0]}" on its outbound interface. Host ${map[k][0]} sends a packet to the Internet. What is its source address after NAT?`
        : `With the same static NAT entries (${map.map(m => m[1] + " ↔ " + m[0]).join(", ")}), a reply arrives from the Internet for ${map[k][1]}. To which inside address is it sent?`,
        good, [map[1 - k][1], map[1 - k][0], dir ? map[k][0] : map[k][1], pub + "1"],
        "La NAT statique associe une adresse privée à une adresse publique dans les deux sens.");
    },
    eui64() {
      const b = Array.from({length: 6}, () => R(0, 255)); b[0] &= 0xfc;
      const hex = x => x.toString(16).padStart(2, "0");
      const mac = `${hex(b[0])}${hex(b[1])}-${hex(b[2])}${hex(b[3])}-${hex(b[4])}${hex(b[5])}`;
      const f = b[0] ^ 2, id = [f * 256 + b[1], b[2] * 256 + 0xff, 0xfe * 256 + b[3], b[4] * 256 + b[5]].map(x => x.toString(16)).join(":");
      const noflip = [b[0] * 256 + b[1], b[2] * 256 + 0xff, 0xfe * 256 + b[3], b[4] * 256 + b[5]].map(x => x.toString(16)).join(":");
      const ffff = [f * 256 + b[1], b[2] * 256 + 0xff, 0xff * 256 + b[3], b[4] * 256 + b[5]].map(x => x.toString(16)).join(":");
      return mcq("IPv6", `What EUI-64 interface ID is built from MAC address ${mac}?`, id.toUpperCase(), [noflip.toUpperCase(), ffff.toUpperCase(), `${hex(b[0])}${hex(b[1])}:${hex(b[2])}${hex(b[3])}:${hex(b[4])}${hex(b[5])}:0`.toUpperCase()],
        `On coupe la MAC en deux, on insère FFFE au milieu, puis on inverse le 7e bit : ${hex(b[0])} devient ${hex(f)}.`);
    },
    vrrpMaster() {
      const a = R(90, 130), bp = R(90, 130), tr = pick([0, 20, 30, 40]), down = Math.random() < 0.5;
      const pa = down && tr ? a - tr : a;
      const ipA = "192.168.1.1", ipB = "192.168.1.2";
      const good = pa > bp ? "SW1" : pa < bp ? "SW2" : "SW2 (equal priority, higher interface IP)";
      return mcq("Routing", `VRRP group 1: SW1 (${ipA}) has priority ${a}${tr ? ` and tracks its uplink with "reduced ${tr}"` : ""}; SW2 (${ipB}) has priority ${bp}. Preemption is on. ${tr ? (down ? "SW1's uplink goes down." : "All links are up.") : ""} Which switch is Master?`,
        good, (pa === bp ? ["SW1", "Both are Master", "Neither: the group stays in Initialize"] : ["SW1", "SW2", "Both are Master"]),
        `Priorité effective de SW1 : ${pa} ; SW2 : ${bp}. La plus haute gagne ; à égalité, l'adresse IP la plus haute.`);
    },
    dhcpTimers() {
      const h = pick([8, 12, 24, 48, 72]);
      return mcq("Services", `A DHCP lease lasts ${h} hours. After how long does the client first try to renew it (T1), and when does it broadcast to any server (T2)?`,
        `T1 = ${h / 2} h, T2 = ${h * 0.875} h`, [`T1 = ${h / 4} h, T2 = ${h / 2} h`, `T1 = ${h * 0.875} h, T2 = ${h} h`, `T1 = ${h / 2} h, T2 = ${h} h`],
        "T1 = 50 % du bail (renouvellement auprès du même serveur), T2 = 87,5 % (diffusion à tout serveur).");
    },
    notInSummary() {
      const t = R(0, 15) * 16, p = 20, f = pick([10, 172]), s = f === 172 ? R(16, 31) : R(0, 255);
      const offs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].sort(() => Math.random() - .5).slice(0, 3), inside = offs.map(o => `${f}.${s}.${t + o}.0/24`), out = `${f}.${s}.${(t + 16 + R(0, 15)) % 256}.0/24`;
      return mcq("IPv4", `Which network is NOT covered by the summary route ${f}.${s}.${t}.0/${p}?`, out, inside,
        `/20 couvre 16 réseaux /24 : de ${f}.${s}.${t}.0 à ${f}.${s}.${t + 15}.0.`);
    }
  };
  Object.assign(window.GENERATORS, G2);
  window.GEN_LIST.push(
    ["vlsm", "Plan VLSM", "IPv4"], ["notInSummary", "Hors de l'agrégat", "IPv4"], ["aclMatch", "Quelle règle d'ACL ?", "Services"], ["wildcardOdd", "Masque générique non contigu", "Services"],
    ["natStatic", "Traduction NAT statique", "Services"], ["dhcpTimers", "Minuteries DHCP", "Services"], ["drElection", "Élection DR / BDR", "Routing"],
    ["ospfMismatch", "Pourquoi pas de voisin OSPF ?", "Routing"], ["vrrpMaster", "Master VRRP", "Routing"], ["macForward", "Décision du commutateur", "Fundamentals"], ["eui64", "Identifiant EUI-64", "IPv6"]);
})();
