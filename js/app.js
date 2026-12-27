/* Application d'entraînement : routage par #ancre, quiz, générateurs, commandes, cours, TP, progression. */
{
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L = "ABCDEFG";
const BANK = window.QUESTIONS.map((q, i) => ({...q, id: "b" + i}));
const TOPICS = [...new Set(BANK.map(q => q.t))];
const COURSES = window.COURSES || [], LABS = window.LABS || [];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const same = (x, y) => x.length === y.length && x.every(v => y.includes(v));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

/* ---------- Sauvegarde locale ---------- */
const KEY = "hict-v1";
let DB = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
DB.q ??= {}; DB.gen ??= {}; DB.exams ??= []; DB.plan ??= {}; DB.cli ??= {}; DB.days ??= []; DB.read ??= {}; DB.labs ??= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} };
const BOX = [0, 1, 2, 4, 8, 16];
function record(q, ok) {
  const d = today(); if (!DB.days.includes(d)) DB.days.push(d);
  if (q.gen) { const g = DB.gen[q.g] ??= {n: 0, ok: 0}; g.n++; if (ok) g.ok++; save(); return; }
  const s = DB.q[q.id] ??= {n: 0, ok: 0, box: 0, last: ""};
  s.n++; if (ok) s.ok++; s.box = ok ? Math.min(5, s.box + 1) : 1; s.last = d; save();
}
const due = () => BANK.filter(q => { const s = DB.q[q.id]; if (!s || !s.box) return false; const days = (new Date(today()) - new Date(s.last)) / 864e5; return days >= BOX[s.box]; });
function streak() { const set = new Set(DB.days); let n = 0, d = new Date(); if (!set.has(today())) d.setDate(d.getDate() - 1);
  while (set.has(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`)) { n++; d.setDate(d.getDate() - 1); } return n; }
function topicStats(t) { const qs = BANK.filter(q => q.t === t); let n = 0, ok = 0, seen = 0;
  qs.forEach(q => { const s = DB.q[q.id]; if (s) { seen++; n += s.n; ok += s.ok; } }); return {total: qs.length, seen, pct: n ? Math.round(ok / n * 100) : 0}; }

/* ---------- Routage ---------- */
const routes = {accueil: home, examen: examMenu, themes: themes, generateur: genMenu, revision: review, commandes: cli, fiche: sheet, programme: plan, progression: progress, cours: courses, tp: labs, memo: memo, simulateur: sim};
let timerId = null;
function go() {
  clearInterval(timerId);
  const h = (location.hash || "#accueil").slice(1), [r, arg] = h.split("-");
  (routes[r] || home)(arg);
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + r));
  scrollTo(0, 0);
}
addEventListener("hashchange", go);

/* ---------- Accueil ---------- */
function home() {
  const deadline = new Date("2027-01-31T23:59:59"), left = Math.max(0, Math.ceil((deadline - new Date()) / 864e5));
  const seen = Object.keys(DB.q).length, tot = Object.values(DB.q).reduce((a, s) => a + s.n, 0) + Object.values(DB.gen).reduce((a, g) => a + g.n, 0);
  const ok = Object.values(DB.q).reduce((a, s) => a + s.ok, 0) + Object.values(DB.gen).reduce((a, g) => a + g.ok, 0);
  const best = DB.exams.length ? Math.max(...DB.exams.map(e => e.score)) : null;
  const t = today(), todo = window.PLAN.flatMap(w => w.d).find(d => d[0] >= t && !DB.plan[d[0]]);
  app.innerHTML = `
  <section class="hero">
    <div><h1>Préparez la piste Network de la Huawei ICT Competition</h1>
    <p class="lead">${BANK.length} questions rédigées, des générateurs qui en créent à l'infini, ${COURSES.length} cours, ${LABS.length} travaux pratiques corrigés, ${window.CLI_TASKS.length} commandes à taper et des examens blancs chronométrés.</p>
    <div class="actions"><a class="btn" href="#examen">Passer un examen blanc</a><a class="btn ghost" href="#cours">Commencer les cours</a></div></div>
    <div class="count"><b>${left}</b>jour${left > 1 ? "s" : ""} avant la clôture des inscriptions (31 janvier 2027)</div>
  </section>
  <div class="figs">
    <div class="fig"><b>${tot}</b><span>réponses données</span></div>
    <div class="fig"><b>${tot ? Math.round(ok / tot * 100) : 0} %</b><span>de bonnes réponses</span></div>
    <div class="fig"><b>${best ?? "–"}</b><span>meilleur examen sur 1000</span></div>
    <div class="fig"><b>${streak()}</b><span>jour(s) d'affilée</span></div>
    <div class="fig"><b>${due().length}</b><span>question(s) à réviser aujourd'hui</span></div>
  </div>
  ${todo ? `<h2>Au programme : ${esc(todo[1])}</h2><p class="note">${new Date(todo[0]).toLocaleDateString("fr-FR", {weekday: "long", day: "numeric", month: "long"})}</p>
    <div class="actions">${todo[2] !== "Exam" ? `<a class="btn" href="#cours-${encodeURIComponent(todo[2])}">Lire le cours</a><a class="btn ghost" href="#themes-${encodeURIComponent(todo[2])}">S'entraîner sur ce thème</a>` : `<a class="btn" href="#examen">Lancer l'examen</a>`}<a class="btn ghost" href="#programme">Voir tout le programme</a></div>` : ""}
  <h2>Maîtrise par thème</h2>
  <div class="rows">${TOPICS.map(t => { const s = topicStats(t); return `<div class="row"><a href="#themes-${encodeURIComponent(t)}">${esc(t)}</a><span class="track"><i style="width:${s.seen / s.total * 100}%"></i></span><span>${s.seen}/${s.total}</span></div>`; }).join("")}</div>
  <p class="note">La barre montre la part des questions déjà vues ; le taux de réussite est dans « Ma progression ».</p>
  <h2>Comment se déroule la compétition</h2>
  <div class="grid">
    <div class="card"><h3>Préliminaire</h3><span>En ligne, théorie : 60 questions en 60 minutes (vrai/faux, choix simple, choix multiple).</span></div>
    <div class="card"><h3>Nationale, janvier 2027</h3><span>Théorie : 150 questions en 120 minutes. Un certificat HCIA rapporte 50 points au préliminaire.</span></div>
    <div class="card"><h3>Régionale, février ou mars 2027</h3><span>Travaux pratiques en ligne, 4 heures, par équipe de 3 étudiants et 1 encadrant.</span></div>
    <div class="card"><h3>Finale mondiale, mai 2027</h3><span>Travaux pratiques sur place, 8 heures.</span></div>
  </div>`;
}

/* ---------- Moteur de quiz ---------- */
let S = null;
function startQuiz(list, opts) {
  S = {list, i: 0, ans: list.map(() => []), checked: list.map(() => false), flags: list.map(() => false), exam: !!opts.exam, label: opts.label, end: opts.minutes ? Date.now() + opts.minutes * 6e4 : null, infinite: opts.infinite, mode: opts.mode};
  renderQuiz();
  if (S.end) { timerId = setInterval(tick, 1000); tick(); }
}
function tick() { const r = Math.max(0, S.end - Date.now()); const el = $("#timer"); if (el) el.textContent = `${Math.floor(r / 6e4)}:${String(Math.floor(r / 1000) % 60).padStart(2, "0")}`; if (r <= 0) finish(); }
function renderQuiz() {
  const q = S.list[S.i], a = S.ans[S.i], shown = !S.exam && S.checked[S.i], multi = q.a.length > 1;
  app.innerHTML = `
  <div class="qhead"><span class="tag">${esc(q.t)}${q.gen ? " · généré" : ""}</span><span>${esc(S.label)} · ${S.infinite ? `question ${S.i + 1}` : `question ${S.i + 1} sur ${S.list.length}`}</span><span class="timer" id="timer"></span></div>
  ${S.infinite ? "" : `<div class="prog"><i style="width:${(S.i + 1) / S.list.length * 100}%"></i></div>`}
  <div class="q">${esc(q.q)}</div><p class="hint">${multi ? "Plusieurs réponses possibles" : "Une seule réponse"} · touches A, B, C, D</p>
  ${q.o.map((o, k) => { let c = a.includes(k) ? " sel" : ""; if (shown) c = q.a.includes(k) ? " good" : a.includes(k) ? " bad" : "";
    return `<button class="opt${c}" data-k="${k}" ${shown ? "disabled" : ""}><span class="k">${L[k]}</span><span>${esc(o)}</span></button>`; }).join("")}
  ${shown ? `<div class="exp ${same(a, q.a) ? "" : "ko"}"><b>${same(a, q.a) ? "Bonne réponse." : "Réponse : " + q.a.map(k => L[k]).join(", ") + "."}</b> ${esc(q.e)}</div>` : ""}
  <div class="actions">
    ${S.infinite ? "" : `<button class="btn ghost" id="prev" ${S.i ? "" : "disabled"}>Précédente</button>`}
    ${!S.exam && !shown ? `<button class="btn" id="check" ${a.length ? "" : "disabled"}>Valider</button>` : ""}
    ${(S.exam || shown) && (S.infinite || S.i < S.list.length - 1) ? `<button class="btn" id="next">Suivante</button>` : ""}
    ${S.exam ? `<button class="btn ghost" id="flag">${S.flags[S.i] ? "Retirer le repère" : "Marquer pour plus tard"}</button>` : ""}
    <button class="btn ghost" id="finish">${S.exam ? "Rendre la copie" : "Terminer"}</button>
  </div>
  ${S.exam ? `<div class="navgrid">${S.list.map((_, k) => `<button data-n="${k}" class="${S.ans[k].length ? "done" : ""} ${k === S.i ? "cur" : ""} ${S.flags[k] ? "flag" : ""}">${k + 1}</button>`).join("")}</div>` : ""}`;
  if (S.end) tick();
}
app.addEventListener("click", e => {
  if (!S || !document.querySelector(".qhead")) return;
  const o = e.target.closest(".opt"); if (o && !o.disabled) return pick(+o.dataset.k);
  const id = e.target.id;
  if (id === "check") { S.checked[S.i] = true; record(S.list[S.i], same(S.ans[S.i], S.list[S.i].a)); renderQuiz(); }
  if (id === "next") { if (S.infinite && S.i === S.list.length - 1) { S.list.push(S.infinite()); S.ans.push([]); S.checked.push(false); S.flags.push(false); } S.i++; renderQuiz(); }
  if (id === "prev") { S.i--; renderQuiz(); }
  if (id === "flag") { S.flags[S.i] = !S.flags[S.i]; renderQuiz(); }
  if (id === "finish") finish();
  const n = e.target.closest(".navgrid button"); if (n) { S.i = +n.dataset.n; renderQuiz(); }
});
addEventListener("keydown", e => { if (!S || !document.querySelector(".qhead") || e.target.tagName === "INPUT") return;
  const k = "abcdefg".indexOf(e.key.toLowerCase()); if (k >= 0 && k < S.list[S.i].o.length) pick(k);
  if (e.key === "Enter") { const b = $("#check") || $("#next"); b && b.click(); } });
function pick(k) { const q = S.list[S.i], a = S.ans[S.i];
  if (q.a.length > 1) { const p = a.indexOf(k); p < 0 ? a.push(k) : a.splice(p, 1); } else S.ans[S.i] = [k]; renderQuiz(); }
function finish() {
  clearInterval(timerId);
  const res = S.list.map((q, i) => ({q, a: S.ans[i], ok: same(S.ans[i], q.a), done: S.exam || S.checked[i]})).filter(r => r.done);
  if (S.exam) { res.forEach(r => record(r.q, r.ok)); }
  const n = res.filter(r => r.ok).length, pts = Math.round(n / (res.length || 1) * 1000);
  if (S.exam) { DB.exams.push({d: today(), mode: S.label, n: res.length, score: pts}); save(); }
  const by = TOPICS.concat(["IPv4", "IPv6", "Routing", "Switching"]).filter((t, i, a) => a.indexOf(t) === i).map(t => { const r = res.filter(x => x.q.t === t); return r.length ? [t, Math.round(r.filter(x => x.ok).length / r.length * 100), r.length] : null; }).filter(Boolean);
  const weak = by.filter(b => b[1] < 70).sort((x, y) => x[1] - y[1]);
  S = null;
  app.innerHTML = `<h1>Résultat</h1><div class="score">${pts}/1000</div>
  <p class="lead">${n} bonne(s) réponse(s) sur ${res.length} question(s).${pts >= 800 ? " Très bon niveau : continuez à vous chronométrer." : pts >= 600 ? " Bonne base : retravaillez les thèmes en rouge." : " Reprenez les cours des thèmes faibles avant le prochain examen."}</p>
  <div class="rows">${by.map(b => `<div class="row"><span>${esc(b[0])}</span><span class="track"><i style="width:${b[1]}%"></i></span><b class="${b[1] >= 70 ? "ok" : "ko"}">${b[1]} %</b></div>`).join("")}</div>
  ${weak.length ? `<h2>À retravailler</h2><div class="chips">${weak.map(w => `<a class="chip" href="#cours-${encodeURIComponent(w[0])}">Cours ${esc(w[0])}</a>`).join("")}</div>` : ""}
  <h2>Correction</h2>
  ${res.filter(r => !r.ok).map(r => `<div class="week"><span class="tag">${esc(r.q.t)}</span><div class="q">${esc(r.q.q)}</div>
    <p>Votre réponse : <b>${r.a.length ? r.a.map(k => esc(r.q.o[k])).join(" ; ") : "aucune"}</b><br>Bonne réponse : <b class="ok">${r.q.a.map(k => esc(r.q.o[k])).join(" ; ")}</b></p><div class="exp">${esc(r.q.e)}</div></div>`).join("") || "<p>Aucune erreur.</p>"}
  <div class="actions"><a class="btn" href="#accueil">Accueil</a><a class="btn ghost" href="#examen">Autre examen</a></div>`;
}
const prepBank = qs => qs.map(q => { const order = shuffle(q.o.map((_, i) => i)); const tf = q.o.length === 2 && q.o[0] === "True";
  return tf ? q : {...q, o: order.map(i => q.o[i]), a: q.a.map(x => order.indexOf(x)).sort()}; });
const genQ = keys => { const k = keys[Math.floor(Math.random() * keys.length)]; return {...window.GENERATORS[k](), g: k}; };

/* ---------- Examens ---------- */
function examMenu() {
  app.innerHTML = `<h1>Examens blancs</h1><p class="lead">Conditions réelles : chronomètre, navigation libre entre les questions, repères, note sur 1000 et correction à la fin.</p>
  <div class="grid">
    <button class="card main" data-x="60"><h3>Préliminaire : 60 questions, 60 min</h3><span>50 questions de la banque et 10 questions générées</span></button>
    <button class="card" data-x="150"><h3>Nationale : 150 questions, 120 min</h3><span>125 questions de la banque et 25 questions générées</span></button>
    <button class="card" data-x="30"><h3>Express : 30 questions, 25 min</h3><span>Pour un entraînement rapide</span></button>
    <button class="card" data-x="40"><h3>Avancé (HCIP) : 40 questions, 40 min</h3><span>Centres de données, sécurité, routage avancé et dépannage</span></button>
  </div>
  ${DB.exams.length ? `<h2>Vos derniers examens</h2><table><thead><tr><th>Date</th><th>Examen</th><th>Note</th></tr></thead><tbody>${DB.exams.slice(-10).reverse().map(e => `<tr><td>${esc(e.d)}</td><td>${esc(e.mode)}</td><td><b>${e.score}</b>/1000</td></tr>`).join("")}</tbody></table>` : ""}`;
  app.querySelectorAll("[data-x]").forEach(b => b.onclick = () => {
    const n = +b.dataset.x, g = Math.round(n / 6), adv = n === 40, ADV = ["DCN", "Security", "Advanced Routing", "SDN & DCN", "WAN & Security", "Troubleshooting"];
    const keys = adv ? window.GEN_LIST.filter(x => ADV.includes(x[2])).map(x => x[0]) : Object.keys(window.GENERATORS);
    const pool = adv ? BANK.filter(q => ADV.includes(q.t)) : BANK;
    const list = shuffle(prepBank(shuffle(pool).slice(0, n - g)).concat(Array.from({length: g}, () => genQ(keys))));
    startQuiz(list, {exam: true, minutes: {60: 60, 150: 120, 30: 25, 40: 40}[n], label: adv ? "Examen avancé" : `Examen ${n}`});
  });
}

/* ---------- Thèmes ---------- */
function themes(arg) {
  const t = arg && decodeURIComponent(arg);
  if (t && TOPICS.includes(t)) {
    const qs = BANK.filter(q => q.t === t), unseen = qs.filter(q => !DB.q[q.id]), wrong = qs.filter(q => DB.q[q.id] && DB.q[q.id].ok < DB.q[q.id].n);
    app.innerHTML = `<h1>${esc(t)}</h1><p class="lead">${qs.length} questions, correction après chaque réponse.</p>
    <div class="grid"><button class="card main" data-s="all"><h3>Toutes les questions</h3><span>${qs.length} dans le désordre</span></button>
    <button class="card" data-s="unseen" ${unseen.length ? "" : "disabled"}><h3>Jamais vues</h3><span>${unseen.length} question(s)</span></button>
    <button class="card" data-s="wrong" ${wrong.length ? "" : "disabled"}><h3>Déjà ratées</h3><span>${wrong.length} question(s)</span></button>
    ${COURSES.some(c => c.t === t) ? `<a class="card" href="#cours-${encodeURIComponent(t)}"><h3>Lire le cours</h3><span>Notions, configurations, pièges</span></a>` : ""}</div>`;
    app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => startQuiz(prepBank(shuffle({all: qs, unseen, wrong}[b.dataset.s])), {label: t}));
    return;
  }
  app.innerHTML = `<h1>Entraînement par thème</h1><p class="lead">Choisissez un thème : chaque réponse est corrigée et expliquée tout de suite.</p>
  <div class="grid">${TOPICS.map(t => { const s = topicStats(t); return `<a class="card" href="#themes-${encodeURIComponent(t)}"><h3>${esc(t)}</h3><span>${s.total} questions · ${s.seen} vues · ${s.pct} % de réussite</span></a>`; }).join("")}</div>`;
}

/* ---------- Générateur ---------- */
function genMenu() {
  const GL = window.GEN_LIST;
  app.innerHTML = `<h1>Générateur infini</h1><p class="lead">Ces questions sont calculées à chaque fois : vous ne tomberez jamais deux fois sur la même. Idéal pour les sous-réseaux, qui reviennent sans cesse à l'examen.</p>
  <div class="actions"><button class="btn" data-g="all">Tout mélanger</button><button class="btn ghost" data-g="ipv4">Seulement les sous-réseaux IPv4</button></div>
  <h2>Un type précis</h2>
  <div class="chips">${GL.map(([k, n]) => { const s = DB.gen[k]; return `<button class="chip" data-g="${k}">${esc(n)}${s ? `<small>${Math.round(s.ok / s.n * 100)} % sur ${s.n}</small>` : ""}</button>`; }).join("")}</div>`;
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
    const g = b.dataset.g, keys = g === "all" ? GL.map(x => x[0]) : g === "ipv4" ? GL.filter(x => x[2] === "IPv4").map(x => x[0]) : [g];
    startQuiz([genQ(keys)], {label: "Générateur", infinite: () => genQ(keys)});
  });
}

/* ---------- Révision espacée ---------- */
function review() {
  const d = due(), wrong = BANK.filter(q => DB.q[q.id] && DB.q[q.id].box === 1);
  app.innerHTML = `<h1>Révision espacée</h1><p class="lead">Une question réussie revient de plus en plus tard (1, 2, 4, 8, puis 16 jours) ; une question ratée revient le lendemain. C'est la façon la plus efficace de retenir.</p>
  <div class="figs">${[1, 2, 3, 4, 5].map(b => `<div class="fig"><b>${BANK.filter(q => DB.q[q.id]?.box === b).length}</b><span>boîte ${b} (tous les ${BOX[b]} j)</span></div>`).join("")}</div>
  <div class="actions"><button class="btn" id="due" ${d.length ? "" : "disabled"}>Réviser les ${d.length} question(s) du jour</button><button class="btn ghost" id="wr" ${wrong.length ? "" : "disabled"}>Revoir mes ${wrong.length} erreur(s) récentes</button></div>
  ${d.length ? "" : `<p class="note">Rien à réviser aujourd'hui. Répondez à de nouvelles questions dans « Par thème » ou en examen : elles entreront dans les boîtes.</p>`}`;
  $("#due").onclick = () => startQuiz(prepBank(shuffle(d).slice(0, 40)), {label: "Révision"});
  $("#wr").onclick = () => startQuiz(prepBank(shuffle(wrong)), {label: "Erreurs"});
}

/* ---------- Commandes à taper ---------- */
let C = null;
const norm = s => s.trim().replace(/\s+/g, " ").toLowerCase();
function cli(arg) {
  const tasks = window.CLI_TASKS.map((t, i) => ({...t, i})), tps = [...new Set(tasks.map(t => t.t))];
  if (!C || arg === "new") C = {list: shuffle(tasks), i: 0, ok: 0, done: 0, filter: "Tous"};
  const draw = () => {
    const t = C.list[C.i];
    app.innerHTML = `<h1>Commandes à taper</h1><p class="lead">Tapez la commande Huawei VRP complète, sans abréviation, puis Entrée. ${C.done ? `Score : ${C.ok}/${C.done}.` : ""}</p>
    <div class="chips">${["Tous"].concat(tps).map(x => `<button class="chip ${C.filter === x ? "on" : ""}" data-f="${esc(x)}">${esc(x)}</button>`).join("")}</div>
    <h2>${esc(t.q)}</h2>
    <div class="term"><div class="line"><label>[Huawei]</label><input id="cmd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Commande"></div><div id="out"></div></div>
    <div class="actions"><button class="btn" id="ck">Vérifier</button><button class="btn ghost" id="sh">Voir la réponse</button><button class="btn ghost" id="nx">Suivante</button></div>
    <p class="note">${C.i + 1} sur ${C.list.length}. Les noms et adresses doivent être ceux de la consigne.</p>`;
    const inp = $("#cmd"); inp.focus();
    const check = () => { const v = norm(inp.value); if (!v) return;
      const ok = t.a.some(x => norm(x) === v) || (t.r && new RegExp(t.r, "i").test(v));
      C.done++; if (ok) C.ok++; DB.cli[t.i] = ok; const d = today(); if (!DB.days.includes(d)) DB.days.push(d); save();
      $("#out").innerHTML = ok ? `<div class="ok">✔ Correct.</div>` : `<div class="ko">✘ Attendu : ${esc(t.a[0])}</div>`; };
    inp.onkeydown = e => { if (e.key === "Enter") { $("#out").innerHTML ? next() : check(); } };
    $("#ck").onclick = check; $("#sh").onclick = () => $("#out").innerHTML = `<div>${t.a.map(esc).join("<br>ou ")}</div>`;
    const next = () => { C.i = (C.i + 1) % C.list.length; draw(); };
    $("#nx").onclick = next;
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { C.filter = b.dataset.f; C.list = shuffle(tasks.filter(x => C.filter === "Tous" || x.t === C.filter)); C.i = 0; draw(); });
  };
  draw();
}

/* ---------- Fiche ---------- */
function sheet() {
  app.innerHTML = `<h1>Fiche Huawei / Cisco</h1><p class="lead">Beaucoup de questions jouent sur les différences entre les deux. Cherchez une commande :</p>
  <input type="search" id="f" placeholder="Exemple : vlan, ospf, nat…" aria-label="Rechercher une commande">
  <div class="scroll" style="display:block"><table class="stack"><thead><tr><th>Thème</th><th>Action</th><th>Cisco IOS</th><th>Huawei VRP</th></tr></thead><tbody id="tb"></tbody></table></div>`;
  const draw = f => $("#tb").innerHTML = window.COMMANDS.filter(r => !f || r.join(" ").toLowerCase().includes(f)).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td><code>${esc(r[2])}</code></td><td><code><b>${esc(r[3])}</b></code></td></tr>`).join("");
  draw(""); $("#f").oninput = e => draw(e.target.value.toLowerCase());
}

/* ---------- Programme ---------- */
function plan() {
  const t = today(), all = window.PLAN.flatMap(w => w.d), done = all.filter(d => DB.plan[d[0]]).length;
  app.innerHTML = `<h1>Programme jusqu'au 31 janvier</h1><p class="lead">Environ 1 h 30 par jour : 45 minutes de cours, 30 minutes de questions, 15 minutes de commandes. ${done}/${all.length} journées faites.</p>
  ${window.PLAN.map(w => `<div class="week"><h3>${esc(w.w)}</h3>${w.d.map(d => `<div class="day ${d[0] === t ? "today" : ""}">
    <input type="checkbox" id="p${d[0]}" data-d="${d[0]}" ${DB.plan[d[0]] ? "checked" : ""} aria-label="Fait">
    <span class="date note">${new Date(d[0]).toLocaleDateString("fr-FR", {weekday: "short", day: "numeric", month: "short"})}</span>
    <label for="p${d[0]}">${esc(d[1])}</label>
    ${d[2] === "Exam" ? `<a href="#examen">Examen</a>` : `<a href="#cours-${encodeURIComponent(d[2])}">Cours</a>`}</div>`).join("")}</div>`).join("")}`;
  app.querySelectorAll("[data-d]").forEach(c => c.onchange = () => { DB.plan[c.dataset.d] = c.checked; save(); });
}

/* ---------- Cours ---------- */
function courses(arg) {
  const t = arg && decodeURIComponent(arg), list = COURSES.filter(c => c.t === t);
  if (t && list.length) {
    app.innerHTML = `<p><a href="#cours">← Tous les cours</a></p><h1>Cours : ${esc(t)}</h1>
    ${list.map(c => `<article class="lesson"><h2>${esc(c.title)}</h2>${c.html}</article>`).join("")}
    <div class="actions"><button class="btn" id="read">J'ai lu ce cours</button><button class="btn ghost" onclick="print()">Imprimer ou PDF</button><a class="btn ghost" href="#themes-${encodeURIComponent(t)}">S'entraîner sur ce thème</a></div>`;
    $("#read").onclick = () => { DB.read[t] = today(); save(); $("#read").textContent = "Cours marqué comme lu"; };
    return;
  }
  const tps = [...new Set(COURSES.map(c => c.t))];
  app.innerHTML = `<h1>Cours</h1><p class="lead">Tout ce qu'il faut savoir pour l'épreuve nationale : notions, configurations VRP commentées, commandes de vérification et pièges. Lisez le cours, puis entraînez-vous sur le thème.</p>
  <div class="grid">${tps.map(t => `<a class="card" href="#cours-${encodeURIComponent(t)}"><h3>${esc(t)} ${DB.read[t] ? "✔" : ""}</h3><span>${COURSES.filter(c => c.t === t).map(c => esc(c.title)).join(" · ")}</span></a>`).join("")}</div>
  <h2>Pour l'épreuve régionale</h2><p>L'épreuve régionale est pratique : on configure des équipements pendant 4 heures. Les <a href="#tp">travaux pratiques corrigés</a> reprennent ces scénarios pas à pas.</p>`;
}

/* ---------- Travaux pratiques ---------- */
function labs(arg) {
  const n = arg !== undefined && arg !== "" ? +arg : null;
  if (n !== null && LABS[n]) {
    const l = LABS[n];
    app.innerHTML = `<p><a href="#tp">← Tous les TP</a></p><h1>${esc(l.title)}</h1><p class="lead">${esc(l.goal)}</p>
    <h2>Topologie et adressage</h2>${l.topo}
    <h2>Consignes</h2><ol>${l.tasks.map(x => `<li>${x}</li>`).join("")}</ol>
    <div class="actions"><button class="btn" id="sol">Afficher la correction</button><button class="btn ghost" id="dn">${DB.labs[n] ? "TP réussi ✔" : "J'ai réussi ce TP"}</button></div>
    <div id="solution" class="hide"><h2>Correction</h2>${l.solution}<h2>Vérifications</h2>${l.verify}${l.traps ? `<h2>Pièges</h2>${l.traps}` : ""}</div>`;
    $("#sol").onclick = () => $("#solution").classList.toggle("hide");
    $("#dn").onclick = () => { DB.labs[n] = today(); save(); $("#dn").textContent = "TP réussi ✔"; };
    return;
  }
  app.innerHTML = `<h1>Travaux pratiques corrigés</h1><p class="lead">L'épreuve régionale dure 4 heures : on configure tout un réseau à partir d'un cahier des charges. Faites ces TP sur le simulateur eNSP de Huawei ou sur du matériel réel, sans regarder la correction, puis vérifiez.</p>
  <div class="grid">${LABS.map((l, i) => `<a class="card" href="#tp-${i}"><h3>TP ${i + 1} · ${esc(l.title)} ${DB.labs[i] ? "✔" : ""}</h3><span>${esc(l.level)} · ${esc(l.goal)}</span></a>`).join("")}</div>
  <h2>Méthode pour l'épreuve</h2>
  <ol><li>Lisez tout le sujet et dessinez la topologie avec les adresses avant de taper une commande.</li>
  <li>Configurez couche par couche : noms et interfaces, VLAN et trunks, adresses IP, routage, puis services (DHCP, NAT, ACL) et sécurité.</li>
  <li>Vérifiez après chaque étape avec <code>display</code> et <code>ping</code> : une erreur trouvée tôt coûte 2 minutes, trouvée tard elle coûte 30.</li>
  <li>Enregistrez souvent avec <code>save</code>.</li>
  <li>Dans l'équipe de 3, répartissez les équipements ou les parties, et gardez 30 minutes pour tout vérifier ensemble.</li></ol>`;
}

/* ---------- Progression ---------- */
function progress() {
  const g = window.GEN_LIST.filter(([k]) => DB.gen[k]);
  app.innerHTML = `<h1>Ma progression</h1>
  <h2>Réussite par thème</h2><div class="rows">${TOPICS.map(t => { const s = topicStats(t); return `<div class="row"><span>${esc(t)}</span><span class="track"><i style="width:${s.pct}%"></i></span><b class="${s.pct >= 70 ? "ok" : s.seen ? "ko" : ""}">${s.seen ? s.pct + " %" : "–"}</b></div>`; }).join("")}</div>
  ${g.length ? `<h2>Générateur</h2><div class="rows">${g.map(([k, n]) => { const s = DB.gen[k], p = Math.round(s.ok / s.n * 100); return `<div class="row"><span>${esc(n)}</span><span class="track"><i style="width:${p}%"></i></span><b>${p} %</b></div>`; }).join("")}</div>` : ""}
  <h2>Commandes</h2><p>${Object.values(DB.cli).filter(Boolean).length} commande(s) réussie(s) sur ${window.CLI_TASKS.length}.</p>
  <h2>Sauvegarder ou transférer</h2><p class="note">Votre progression est enregistrée dans ce navigateur. Pour la transférer sur un autre appareil, copiez ce code puis collez-le là-bas.</p>
  <textarea id="exp" readonly>${esc(JSON.stringify(DB))}</textarea>
  <div class="actions"><button class="btn" id="cp">Copier</button></div>
  <textarea id="imp" placeholder="Collez ici un code de progression"></textarea>
  <div class="actions"><button class="btn ghost" id="im">Importer</button><button class="btn ghost" id="rs">Tout effacer</button></div><p id="msg" class="note"></p>`;
  $("#cp").onclick = async () => { try { await navigator.clipboard.writeText($("#exp").value); $("#msg").textContent = "Code copié."; } catch (e) { $("#exp").select(); $("#msg").textContent = "Sélectionnez le texte et copiez-le."; } };
  $("#im").onclick = () => { try { const d = JSON.parse($("#imp").value); if (!d.q) throw 0; DB = d; save(); $("#msg").textContent = "Progression importée."; } catch (e) { $("#msg").textContent = "Code invalide."; } };
  let arm = false; $("#rs").onclick = () => { if (!arm) { arm = true; $("#rs").textContent = "Confirmer l'effacement"; return; } localStorage.removeItem(KEY); DB = {q: {}, gen: {}, exams: [], plan: {}, cli: {}, days: [], read: {}, labs: {}}; progress(); };
}

/* ---------- Aide-mémoire ---------- */
function memo() {
  app.innerHTML = `<h1>Aide-mémoire des valeurs à connaître</h1><p class="lead">Les chiffres et valeurs par défaut qui reviennent sans cesse dans les questions. Relisez-les la veille de chaque épreuve.</p>
  <div class="actions"><button class="btn ghost" onclick="print()">Imprimer ou PDF</button></div>
  ${window.MEMO.map(([t, rows]) => `<h2>${esc(t)}</h2><table class="stack"><tbody>${rows.map(r => `<tr><td style="width:38%"><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>`).join("")}`;
}

/* ---------- Simulateur VRP ---------- */
let SIM = null, SIMHIST = [], SIMMISSION = 0;
function sim() {
  SIM ??= window.VRPSim.newSim();
  const M = window.SIM_MISSIONS;
  app.innerHTML = `<h1>Simulateur VRP</h1><p class="lead">Un terminal Huawei simplifié : les vues, les invites, la configuration qui se construit et les principaux <code>display</code>. Tapez <code>?</code> pour voir les commandes de la vue. Il ne fait pas circuler de paquets : pour les tests de bout en bout, utilisez eNSP.</p>
  <div class="chips">${M.map((m, i) => `<button class="chip ${i === SIMMISSION ? "on" : ""}" data-m="${i}">Mission ${i + 1} · ${esc(m.title)}</button>`).join("")}</div>
  <h2>${esc(M[SIMMISSION].task)}</h2>
  <div class="term" id="simterm"><div id="simlog" style="white-space:pre-wrap;max-height:380px;overflow:auto"></div><div class="line"><label id="simp"></label><input id="simin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Commande"></div></div>
  <div class="actions"><button class="btn" id="simck">Vérifier la mission</button><button class="btn ghost" id="simcfg">display current-configuration</button><button class="btn ghost" id="simrs">Repartir de zéro</button></div>
  <div id="simres"></div>`;
  const log = $("#simlog"), inp = $("#simin"), draw = () => { log.textContent = SIMHIST.join("\n"); log.scrollTop = log.scrollHeight; $("#simp").textContent = window.VRPSim.prompt(SIM); };
  draw(); inp.focus();
  let hi = -1; const typed = [];
  inp.onkeydown = e => {
    if (e.key === "Enter") { const v = inp.value; SIMHIST.push(window.VRPSim.prompt(SIM) + v); const out = window.VRPSim.exec(SIM, v); if (out) SIMHIST.push(out); if (v.trim()) typed.push(v); hi = typed.length; inp.value = ""; draw(); const d = today(); if (!DB.days.includes(d)) { DB.days.push(d); save(); } }
    if (e.key === "ArrowUp" && typed.length) { hi = Math.max(0, hi - 1); inp.value = typed[hi]; e.preventDefault(); }
    if (e.key === "ArrowDown" && typed.length) { hi = Math.min(typed.length, hi + 1); inp.value = typed[hi] || ""; e.preventDefault(); }
  };
  $("#simterm").onclick = () => inp.focus();
  $("#simcfg").onclick = () => { SIMHIST.push(window.VRPSim.render(SIM)); draw(); };
  $("#simrs").onclick = () => { SIM = window.VRPSim.newSim(); SIMHIST = []; draw(); $("#simres").innerHTML = ""; };
  $("#simck").onclick = () => { const r = M[SIMMISSION].check(SIM), ok = r.every(x => x[0]);
    $("#simres").innerHTML = `<div class="week">${r.map(x => `<div class="${x[0] ? "ok" : "ko"}">${x[0] ? "✔" : "✘"} ${esc(x[1])}</div>`).join("")}${ok ? `<p class="ok">Mission réussie.</p>` : ""}</div>`; };
  app.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { SIMMISSION = +b.dataset.m; sim(); });
}

go();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}
