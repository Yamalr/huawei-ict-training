/* Générateurs de questions : chaque appel fabrique une question nouvelle, calculée exactement. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const ipToInt = s => s.split(".").reduce((n, o) => n * 256 + (+o), 0);
  const intToIp = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join(".");
  const maskInt = p => p === 0 ? 0 : (2 ** 32 - 2 ** (32 - p));
  const maskStr = p => intToIp(maskInt(p));
  const wildStr = p => intToIp(2 ** (32 - p) - 1);
  const netOf = (ip, p) => ip - (ip % 2 ** (32 - p));
  const randIp = () => { const f = pick([10, 172, 192, R(1, 223)]); return ipToInt([f, f === 172 ? R(16, 31) : f === 192 ? 168 : R(0, 255), R(0, 255), R(1, 254)].join(".")); };

  // Construit 4 choix uniques dont la bonne réponse, puis mélange.
  function mcq(t, q, good, wrongs, e) {
    const opts = [String(good)];
    for (const w of wrongs) { const s = String(w); if (w !== undefined && !opts.includes(s) && opts.length < 4) opts.push(s); }
    const order = opts.map((o, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return { t, q, o: order.map(i => opts[i]), a: [order.indexOf(0)], e, gen: true };
  }

  const G = {
    network() {
      const p = R(17, 30), ip = randIp(), n = netOf(ip, p), size = 2 ** (32 - p);
      return mcq("IPv4", `What is the network address of ${intToIp(ip)}/${p}?`, intToIp(n),
        [intToIp(n + size), intToIp(Math.max(0, n - size)), intToIp(n + 1), intToIp(netOf(ip, p - 1) === n ? n + size / 2 : netOf(ip, p - 1))],
        `Bloc de ${size} adresses : on garde les ${p} premiers bits. Réseau ${intToIp(n)}.`);
    },
    broadcast() {
      const p = R(17, 30), ip = randIp(), n = netOf(ip, p), size = 2 ** (32 - p), b = n + size - 1;
      return mcq("IPv4", `What is the broadcast address of ${intToIp(ip)}/${p}?`, intToIp(b),
        [intToIp(b - 1), intToIp(n), intToIp(b + size), intToIp(n + size / 2)],
        `Réseau ${intToIp(n)}, bloc de ${size} : diffusion = réseau + ${size - 1} = ${intToIp(b)}.`);
    },
    hosts() {
      const p = R(16, 30), h = 2 ** (32 - p) - 2;
      return mcq("IPv4", `How many usable host addresses does a /${p} subnet provide?`, h,
        [h + 2, 2 ** (32 - p) / 2 - 2, h * 2 + 2, h - 2].filter(x => x > 0),
        `2^${32 - p} = ${h + 2} adresses, moins le réseau et la diffusion : ${h}.`);
    },
    maskFromPrefix() {
      const p = R(8, 30);
      return mcq("IPv4", `Which subnet mask corresponds to /${p}?`, maskStr(p),
        [maskStr(p - 1), maskStr(Math.min(32, p + 1)), maskStr(Math.max(1, p - 2)), wildStr(p)],
        `/${p} = ${p} bits à 1 : ${maskStr(p)}.`);
    },
    prefixFromMask() {
      const p = R(8, 30);
      return mcq("IPv4", `Which prefix length corresponds to the mask ${maskStr(p)}?`, "/" + p,
        ["/" + (p - 1), "/" + (p + 1), "/" + (p + 2), "/" + (p - 8 > 0 ? p - 8 : p + 3)],
        `On compte les bits à 1 du masque : ${p}.`);
    },
    wildcard() {
      const p = R(8, 30);
      return mcq("IPv4", `Which wildcard mask matches the subnet mask ${maskStr(p)}?`, wildStr(p),
        [maskStr(p), wildStr(p - 1), wildStr(Math.min(31, p + 1)), maskStr(Math.max(1, p - 1))],
        `Masque générique = 255.255.255.255 moins le masque : ${wildStr(p)}.`);
    },
    smallestPrefix() {
      const h = R(3, 4000); let p = 30; while (2 ** (32 - p) - 2 < h) p--;
      return mcq("IPv4", `What is the longest prefix (smallest subnet) that can hold ${h} hosts?`, "/" + p,
        ["/" + (p + 1), "/" + (p - 1), "/" + (p + 2), "/" + (p - 2)],
        `/${p} donne ${2 ** (32 - p) - 2} hôtes ; /${p + 1} n'en donne que ${2 ** (31 - p) - 2}.`);
    },
    sameSubnet() {
      const p = R(20, 29), base = netOf(randIp(), p), size = 2 ** (32 - p);
      const a = base + R(1, size - 2), same = Math.random() < 0.5;
      const b = same ? base + R(1, size - 2) : base + size + R(1, size - 2);
      return mcq("IPv4", `Are ${intToIp(a)}/${p} and ${intToIp(b)}/${p} in the same subnet?`,
        same ? "Yes" : "No", same ? ["No", "Only if the gateway is the same", "Cannot be determined"] : ["Yes", "Only if the gateway is the same", "Cannot be determined"],
        `Blocs de ${size} : ${intToIp(a)} est dans ${intToIp(netOf(a, p))}/${p}, ${intToIp(b)} dans ${intToIp(netOf(b, p))}/${p}.`);
    },
    summary() {
      const k = pick([2, 4, 8]), bits = Math.log2(k), third = R(0, 31) * k, first = pick([10, 172, 192]);
      const second = first === 172 ? R(16, 31) : first === 192 ? 168 : R(0, 255), p = 24 - bits;
      const nets = Array.from({ length: k }, (_, i) => `${first}.${second}.${third + i}.0/24`);
      return mcq("IPv4", `Which single route summarizes ${nets[0]} to ${nets[k - 1]}?`, `${first}.${second}.${third}.0/${p}`,
        [`${first}.${second}.${third}.0/${p + 1}`, `${first}.${second}.${third}.0/${p - 1}`, `${first}.${second}.0.0/16`, `${first}.${second}.${third + k}.0/${p}`],
        `${k} réseaux /24 contigus, alignés sur ${third} : il faut ${bits} bit(s) de moins, soit /${p}.`);
    },
    octetBinary() {
      const n = R(1, 254), b = n.toString(2).padStart(8, "0");
      const flip = i => b.slice(0, i) + (b[i] === "1" ? "0" : "1") + b.slice(i + 1);
      return mcq("IPv4", `What is ${n} in binary (8 bits)?`, b, [flip(R(0, 7)), flip(R(0, 7)), b.split("").reverse().join(""), flip(0)],
        `${n} = ${b.split("").map((c, i) => c === "1" ? 2 ** (7 - i) : 0).filter(Boolean).join(" + ")}.`);
    },
    ipClass() {
      const c = pick(["A", "B", "C", "D"]), f = { A: R(1, 126), B: R(128, 191), C: R(192, 223), D: R(224, 239) }[c];
      return mcq("IPv4", `Which classful class does ${f}.${R(0, 255)}.${R(0, 255)}.${R(1, 254)} belong to?`, "Class " + c,
        ["Class A", "Class B", "Class C", "Class D", "Class E"].filter(x => x !== "Class " + c),
        "Premier octet : A 1-126, B 128-191, C 192-223, D 224-239 (multicast).");
    },
    ipv6Compress() {
      const groups = Array.from({ length: 8 }, () => Math.random() < 0.35 ? 0 : R(1, 0xffff));
      groups[0] = 0x2001; groups[1] = 0x0db8; const zs = R(2, 5), zl = R(2, 3);
      for (let i = zs; i < Math.min(8, zs + zl); i++) groups[i] = 0;
      const full = groups.map(g => g.toString(16).padStart(4, "0")).join(":").toUpperCase();
      const comp = compress(groups), wrong1 = groups.map(g => g.toString(16)).join(":").toUpperCase();
      const wrong2 = comp.replace("::", ":0:"), wrong3 = comp.includes("::") ? comp.replace("::", "::0::") : comp + "::";
      return mcq("IPv6", `What is the shortest correct form of ${full}?`, comp, [wrong1, wrong2, wrong3, full.replace(/:0000/g, ":0")],
        "On retire les zéros de tête de chaque groupe, puis on remplace la plus longue suite de groupes nuls (une seule fois) par ::.");
    },
    ospfCost() {
      const ref = pick([100, 1000, 10000, 100000]), bw = pick([10, 100, 1000, 10000, 40000]);
      const cost = Math.max(1, Math.floor(ref / bw));
      return mcq("Routing", `The OSPF reference bandwidth is ${ref} Mbit/s. What is the cost of a ${bw >= 1000 ? bw / 1000 + " Gbit/s" : bw + " Mbit/s"} interface?`, cost,
        [Math.max(1, cost * 10), Math.max(1, Math.floor(cost / 10)) === cost ? cost + 1 : Math.max(1, Math.floor(cost / 10)), cost + 10, bw],
        `Coût = référence divisée par le débit (partie entière, au moins 1) : ${ref} / ${bw} = ${cost}.`);
    },
    preference() {
      const pref = { Direct: 0, OSPF: 10, "IS-IS": 15, Static: 60, RIP: 100, "OSPF ASE": 150, BGP: 255 };
      const keys = Object.keys(pref).filter(k => k !== "Direct"), set = [];
      while (set.length < 3) { const k = pick(keys); if (!set.includes(k)) set.push(k); }
      const best = set.reduce((a, b) => pref[a] < pref[b] ? a : b);
      return mcq("Routing", `With default preferences on a Huawei router, ${set.join(", ")} all offer a route to 172.16.0.0/16 with the same mask. Which route is installed?`,
        best, set.filter(k => k !== best).concat(["All of them"]),
        `Préférences par défaut : ${set.map(k => k + " " + pref[k]).join(", ")}. La plus petite gagne.`);
    },
    longestMatch() {
      const a = R(1, 200), b = R(0, 255), c = R(0, 255), d = R(1, 254);
      const routes = [[`${a}.0.0.0/8`, 8], [`${a}.${b}.0.0/16`, 16], [`${a}.${b}.${c}.0/24`, 24]];
      const k = R(1, 3), shown = routes.slice(0, k).concat(Math.random() < 0.5 ? [[`0.0.0.0/0`, 0]] : []);
      const best = shown.reduce((x, y) => x[1] > y[1] ? x : y)[0];
      return mcq("Routing", `The routing table contains ${shown.map(r => r[0]).join(", ")}. Which route forwards a packet to ${a}.${b}.${c}.${d}?`,
        best, shown.map(r => r[0]).filter(r => r !== best).concat(["The packet is dropped", `${a}.${b}.${c}.${d}/32`]),
        "Règle de la correspondance la plus longue : le préfixe le plus long qui contient l'adresse gagne.");
    },
    vlanFrame() {
      const pvid = pick([1, 10, 20, 99]), allowed = [pvid, pick([30, 40, 50])].sort((x, y) => x - y);
      const v = pick(allowed.concat([60])), ok = allowed.includes(v);
      const good = !ok ? "The frame is discarded" : v === pvid ? "Sent untagged" : `Sent with tag ${v}`;
      return mcq("Switching", `A trunk port has PVID ${pvid} and allows VLANs ${allowed.join(" and ")}. A frame of VLAN ${v} must leave through it. What happens?`,
        good, ["Sent untagged", `Sent with tag ${v}`, "The frame is discarded", `Sent with tag ${pvid}`].filter(x => x !== good),
        "Trunk : VLAN non autorisé, trame rejetée ; VLAN égal au PVID, étiquette retirée ; sinon, trame étiquetée.");
    },
    accessFrame() {
      const pvid = pick([10, 20, 30]), tagged = Math.random() < 0.5, v = tagged ? pick([pvid, pvid + 5]) : null;
      const good = !tagged ? `Accepted and tagged with VLAN ${pvid}` : v === pvid ? `Accepted (VLAN ${pvid})` : "Discarded";
      return mcq("Switching", `An access port has PVID ${pvid}. It receives ${tagged ? `a frame tagged with VLAN ${v}` : "an untagged frame"}. What happens?`,
        good, [`Accepted and tagged with VLAN ${pvid}`, `Accepted (VLAN ${pvid})`, "Discarded", "Flooded to all VLANs"].filter(x => x !== good),
        "Un port access étiquette les trames sans étiquette avec son PVID ; une trame étiquetée n'est acceptée que si l'étiquette égale le PVID (cas courant des commutateurs Huawei).");
    },
    stpRoot() {
      const sw = ["SW1", "SW2", "SW3"].map(n => ({ n, p: pick([4096, 8192, 32768, 32768, 61440]), m: Array.from({ length: 3 }, () => R(16, 255).toString(16).padStart(2, "0")).join("") }));
      const best = sw.slice().sort((x, y) => x.p - y.p || (x.m < y.m ? -1 : 1))[0];
      return mcq("Switching", `Which switch becomes the STP root bridge? ${sw.map(s => `${s.n}: priority ${s.p}, MAC 4c1f-cc${s.m.slice(0, 2)}-${s.m.slice(2)}`).join("; ")}.`,
        best.n, sw.map(s => s.n).filter(n => n !== best.n).concat(["None, there is a tie"]),
        "Plus petite priorité ; en cas d'égalité, plus petite adresse MAC.");
    }
  };

  function compress(groups) {
    let bs = -1, bl = 0;
    for (let i = 0; i < 8;) { if (groups[i] === 0) { let j = i; while (j < 8 && groups[j] === 0) j++; if (j - i > bl && j - i >= 2) { bs = i; bl = j - i; } i = j; } else i++; }
    const h = groups.map(g => g.toString(16).toUpperCase());
    if (bs < 0) return h.join(":");
    return (h.slice(0, bs).join(":") + "::" + h.slice(bs + bl).join(":"));
  }

  window.GENERATORS = G;
  window.GEN_LIST = [
    ["network", "Adresse de réseau", "IPv4"], ["broadcast", "Adresse de diffusion", "IPv4"], ["hosts", "Nombre d'hôtes", "IPv4"],
    ["maskFromPrefix", "Masque depuis le préfixe", "IPv4"], ["prefixFromMask", "Préfixe depuis le masque", "IPv4"], ["wildcard", "Masque générique", "IPv4"],
    ["smallestPrefix", "Plus petit sous-réseau", "IPv4"], ["sameSubnet", "Même sous-réseau ?", "IPv4"], ["summary", "Agrégation de routes", "IPv4"],
    ["octetBinary", "Décimal vers binaire", "IPv4"], ["ipClass", "Classe d'adresse", "IPv4"], ["ipv6Compress", "Écriture courte IPv6", "IPv6"],
    ["ospfCost", "Coût OSPF", "Routing"], ["preference", "Préférence des routes", "Routing"], ["longestMatch", "Plus longue correspondance", "Routing"],
    ["vlanFrame", "Trame sur un trunk", "Switching"], ["accessFrame", "Trame sur un port access", "Switching"], ["stpRoot", "Élection du pont racine", "Switching"]
  ];
  window.genRandom = keys => G[pick(keys || Object.keys(G))]();
})();
