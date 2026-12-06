/* Hand-built SVG artwork for the invitation. Every piece is generated here
   so the site has no raster image dependencies. */
(function () {
  const GOLD = '#b8914a', GOLD_L = '#e6c987', GOLD_D = '#8a6a2c';
  const MAROON = '#6b1424', MAROON_D = '#4a0c18', IVORY = '#f6eddc', IVORY_D = '#e8d9bd';
  const f = (n) => +n.toFixed(2);

  /* ---------- lace doily (tone-on-tone, used in corners) ---------- */
  function lace(color = '#9a2a3a', color2 = '#7d1a2b') {
    const c = 100, parts = [];
    const ring = (r, n, pr, fill) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        parts.push(`<circle cx="${f(c + r * Math.cos(a))}" cy="${f(c + r * Math.sin(a))}" r="${pr}" fill="${fill}"/>`);
      }
    };
    const petals = (r, n, len, w, fill, rot = 0) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 360 + rot;
        parts.push(`<ellipse cx="${c}" cy="${c - r}" rx="${w}" ry="${len}" fill="${fill}" transform="rotate(${f(a)} ${c} ${c})"/>`);
      }
    };
    // scalloped outer edge
    const n = 28, R = 96, rs = 7;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const x = c + R * Math.cos(a), y = c + R * Math.sin(a);
      d += i === 0 ? `M${f(x)} ${f(y)}` : `A${rs} ${rs} 0 0 1 ${f(x)} ${f(y)}`;
    }
    parts.push(`<path d="${d}Z" fill="none" stroke="${color}" stroke-width="2"/>`);
    ring(88, 56, 1.6, color);
    parts.push(`<circle cx="${c}" cy="${c}" r="82" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 3"/>`);
    petals(68, 18, 13, 5, 'none', 0);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 360;
      parts.push(`<path d="M${c} ${c - 52} Q${c + 9} ${c - 68} ${c} ${c - 80} Q${c - 9} ${c - 68} ${c} ${c - 52}Z" fill="none" stroke="${color}" stroke-width="1.6" transform="rotate(${a} ${c} ${c})"/>`);
      parts.push(`<path d="M${c} ${c - 56} L${c} ${c - 76}" stroke="${color2}" stroke-width="1" transform="rotate(${a} ${c} ${c})"/>`);
    }
    parts.push(`<circle cx="${c}" cy="${c}" r="50" fill="none" stroke="${color}" stroke-width="2"/>`);
    ring(45, 36, 1.4, color);
    petals(26, 12, 14, 6.5, color2, 15);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 360 + 15;
      parts.push(`<ellipse cx="${c}" cy="${c - 26}" rx="6.5" ry="14" fill="none" stroke="${color}" stroke-width="1.4" transform="rotate(${a} ${c} ${c})"/>`);
    }
    parts.push(`<circle cx="${c}" cy="${c}" r="10" fill="${color}"/><circle cx="${c}" cy="${c}" r="5" fill="${color2}"/>`);
    // leafy sprays reaching outward
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 30;
      parts.push(`<g transform="rotate(${a} ${c} ${c})" fill="${color}" opacity=".75">
        <path d="M${c} ${c - 100} q8 -14 0 -30 q-8 16 0 30z"/>
        <path d="M${c} ${c - 108} q14 -6 20 -20 q-16 2 -20 20z"/>
        <path d="M${c} ${c - 108} q-14 -6 -20 -20 q16 2 20 20z"/></g>`);
    }
    return `<svg viewBox="-40 -40 280 280" xmlns="http://www.w3.org/2000/svg">${parts.join('')}</svg>`;
  }

  /* ---------- wax seal ---------- */
  function seal() {
    let edge = '';
    const n = 40;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 48 + Math.sin(i * 2.7) * 1.6 + Math.cos(i * 1.3) * 1.2;
      edge += (i ? 'L' : 'M') + f(50 + r * Math.cos(a)) + ' ' + f(50 + r * Math.sin(a));
    }
    const leaf = (x, y, rot, s = 1) =>
      `<path d="M0 0 q5 -7 0 -15 q-5 8 0 15z" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;
    let sprig = '';
    for (let i = 0; i < 5; i++) {
      const y = 66 - i * 7;
      sprig += leaf(50, y, -42, 1 - i * 0.08) + leaf(50, y, 42, 1 - i * 0.08);
    }
    sprig += leaf(50, 30, 0, 0.8);
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sg" cx="40%" cy="35%" r="70%">
          <stop offset="0" stop-color="#fbf4e4"/><stop offset=".55" stop-color="#e9dcbd"/><stop offset="1" stop-color="#bfa679"/>
        </radialGradient>
        <radialGradient id="sg2" cx="60%" cy="65%" r="60%">
          <stop offset="0" stop-color="#d9c79f"/><stop offset="1" stop-color="#f3e8cf"/>
        </radialGradient>
      </defs>
      <path d="${edge}Z" fill="url(#sg)"/>
      <circle cx="50" cy="50" r="36" fill="url(#sg2)" stroke="#c7b183" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="31" fill="none" stroke="#d6c398" stroke-width=".8"/>
      <g fill="#b39a68" stroke="#9e8655" stroke-width=".4">
        <path d="M50 74 V26" stroke-width="1.4" fill="none"/>${sprig}
      </g>
    </svg>`;
  }

  function miniSeal() {
    let edge = '';
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2, r = 46 + Math.sin(i * 3.1) * 2.2;
      edge += (i ? 'L' : 'M') + f(50 + r * Math.cos(a)) + ' ' + f(50 + r * Math.sin(a));
    }
    return `<svg viewBox="0 0 100 100"><defs><radialGradient id="ms" cx="38%" cy="32%" r="75%">
      <stop offset="0" stop-color="#b8283c"/><stop offset=".6" stop-color="#7d1123"/><stop offset="1" stop-color="#4a0712"/></radialGradient></defs>
      <path d="${edge}Z" fill="url(#ms)"/><circle cx="50" cy="50" r="30" fill="none" stroke="#5a0a17" stroke-width="3"/>
      <text x="50" y="62" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="36" fill="#a01d31" stroke="#5a0a17" stroke-width=".6">H</text></svg>`;
  }

  /* ---------- hanging lantern ---------- */
  let lanternId = 0;
  function lantern() {
    const id = 'lg' + lanternId++;
    return `<svg viewBox="0 0 60 150" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${id}" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#fff4c9"/><stop offset=".45" stop-color="#ffc861"/><stop offset="1" stop-color="#e08a2a" stop-opacity=".2"/></radialGradient>
        <radialGradient id="${id}h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      </defs>
      <line x1="30" y1="0" x2="30" y2="46" stroke="${GOLD_D}" stroke-width="1.2"/>
      <circle cx="30" cy="96" r="30" fill="url(#${id}h)" class="halo"/>
      <circle cx="30" cy="48" r="3" fill="none" stroke="${GOLD}" stroke-width="1.5"/>
      <path d="M22 62 Q30 44 38 62Z" fill="${GOLD}" stroke="${GOLD_D}" stroke-width=".8"/>
      <rect x="19" y="61" width="22" height="4" rx="1" fill="${GOLD_D}"/>
      <path d="M19 65 L14 80 L17 112 L30 124 L43 112 L46 80 L41 65Z" fill="url(#${id})" stroke="${GOLD}" stroke-width="1.6" class="flame"/>
      <path d="M30 65 V124 M14 80 H46 M17 112 H43 M22 65 L19 112 M38 65 L41 112" stroke="${GOLD}" stroke-width="1" fill="none" opacity=".9"/>
      <path d="M24 124 L30 134 L36 124Z" fill="${GOLD}"/>
      <line x1="30" y1="134" x2="30" y2="146" stroke="${GOLD}" stroke-width="1.2"/>
      <circle cx="30" cy="147" r="2" fill="${GOLD}"/>
    </svg>`;
  }

  /* ---------- multifoil Mughal arch frame (landing) ---------- */
  function heroArch(H = 760) {
    const W = 400;
    // pointed arch, from (40,250) up to apex (200,70) down to (360,250)
    const pts = [];
    const N = 11;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      // two arcs meeting at apex for a pointed (ogee-ish) arch
      let x, y;
      if (t <= 0.5) {
        const u = t / 0.5, a = Math.PI - u * (Math.PI / 2);
        x = 200 + 160 * Math.cos(a); y = 250 - 180 * Math.sin(a) - (u > 0.85 ? (u - 0.85) * 60 : 0);
      } else {
        const u = (t - 0.5) / 0.5, a = Math.PI / 2 - u * (Math.PI / 2);
        x = 200 + 160 * Math.cos(a); y = 250 - 180 * Math.sin(a) - (u < 0.15 ? (0.15 - u) * 60 : 0);
      }
      pts.push([x, y]);
    }
    let d = `M40 ${H} L40 250`;
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i];
      const [px, py] = pts[i - 1];
      const r = Math.hypot(x - px, y - py) * 0.58;
      d += ` A${f(r)} ${f(r)} 0 0 0 ${f(x)} ${f(y)}`;
    }
    d += ` L360 ${H} Z`;
    const jaali = `<pattern id="jaali" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#efe2c9"/>
        <path d="M8 0 L16 8 L8 16 L0 8Z" fill="none" stroke="#dcc8a4" stroke-width="1.2"/>
        <circle cx="8" cy="8" r="2" fill="#e3d1b0"/></pattern>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>${jaali}
        <radialGradient id="archGlow" cx="50%" cy="30%" r="65%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#f8eedb"/><stop offset="1" stop-color="#f1e3c8"/></radialGradient>
        <linearGradient id="pillar" x1="0" x2="1"><stop offset="0" stop-color="#e7d6b6"/><stop offset=".5" stop-color="#f6ecd9"/><stop offset="1" stop-color="#e2cfab"/></linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#jaali)"/>
      <rect x="0" y="0" width="22" height="${H}" fill="url(#pillar)"/>
      <rect x="${W - 22}" y="0" width="22" height="${H}" fill="url(#pillar)"/>
      <path d="${d}" fill="url(#archGlow)" stroke="${GOLD}" stroke-width="3"/>
      <path d="${d}" fill="none" stroke="${GOLD_L}" stroke-width="1" transform="translate(200 ${H / 2}) scale(.955 ${f(1 - 22 / H)}) translate(-200 -${H / 2})"/>
      <g fill="${MAROON}" opacity=".75">
        <circle cx="200" cy="52" r="4"/><path d="M200 30 l4 10 -4 6 -4 -6z"/>
      </g>
    </svg>`;
  }

  /* ---------- Mughal mausoleum silhouette ---------- */
  function mosque(night = false) {
    const k = night ? 'n' : 'd';
    const body = night ? '#f7e4c4' : IVORY;
    const shade = night ? '#e9c993' : IVORY_D;
    const line = night ? '#c89a52' : '#c9ad7c';
    const win = night ? 'url(#warm' + k + ')' : '#e4d2ad';
    const minaret = (x, top, w) => `
      <path d="M${x - w / 2} 228 L${x - w / 2 + 2} ${top + 22} L${x + w / 2 - 2} ${top + 22} L${x + w / 2} 228Z" fill="url(#cyl${k})" stroke="${line}" stroke-width=".8"/>
      ${[0.3, 0.55, 0.8].map((p) => { const y = top + 22 + (228 - top - 22) * p; return `<rect x="${x - w / 2 - 3}" y="${f(y)}" width="${w + 6}" height="4" fill="${shade}" stroke="${line}" stroke-width=".6"/>`; }).join('')}
      <rect x="${x - w / 2 - 2}" y="${top + 14}" width="${w + 4}" height="9" fill="${body}" stroke="${line}" stroke-width=".7"/>
      <path d="M${x - w / 2 - 2} ${top + 14} Q${x} ${top - 6} ${x + w / 2 + 2} ${top + 14}Z" fill="${body}" stroke="${line}" stroke-width=".7"/>
      <line x1="${x}" y1="${top - 3}" x2="${x}" y2="${top - 12}" stroke="${line}" stroke-width="1"/>`;
    const chhatri = (x, y, s = 1) => `
      <g transform="translate(${x} ${y}) scale(${s})">
        <rect x="-11" y="0" width="22" height="14" fill="${shade}" stroke="${line}" stroke-width=".7"/>
        <path d="M-7 14 V5 Q0 -1 7 5 V14" fill="${win}"/>
        <path d="M-13 0 Q-12 -16 0 -22 Q12 -16 13 0Z" fill="${body}" stroke="${line}" stroke-width=".8"/>
        <line x1="0" y1="-22" x2="0" y2="-30" stroke="${line}"/></g>`;
    const cypress = (x, h) => `<ellipse cx="${x}" cy="${238 - h / 2}" rx="${h / 5.5}" ry="${h / 2}" fill="${night ? '#d8b98a' : '#e6d6b8'}" opacity=".9"/>`;
    const lamps = night
      ? Array.from({ length: 9 }, (_, i) => {
          const t = i / 8, y = 240 + t * 22, xl = 188 - t * 50, xr = 212 + t * 50;
          return `<circle cx="${f(xl)}" cy="${f(y)}" r="${f(1.2 + t)}" fill="#ffcf6b" class="pool-lamp"/><circle cx="${f(xr)}" cy="${f(y)}" r="${f(1.2 + t)}" fill="#ffcf6b" class="pool-lamp"/>`;
        }).join('')
      : '';
    return `<svg viewBox="0 0 400 265" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dome${night ? 'n' : 'd'}" x1="0" x2="1"><stop offset="0" stop-color="${shade}"/><stop offset=".45" stop-color="#fffaf0"/><stop offset="1" stop-color="${shade}"/></linearGradient>
        <linearGradient id="cyl${k}" x1="0" x2="1"><stop offset="0" stop-color="${shade}"/><stop offset=".5" stop-color="${body}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
        <linearGradient id="pool${k}" y1="0" y2="1"><stop offset="0" stop-color="${night ? '#f2c37a' : '#dfe3dc'}"/><stop offset="1" stop-color="${night ? '#c77d3c' : '#c9d2cf'}"/></linearGradient>
        <radialGradient id="warm${k}" cx="50%" cy="70%" r="70%"><stop offset="0" stop-color="#fff0b8"/><stop offset=".6" stop-color="#f5b14f"/><stop offset="1" stop-color="#c46c26"/></radialGradient>
      </defs>
      ${cypress(70, 60)}${cypress(330, 60)}${cypress(100, 46)}${cypress(300, 46)}
      ${minaret(42, 60, 16)}${minaret(358, 60, 16)}
      <rect x="18" y="226" width="364" height="14" fill="${shade}" stroke="${line}" stroke-width=".8"/>
      <rect x="104" y="132" width="192" height="96" fill="${body}" stroke="${line}" stroke-width="1"/>
      <path d="M104 132 L114 124 H286 L296 132Z" fill="${shade}" stroke="${line}" stroke-width=".8"/>
      <rect x="168" y="138" width="64" height="90" fill="${shade}" stroke="${line}" stroke-width=".8"/>
      <path d="M178 228 V176 Q200 140 222 176 V228Z" fill="${win}" stroke="${line}" stroke-width="1"/>
      ${[118, 142, 236, 260].map((x) => `<path d="M${x} 180 V164 Q${x + 11} 150 ${x + 22} 164 V180Z" fill="${win}" stroke="${line}" stroke-width=".7"/><path d="M${x} 222 V204 Q${x + 11} 190 ${x + 22} 204 V222Z" fill="${win}" stroke="${line}" stroke-width=".7"/>`).join('')}
      ${chhatri(124, 110, 1)}${chhatri(276, 110, 1)}
      <rect x="160" y="112" width="80" height="16" fill="${shade}" stroke="${line}" stroke-width=".8"/>
      <path d="M156 114 C140 86 160 56 200 38 C240 56 260 86 244 114Z" fill="url(#dome${night ? 'n' : 'd'})" stroke="${line}" stroke-width="1.2"/>
      <path d="M200 38 V14" stroke="${GOLD}" stroke-width="2"/>
      <circle cx="200" cy="26" r="3" fill="${GOLD}"/><path d="M196 12 a5 5 0 1 0 8 0 a4 4 0 1 1 -8 0z" fill="${GOLD}"/>
      <polygon points="184,240 216,240 272,265 128,265" fill="url(#pool${k})"/>
      ${lamps}
    </svg>`;
  }

  /* ---------- preloader arch with lantern ---------- */
  function preArch() {
    let d = 'M20 170 V80';
    const N = 7;
    for (let i = 1; i <= N; i++) {
      const a = Math.PI - (i / N) * Math.PI;
      const x = 80 + 60 * Math.cos(a), y = 80 - 62 * Math.sin(a);
      d += ` A10 10 0 0 1 ${f(x)} ${f(y)}`;
    }
    d += ' V170';
    return `<svg viewBox="0 0 160 190" xmlns="http://www.w3.org/2000/svg">
      <path d="${d}" fill="none" stroke="${GOLD}" stroke-width="1.4" class="pl-arch"/>
      <line x1="0" y1="172" x2="160" y2="172" stroke="${GOLD}" stroke-width="1" class="pl-base"/>
      <line x1="80" y1="20" x2="80" y2="72" stroke="${GOLD}" stroke-width=".8" stroke-dasharray="2 3"/>
      <g class="pl-lantern">
        <circle cx="80" cy="96" r="26" fill="#ffcf75" opacity=".12" class="pl-glow"/>
        <path d="M72 76 h16 l6 10 v20 l-14 12 l-14 -12 v-20z" fill="none" stroke="${GOLD_L}" stroke-width="1.4"/>
        <circle cx="80" cy="96" r="5" fill="#ffd98a" class="pl-flame"/>
      </g>
    </svg>`;
  }

  function divider() {
    return `<svg viewBox="0 0 220 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${GOLD}" stroke-width="1">
      <path d="M4 12 H78"/><path d="M142 12 H216"/>
      <path d="M78 12 q10 -10 20 0 q-10 10 -20 0z" fill="${GOLD_L}" opacity=".6"/>
      <path d="M142 12 q-10 -10 -20 0 q10 10 20 0z" fill="${GOLD_L}" opacity=".6"/>
      <path d="M110 3 l7 9 -7 9 -7 -9z" fill="${MAROON}" stroke="${GOLD}"/>
      <circle cx="96" cy="12" r="1.8" fill="${GOLD}"/><circle cx="124" cy="12" r="1.8" fill="${GOLD}"/>
    </svg>`;
  }

  function crown() {
    return `<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg">
      <g fill="${MAROON}" stroke="${GOLD}" stroke-width=".8">
        <path d="M70 6 C58 20 50 26 30 30 C48 34 58 40 70 56 C82 40 92 34 110 30 C90 26 82 20 70 6Z" fill="#8f2033"/>
        <path d="M70 16 C64 24 60 28 50 30 C60 32 64 36 70 46 C76 36 80 32 90 30 C80 28 76 24 70 16Z" fill="${GOLD_L}"/>
        <circle cx="70" cy="31" r="4" fill="${MAROON}"/>
      </g>
      <g fill="none" stroke="${GOLD}" stroke-width="1">
        <path d="M30 30 C18 22 8 30 2 26"/><path d="M110 30 C122 22 132 30 138 26"/>
        <path d="M30 30 C18 38 8 30 2 34"/><path d="M110 30 C122 38 132 30 138 34"/>
      </g>
    </svg>`;
  }

  /* ---------- jharokha (balcony window) ---------- */
  function jharokha() {
    return `<svg viewBox="0 0 160 260" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="jh" x1="0" x2="1"><stop offset="0" stop-color="#e5d3b1"/><stop offset=".5" stop-color="#faf3e4"/><stop offset="1" stop-color="#dfcaa3"/></linearGradient>
        <radialGradient id="jhIn" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#fffbf2"/><stop offset="1" stop-color="#f1e4c9"/></radialGradient>
      </defs>
      <path d="M80 4 v-4" stroke="${GOLD}" stroke-width="2"/>
      <path d="M40 46 C40 22 62 8 80 6 C98 8 120 22 120 46Z" fill="url(#jh)" stroke="#c4a674" stroke-width="1.2"/>
      <path d="M58 46 C58 30 70 20 80 18 C90 20 102 30 102 46" fill="none" stroke="#d2b88a" stroke-width=".8"/>
      <rect x="22" y="46" width="116" height="12" fill="url(#jh)" stroke="#c4a674"/>
      <path d="M14 58 H146 L138 66 H22Z" fill="#ead9b8" stroke="#c4a674"/>
      ${[30, 60, 90, 120].map((x) => `<rect x="${x - 3}" y="47" width="6" height="10" fill="${MAROON}" opacity=".55"/>`).join('')}
      <rect x="18" y="66" width="18" height="150" fill="url(#jh)" stroke="#c4a674"/>
      <rect x="124" y="66" width="18" height="150" fill="url(#jh)" stroke="#c4a674"/>
      ${[80, 110, 140, 170, 200].map((y) => `<rect x="22" y="${y}" width="10" height="16" fill="#e8d6b4" stroke="#cdb183" stroke-width=".6"/><rect x="128" y="${y}" width="10" height="16" fill="#e8d6b4" stroke="#cdb183" stroke-width=".6"/><circle cx="27" cy="${y + 8}" r="2" fill="${MAROON}" opacity=".6"/><circle cx="133" cy="${y + 8}" r="2" fill="${MAROON}" opacity=".6"/>`).join('')}
      <path d="M36 216 V110 C36 84 58 72 80 70 C102 72 124 84 124 110 V216Z" fill="url(#jhIn)" stroke="${GOLD}" stroke-width="1.6"/>
      <path d="M42 212 V112 C42 90 60 79 80 77 C100 79 118 90 118 112 V212Z" fill="none" stroke="#d9c08f" stroke-width=".8"/>
      <path d="M10 216 H150 L144 228 H16Z" fill="#ead9b8" stroke="#c4a674"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${22 + i * 13.5}" y="228" width="7" height="14" fill="url(#jh)" stroke="#c4a674" stroke-width=".6"/>`).join('')}
      <path d="M18 242 H142 L126 258 H34Z" fill="#e2cda6" stroke="#c4a674"/>
      <path d="M60 258 L80 260 L100 258" stroke="${MAROON}" stroke-width="1" fill="none" opacity=".6"/>
    </svg>`;
  }

  /* ---------- flower garland ---------- */
  function garland() {
    let s = '';
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = 10 + t * 300, y = 10 + Math.sin(t * Math.PI) * 44;
      const big = i % 3 === 0;
      s += big
        ? `<g transform="translate(${f(x)} ${f(y)})"><circle r="6" fill="#f4ead8" stroke="#d8c39e" stroke-width=".6"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-3.5" rx="2.4" ry="3.6" fill="#fbf5e9" transform="rotate(${a})"/>`).join('')}<circle r="1.8" fill="${GOLD}"/></g>`
        : `<circle cx="${f(x)}" cy="${f(y)}" r="${i % 3 === 1 ? 3.4 : 3}" fill="${i % 2 ? '#8f1d32' : '#f0e3c8'}" stroke="#6b1424" stroke-width="${i % 2 ? 0 : 0.4}"/>`;
    }
    return `<svg viewBox="0 0 320 70" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10 Q160 98 310 10" fill="none" stroke="#7a8b4c" stroke-width="1"/>
      ${s}
      ${[60, 160, 260].map((x) => { const t = (x - 10) / 300; const y = 10 + Math.sin(t * Math.PI) * 44; return `<path d="M${x} ${f(y)} q-6 8 -2 14 M${x} ${f(y)} q6 8 2 14" stroke="#7a8b4c" fill="none"/><circle cx="${x - 2}" cy="${f(y + 15)}" r="2.6" fill="#8f1d32"/><circle cx="${x + 2}" cy="${f(y + 15)}" r="2.6" fill="#8f1d32"/>`; }).join('')}
    </svg>`;
  }

  /* ---------- hanging flower strings ---------- */
  function strings() {
    let s = '';
    const cols = [8, 22, 36, 64, 78, 92];
    cols.forEach((pc, k) => {
      const x = pc * 4, len = 70 + ((k * 37) % 4) * 22;
      let beads = '';
      for (let y = 6; y < len; y += 9) {
        const r = (y / 9) % 3 === 0 ? 3.6 : 2.6;
        beads += `<circle cx="${x}" cy="${y}" r="${r}" fill="${(y / 9) % 3 === 0 ? '#f3e7cf' : (y / 9) % 3 === 1 ? '#8f1d32' : '#d6b06a'}"/>`;
      }
      beads += `<g transform="translate(${x} ${len + 6})">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cy="-4" rx="2.6" ry="4.5" fill="#9b2338" transform="rotate(${a})"/>`).join('')}<circle r="2" fill="${GOLD}"/></g>`;
      s += `<g class="str" style="transform-origin:${x}px 0px"><line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="#b99a62" stroke-width=".7"/>${beads}</g>`;
    });
    return `<svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }

  function cornerFlower() {
    const rose = (x, y, r, c1, c2) => `<g transform="translate(${x} ${y})">
      <circle r="${r}" fill="${c1}"/>
      <path d="M${-r * 0.6} 0 a${r * 0.6} ${r * 0.6} 0 1 1 ${r * 1.2} 0" fill="none" stroke="${c2}" stroke-width="1"/>
      <path d="M${-r * 0.35} ${r * 0.15} a${r * 0.35} ${r * 0.35} 0 1 0 ${r * 0.7} 0" fill="none" stroke="${c2}" stroke-width="1"/>
      <circle r="${r * 0.18}" fill="${c2}"/></g>`;
    return `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 88 L2 10 L80 88Z" fill="#efe1c6" stroke="${GOLD}" stroke-width="1"/>
      <g fill="#7a8b4c" opacity=".85"><ellipse cx="20" cy="46" rx="4" ry="10" transform="rotate(-30 20 46)"/><ellipse cx="44" cy="72" rx="4" ry="10" transform="rotate(60 44 72)"/><ellipse cx="10" cy="30" rx="3" ry="8"/></g>
      ${rose(18, 66, 13, '#f6ecd9', '#c8a978')}${rose(36, 52, 9, '#ead3c2', '#b98a6a')}${rose(12, 40, 7, '#8f1d32', '#5c0c1b')}${rose(52, 76, 6, '#8f1d32', '#5c0c1b')}
      ${[[26, 28], [30, 80], [60, 82], [8, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#9b2338"/>`).join('')}
    </svg>`;
  }

  function heartOutline() {
    return `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
      <path d="${HEART}" fill="none" stroke="${GOLD}" stroke-width="3.2"/>
      <path d="${HEART}" fill="none" stroke="${GOLD_L}" stroke-width="1" transform="translate(100 90) scale(.93) translate(-100 -90)"/>
    </svg>`;
  }
  const HEART = 'M100 172 C60 140 6 104 6 56 C6 26 30 6 58 6 C78 6 92 18 100 32 C108 18 122 6 142 6 C170 6 194 26 194 56 C194 104 140 140 100 172Z';

  /* ---------- Valima thaal (plate with dishes) ---------- */
  function thaal() {
    const petals = Array.from({ length: 16 }, (_, i) => `<path d="M100 22 q8 6 0 14 q-8 -8 0 -14z" fill="#e9d3a6" stroke="${GOLD}" stroke-width=".6" transform="rotate(${i * 22.5} 100 60)"/>`).join('');
    return `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="66" rx="92" ry="44" fill="#f1e2c3" stroke="${GOLD}" stroke-width="1.5"/>
      <ellipse cx="100" cy="64" rx="80" ry="37" fill="#f8eedb" stroke="#d6b98a"/>
      <g transform="translate(0 4) scale(1 .62) translate(0 37)">${petals}</g>
      <ellipse cx="100" cy="62" rx="28" ry="15" fill="#fff6e3" stroke="${GOLD}"/>
      <ellipse cx="100" cy="60" rx="22" ry="10" fill="#f2c36b"/>
      ${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${f(86 + (i * 7) % 28)}" cy="${f(56 + (i * 3) % 8)}" rx="2.6" ry="1.1" fill="#fff3d0"/>`).join('')}
      <circle cx="98" cy="58" r="2.4" fill="#7a8b4c"/><circle cx="106" cy="61" r="2" fill="#8f1d32"/>
      ${[[48, 62], [152, 62], [100, 92]].map(([x, y], k) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" fill="#fff6e3" stroke="${GOLD}"/><ellipse cx="${x}" cy="${y - 1}" rx="11" ry="5.5" fill="${['#a3352d', '#e2a53e', '#efe4c4'][k]}"/>`).join('')}
      ${[[70, 36], [130, 36]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-6 2 q6 6 12 0z" fill="${GOLD}"/><path d="M0 -1 q-3 -6 0 -10 q3 4 0 10z" fill="#ffb347"/><circle cy="-5" r="6" fill="#ffd27a" opacity=".3"/></g>`).join('')}
      ${[[30, 40], [170, 40], [36, 90], [164, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#9b2338"/><circle cx="${x + 5}" cy="${y + 2}" r="2.6" fill="#f3e7cf"/>`).join('')}
    </svg>`;
  }

  function family() {
    return `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 60)">
        ${Array.from({ length: 12 }, (_, i) => `<ellipse cy="-36" rx="7" ry="16" fill="#efe0c0" stroke="${GOLD}" stroke-width=".7" transform="rotate(${i * 30})"/>`).join('')}
        ${Array.from({ length: 12 }, (_, i) => `<ellipse cy="-22" rx="5" ry="10" fill="#9b2338" opacity=".85" transform="rotate(${i * 30 + 15})"/>`).join('')}
        <circle r="17" fill="#fbf4e6" stroke="${GOLD}" stroke-width="1.4"/>
        <text y="9" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="26" fill="${MAROON}">H</text>
      </g>
    </svg>`;
  }

  function moon() {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="mg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
      <linearGradient id="mf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs>
      <circle cx="50" cy="50" r="48" fill="url(#mg)"/>
      <path d="M62 18 A34 34 0 1 0 74 74 A28 28 0 1 1 62 18Z" fill="url(#mf)"/>
    </svg>`;
  }

  /* ---------- lace trims along envelope flap edges ---------- */
  // scalloped lace following a straight edge from (x1,y1) to (x2,y2), lace hanging to the given side
  function laceEdge(x1, y1, x2, y2, side, col, n) {
    const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const step = len / n;
    let s = `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(ang)}) scale(1 ${side})">`;
    s += `<rect x="0" y="0" width="${f(len)}" height="5" fill="${col}" opacity=".55"/>`;
    for (let i = 0; i < n; i++) {
      const cx = i * step + step / 2;
      s += `<path d="M${f(cx - step / 2)} 5 A${f(step / 2)} ${f(step / 2.2)} 0 0 0 ${f(cx + step / 2)} 5" fill="none" stroke="${col}" stroke-width="1.6"/>`;
      s += `<circle cx="${f(cx)}" cy="${f(5 + step / 4)}" r="${f(step / 7)}" fill="none" stroke="${col}" stroke-width="1"/>`;
      s += `<circle cx="${f(cx)}" cy="${f(6 + step / 2.1)}" r="1.4" fill="${col}"/>`;
      if (i % 2 === 0) s += `<path d="M${f(cx)} 2 q4 -6 0 -12 q-4 6 0 12z" fill="${col}" opacity=".7"/>`;
    }
    return s + '</g>';
  }
  function embroidery(cx, cy, r, col) {
    let s = `<g transform="translate(${cx} ${cy})" fill="none" stroke="${col}" stroke-width="1.3">`;
    for (let i = 0; i < 8; i++) s += `<path d="M0 0 q${r * 0.35} ${-r * 0.5} 0 ${-r} q${-r * 0.35} ${r * 0.5} 0 ${r}z" transform="rotate(${i * 45})"/>`;
    s += `<circle r="${r * 0.22}" fill="${col}"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M0 ${-r * 1.15} q${r * 0.5} ${-r * 0.4} ${r * 0.2} ${-r * 0.9}" transform="rotate(${i * 60 + 30})"/>`;
    return s + '</g>';
  }
  function topLace() {
    // flap occupies the full box (viewBox 100x100 stretched), V meets at (50,100)
    const c = '#a3384a';
    return `<svg viewBox="0 0 400 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      ${laceEdge(0, 0, 200, 400, -1, c, 18)}${laceEdge(400, 0, 200, 400, 1, c, 18)}
      ${embroidery(200, 150, 46, c)}${embroidery(120, 70, 30, c)}${embroidery(280, 70, 30, c)}${embroidery(200, 40, 22, c)}
      <path d="M60 30 C110 90 150 110 200 120 C250 110 290 90 340 30" fill="none" stroke="${c}" stroke-width="1.2" opacity=".8"/>
    </svg>`;
  }
  function bottomLace() {
    const c = '#93283b';
    return `<svg viewBox="0 0 400 400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      ${embroidery(70, 330, 34, c)}${embroidery(330, 330, 34, c)}${embroidery(200, 360, 26, c)}
      <path d="M20 390 C80 300 140 290 200 250 C260 290 320 300 380 390" fill="none" stroke="${c}" stroke-width="1.2" opacity=".8"/>
    </svg>`;
  }
  function liningLace() {
    const c = '#e2d3b8';
    let s = '';
    for (let y = 0; y < 5; y++) for (let x = 0; x < 4; x++) s += embroidery(50 + x * 100 + (y % 2) * 50, 50 + y * 90, 28, c);
    return `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  }

  /* ---------- maroon florals hugging the hero arch ---------- */
  function heroFlowers(H = 760) {
    const rose = (x, y, r, c = '#8f1d32', c2 = '#5c0c1b') => `<g transform="translate(${x} ${y})">
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="${-r * 0.55}" rx="${r * 0.5}" ry="${r * 0.62}" fill="${c}" transform="rotate(${a})"/>`).join('')}
      <circle r="${r * 0.45}" fill="${c2}"/><path d="M${-r * 0.25} 0 a${r * 0.25} ${r * 0.25} 0 1 1 ${r * 0.5} 0" stroke="${c}" fill="none" stroke-width="1"/></g>`;
    const leaf = (x, y, a, s = 1, c = '#9b3b4a') => `<ellipse cx="${x}" cy="${y}" rx="${3.2 * s}" ry="${8 * s}" fill="${c}" opacity=".85" transform="rotate(${a} ${x} ${y})"/>`;
    const cluster = (x, y, k) => rose(x, y, 9) + rose(x + 16 * k, y + 10, 6.5, '#a8344a') + rose(x - 6 * k, y + 20, 5, '#f1e2c8', '#c9ab7c') +
      leaf(x + 22 * k, y - 6, 40 * k) + leaf(x - 14 * k, y - 4, -50 * k) + leaf(x + 6 * k, y + 30, 10 * k, 0.9) + `<circle cx="${x + 28 * k}" cy="${y + 18}" r="2.2" fill="#8f1d32"/><circle cx="${x - 18 * k}" cy="${y + 14}" r="1.8" fill="#8f1d32"/>`;
    let side = '';
    for (let i = 0; 280 + i * 52 < H - 60; i++) {
      const y = 280 + i * 52;
      side += leaf(10, y, 20 + (i % 2) * 140, 1.1) + leaf(390, y + 20, -20 - (i % 2) * 140, 1.1);
      if (i % 2 === 0) side += rose(12, y + 22, 5.5, '#8f1d32') + rose(388, y + 4, 5.5, '#8f1d32');
    }
    return `<svg viewBox="0 0 400 ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      ${cluster(36, 26, 1)}${cluster(364, 26, -1)}${cluster(14, 150, 1)}${cluster(386, 150, -1)}${cluster(120, 12, 1)}${cluster(280, 12, -1)}${side}
    </svg>`;
  }
  function roseBank() {
    const rose = (x, y, r) => `<g transform="translate(${x} ${y})">
      <circle r="${r}" fill="#f4e8d2" stroke="#d6bf98" stroke-width=".8"/>
      <path d="M${-r * 0.7} ${r * 0.1} a${r * 0.7} ${r * 0.6} 0 1 1 ${r * 1.4} 0" fill="none" stroke="#d2b88e" stroke-width="1"/>
      <path d="M${-r * 0.4} ${r * 0.2} a${r * 0.4} ${r * 0.35} 0 1 0 ${r * 0.8} 0" fill="none" stroke="#c9ab7c" stroke-width="1"/>
      <circle r="${r * 0.18}" fill="#d8bf93"/></g>`;
    const red = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8f1d32"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#5c0c1b"/>`;
    return `<svg viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      ${rose(18, 62, 22)}${rose(54, 76, 16)}${red(40, 40, 6)}${red(80, 82, 5)}${rose(8, 30, 12)}
      ${rose(382, 62, 22)}${rose(346, 76, 16)}${red(360, 40, 6)}${red(320, 82, 5)}${rose(392, 30, 12)}
    </svg>`;
  }

  function laceCorner() {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = (i / 4) * 90;
      s += `<ellipse cx="0" cy="-34" rx="8" ry="16" fill="#f3e6cc" stroke="${GOLD}" stroke-width=".8" transform="rotate(${a + 90})"/>`;
    }
    return `<svg viewBox="-10 -10 60 60" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 0)">${s}
      <circle r="12" fill="#f6ecd8" stroke="${GOLD}"/><circle r="5" fill="#9b2338"/></g></svg>`;
  }
  function quill() {
    let barbs = '';
    for (let i = 0; i < 22; i++) {
      const t = i / 21, x = 20 + t * 110, y = 110 - t * 95;
      barbs += `<path d="M${f(x)} ${f(y)} l${f(-14 + t * 4)} ${f(-6 - t * 6)}" stroke="#e7dccb" stroke-width="2.4"/><path d="M${f(x)} ${f(y)} l${f(10 - t * 2)} ${f(8 + t * 4)}" stroke="#efe6d6" stroke-width="2.4"/>`;
    }
    return `<svg viewBox="0 0 150 130" xmlns="http://www.w3.org/2000/svg">${barbs}
      <path d="M8 124 L130 14" stroke="#cdb48a" stroke-width="1.6"/><path d="M8 124 l6 -12 3 4z" fill="${GOLD_D}"/></svg>`;
  }
  function stationery() {
    return `<svg viewBox="0 0 400 140" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="120" rx="170" ry="16" fill="rgba(0,0,0,.25)"/>
      <path d="M40 112 Q200 90 360 112 L350 124 Q200 104 50 124Z" fill="${GOLD}" opacity=".7"/>
      <g transform="translate(230 60) rotate(-8)"><rect width="110" height="58" rx="3" fill="#8f1d32" stroke="#5c0c1b"/><path d="M0 0 L55 34 L110 0" fill="#a3283d" stroke="#5c0c1b"/><circle cx="55" cy="34" r="9" fill="#efe3c8"/></g>
      <g transform="translate(250 40) rotate(10)"><rect width="100" height="52" rx="3" fill="#f3e7d0" stroke="#d6bf98"/><path d="M0 0 L50 30 L100 0" fill="none" stroke="#d6bf98"/></g>
      <g transform="translate(150 36)"><path d="M0 70 C-4 40 6 30 18 28 C30 30 40 40 36 70Z" fill="#f4ead6" stroke="#d6bf98"/><rect x="8" y="18" width="20" height="12" rx="3" fill="${GOLD}"/><ellipse cx="18" cy="18" rx="12" ry="4" fill="#d9b864"/></g>
      <g transform="translate(110 18)"><rect x="-4" y="40" width="8" height="54" fill="#efe3c8" stroke="#cdb48a"/><path d="M-10 94 h20 l-4 8 h-12z" fill="${GOLD}"/><circle cy="34" r="7" fill="${GOLD}"/></g>
      ${[[60, 98, 14], [84, 104, 10], [340, 104, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4e8d2" stroke="#d6bf98"/><circle cx="${x}" cy="${y}" r="${r * 0.35}" fill="#d8bf93"/>`).join('')}
      <circle cx="98" cy="90" r="7" fill="#8f1d32"/>
    </svg>`;
  }

  const ART = {
    seal, miniSeal, topLace, bottomLace, liningLace, heroFlowers, roseBank, laceCorner, quill, stationery, lantern, heroArch, preArch, divider, crown, jharokha, garland, strings,
    cornerFlower, heartOutline, thaal, family, moon,
    mosque: () => mosque(false),
    mosqueNight: () => mosque(true),
  };

  window.ART = ART;
  window.HEART_PATH = HEART;
  window.LACE_SVG = lace();

  document.querySelectorAll('[data-svg]').forEach((el) => {
    const fn = ART[el.dataset.svg];
    if (fn) el.innerHTML = fn();
  });
  // lace corners & damask use the same generated SVG as a CSS background
  const laceUrl = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(window.LACE_SVG) + '")';
  document.documentElement.style.setProperty('--lace', laceUrl);
  const heartSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" preserveAspectRatio="none"><path d="' + HEART + '" fill="#000"/></svg>';
  document.documentElement.style.setProperty('--heart-mask', 'url("data:image/svg+xml;utf8,' + encodeURIComponent(heartSvg) + '")');
})();
