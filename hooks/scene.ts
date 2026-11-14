// The cartoon winter scene: a decorated tree and a waving snowman on the left,
// a gingerbread cottage on the right, a sleigh flying across the sky and
// chunky snowflakes tumbling down. All of it is drawn here, no assets.

const INK = '#3b2622' // cartoon outline

function rng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function starPath(cx: number, cy: number, ro: number, ri: number, n = 5): string {
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? ro : ri
    const a = (Math.PI / n) * i - Math.PI / 2
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }
  return d + 'Z'
}

// A four-point twinkle.
function sparkle(x: number, y: number, s: number): string {
  return `M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s}Z`
}

function stars(): string {
  const r = rng(77)
  let out = ''
  for (let i = 0; i < 36; i++) {
    const x = Math.round(r() * 1600)
    const y = Math.round(20 + r() * 380)
    const s = (4 + r() * 8).toFixed(1)
    const dur = (1.6 + r() * 2.6).toFixed(1)
    const delay = (-r() * 4).toFixed(1)
    out += `<path class="twinkle" style="animation-duration:${dur}s;animation-delay:${delay}s" d="${sparkle(x, y, Number(s))}"/>`
  }
  return `<g class="stars">${out}</g>`
}

function snow(): string {
  const r = rng(1225)
  let out = ''
  for (let i = 0; i < 150; i++) {
    const x = Math.round(r() * 1600)
    const dur = (13 + r() * 15).toFixed(1)
    const delay = (-r() * 28).toFixed(1)
    const drift = 1 + Math.floor(r() * 3)
    const isFlake = i % 3 === 0
    const inner = isFlake
      ? `<g class="spin" style="animation-duration:${(5 + r() * 8).toFixed(1)}s"><use href="#flk" transform="translate(${x} 0) scale(${(0.6 + r() * 0.9).toFixed(2)})"/></g>`
      : `<circle class="dot" cx="${x}" cy="0" r="${(2.5 + r() * r() * 5).toFixed(1)}"/>`
    out += `<g class="f d${drift}" style="animation-duration:${dur}s;animation-delay:${delay}s">${inner}</g>`
  }
  return out
}

function tree(cx: number, base: number, h: number, lights: boolean): string {
  const w = h * 0.62
  const tiers = [0.08, 0.34, 0.58]
  let body = ''
  let caps = ''
  tiers.forEach((t, i) => {
    const top = base - h + t * h
    const half = w * (0.32 + i * 0.17)
    const bottom = top + h * 0.36
    body += `<path class="pine" d="M${cx} ${top} L${cx + half} ${bottom} Q${cx + half * 0.5} ${bottom + 14} ${cx} ${bottom - 2} Q${cx - half * 0.5} ${bottom + 14} ${cx - half} ${bottom} Z"/>`
    caps += `<path class="snowcap" d="M${cx} ${top + 2} L${cx + half * 0.34} ${top + h * 0.12} Q${cx + half * 0.15} ${top + h * 0.15} ${cx} ${top + h * 0.11} Q${cx - half * 0.15} ${top + h * 0.15} ${cx - half * 0.34} ${top + h * 0.12} Z"/>`
  })
  const trunk = `<rect class="trunk" x="${cx - h * 0.06}" y="${base - h * 0.1}" width="${h * 0.12}" height="${h * 0.11}" rx="4"/>`
  if (!lights) {
    return trunk + body + caps
  }
  // Ornaments, a garland of lights and a star on top.
  const r = rng(cx)
  const colors = ['#e23a46', '#f4c142', '#3d8fe0', '#c45ad6', '#ff8a3d']
  let balls = ''
  let bulbs = ''
  tiers.forEach((t, i) => {
    const top = base - h + t * h
    const half = w * (0.32 + i * 0.17)
    const y = top + h * 0.3
    for (let k = 0; k < 2 + i; k++) {
      const x = cx - half * 0.7 + (half * 1.4 * (k + 0.5)) / (2 + i) + (r() - 0.5) * 8
      const c = colors[(i * 3 + k) % colors.length]
      balls += `<circle class="ball" cx="${x.toFixed(1)}" cy="${(y + (r() - 0.5) * 10).toFixed(1)}" r="${(h * 0.03).toFixed(1)}" fill="${c}"/><circle cx="${(x - 3).toFixed(1)}" cy="${(y - 4).toFixed(1)}" r="2.6" fill="#ffffff" opacity=".8"/>`
    }
    const gy = top + h * 0.2
    bulbs += `<path class="garland" d="M${cx - half * 0.62} ${gy - 6} Q${cx} ${gy + 26} ${cx + half * 0.62} ${gy + 2}"/>`
    for (let k = 0; k < 5; k++) {
      const p = k / 4
      const bx = cx - half * 0.62 + half * 1.24 * p
      const by = (1 - p) * (1 - p) * (gy - 6) + 2 * (1 - p) * p * (gy + 26) + p * p * (gy + 2)
      bulbs += `<circle class="bulb b${(k + i) % 3}" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="${colors[(k + i * 2) % colors.length]}"/>`
    }
  })
  const topY = base - h + 0.08 * h
  const star = `<g class="topstar"><path class="glow" d="${starPath(cx, topY - 4, 34, 15)}"/><path class="starfill" d="${starPath(cx, topY - 4, 24, 10)}"/></g>`
  return trunk + body + caps + bulbs + balls + star
}

function present(x: number, base: number, w: number, h: number, box: string, ribbon: string): string {
  const top = base - h
  return `<g class="present"><rect x="${x}" y="${top}" width="${w}" height="${h}" rx="4" fill="${box}"/><rect x="${x + w / 2 - 5}" y="${top}" width="10" height="${h}" fill="${ribbon}" stroke="none"/><rect x="${x}" y="${top + h * 0.38}" width="${w}" height="9" fill="${ribbon}" stroke="none"/><path d="M${x + w / 2} ${top} q-18 -20 -22 -4 q4 10 22 4 q18 -20 22 -4 q-4 10 -22 4z" fill="${ribbon}"/></g>`
}

function snowman(cx: number, base: number): string {
  const by = base - 62
  const my = base - 152
  const hy = base - 222
  return `<g class="snowman">
<ellipse cx="${cx}" cy="${base - 4}" rx="70" ry="12" class="shadow"/>
<circle class="snowball" cx="${cx}" cy="${by}" r="62"/>
<g class="wave" style="transform-origin:${cx + 38}px ${my - 6}px"><path class="stick" d="M${cx + 38} ${my - 6} L${cx + 104} ${my - 52} M${cx + 86} ${my - 40} L${cx + 92} ${my - 64} M${cx + 94} ${my - 46} L${cx + 118} ${my - 50}"/></g>
<path class="stick" d="M${cx - 38} ${my - 4} L${cx - 100} ${my + 18} M${cx - 82} ${my + 12} L${cx - 96} ${my - 6}"/>
<circle class="snowball" cx="${cx}" cy="${my}" r="46"/>
<circle class="snowball" cx="${cx}" cy="${hy}" r="35"/>
<circle cx="${cx}" cy="${my - 18}" r="5.5" class="coal"/><circle cx="${cx}" cy="${my + 2}" r="5.5" class="coal"/><circle cx="${cx}" cy="${my + 22}" r="5.5" class="coal"/>
<circle cx="${cx}" cy="${by - 14}" r="6" class="coal"/><circle cx="${cx}" cy="${by + 12}" r="6" class="coal"/>
<circle cx="${cx - 12}" cy="${hy - 6}" r="5" class="coal"/><circle cx="${cx + 12}" cy="${hy - 6}" r="5" class="coal"/>
<circle cx="${cx - 9}" cy="${hy - 8}" r="1.6" fill="#ffffff"/><circle cx="${cx + 15}" cy="${hy - 8}" r="1.6" fill="#ffffff"/>
<circle cx="${cx - 22}" cy="${hy + 6}" r="6" class="cheek"/><circle cx="${cx + 22}" cy="${hy + 6}" r="6" class="cheek"/>
<path class="carrot" d="M${cx} ${hy - 1} L${cx + 40} ${hy + 6} L${cx} ${hy + 9} Z"/>
<path class="smile" d="M${cx - 14} ${hy + 15} Q${cx} ${hy + 26} ${cx + 14} ${hy + 15}"/>
<path class="scarf" d="M${cx - 34} ${hy + 26} Q${cx} ${hy + 42} ${cx + 34} ${hy + 26} L${cx + 34} ${hy + 40} Q${cx} ${hy + 56} ${cx - 34} ${hy + 40} Z"/>
<path class="scarf" d="M${cx + 14} ${hy + 44} L${cx + 30} ${hy + 92} L${cx + 48} ${hy + 86} L${cx + 30} ${hy + 40} Z"/>
<path class="scarfstripe" d="M${cx + 20} ${hy + 60} L${cx + 37} ${hy + 54} M${cx + 25} ${hy + 74} L${cx + 42} ${hy + 68}"/>
<path class="scarfstripe" d="M${cx - 18} ${hy + 33} L${cx - 18} ${hy + 47} M${cx} ${hy + 35} L${cx} ${hy + 49} M${cx + 18} ${hy + 33} L${cx + 18} ${hy + 47}"/>
<rect class="hat" x="${cx - 40}" y="${hy - 40}" width="80" height="11" rx="5"/>
<rect class="hat" x="${cx - 25}" y="${hy - 88}" width="50" height="52" rx="5"/>
<rect class="hatband" x="${cx - 25}" y="${hy - 54}" width="50" height="11"/>
<circle cx="${cx + 16}" cy="${hy - 50}" r="5" class="berry"/><circle cx="${cx + 24}" cy="${hy - 46}" r="5" class="berry"/>
<path class="holly" d="M${cx + 18} ${hy - 54} q-14 -14 -22 -4 q6 2 4 8 q10 2 18 -4z"/>
</g>`
}

function candyCane(x: number, base: number): string {
  const d = `M${x} ${base} L${x} ${base - 120} Q${x} ${base - 150} ${x + 26} ${base - 150} Q${x + 52} ${base - 150} ${x + 52} ${base - 124}`
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffffff" stroke-width="19" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e23a46" stroke-width="19" stroke-dasharray="13 13"/>`
}

function cottage(): string {
  const smoke = [0, 1, 2]
    .map(i => `<circle class="puff" style="animation-delay:${-i * 1.6}s" cx="1470" cy="690" r="14"/>`)
    .join('')
  const icing = Array.from({ length: 10 }, (_, i) => `${i === 0 ? 'M' : 'L'}${1300 + i * 22.2} ${i % 2 === 0 ? 790 : 802}`).join(' ')
  return `<g class="cottage">
${smoke}
<rect class="brick" x="1452" y="698" width="36" height="72" rx="3"/>
<rect class="roofsnow" x="1446" y="690" width="48" height="14" rx="7"/>
<rect class="ginger" x="1300" y="780" width="200" height="152" rx="6"/>
<path class="icing" d="${icing}"/>
<path class="roof" d="M1276 796 L1400 690 L1524 796 Z"/>
<path class="roofsnow" d="M1270 798 L1400 684 L1530 798 Q1520 812 1508 800 Q1496 818 1482 802 Q1466 820 1450 802 Q1432 822 1416 803 Q1400 822 1384 803 Q1368 820 1350 802 Q1334 818 1318 801 Q1302 816 1290 800 Q1280 810 1270 798 Z"/>
<circle class="gumdrop" cx="1400" cy="732" r="10" fill="#e23a46"/>
<rect class="window" x="1318" y="818" width="46" height="42" rx="6"/><path class="mullion" d="M1341 818 V860 M1318 839 H1364"/>
<rect class="window" x="1436" y="818" width="46" height="42" rx="6"/><path class="mullion" d="M1459 818 V860 M1436 839 H1482"/>
<path class="door" d="M1380 932 V872 Q1400 846 1420 872 V932 Z"/>
<circle cx="1400" cy="882" r="13" fill="none" stroke="#2f8a47" stroke-width="7"/><circle cx="1400" cy="871" r="4" class="berry"/>
<circle cx="1413" cy="905" r="3" fill="#f4c142"/>
<circle cx="1312" cy="925" r="7" fill="#e23a46"/><circle cx="1336" cy="925" r="7" fill="#2f8a47"/><circle cx="1464" cy="925" r="7" fill="#f4c142"/><circle cx="1488" cy="925" r="7" fill="#3d8fe0"/>
</g>`
}

function reindeer(x: number, y: number, delay: number): string {
  return `<g class="gallop" style="animation-delay:${delay}s">
<path class="leg" d="M${x - 20} ${y + 10} L${x - 32} ${y + 34} M${x - 10} ${y + 12} L${x - 4} ${y + 36} M${x + 14} ${y + 12} L${x + 30} ${y + 30} M${x + 22} ${y + 8} L${x + 40} ${y + 22}"/>
<path class="deer" d="M${x - 36} ${y - 6} Q${x - 46} ${y - 18} ${x - 36} ${y - 14}"/>
<ellipse class="deer" cx="${x}" cy="${y}" rx="36" ry="18"/>
<path class="deer" d="M${x + 22} ${y - 8} L${x + 34} ${y - 30} L${x + 46} ${y - 22} L${x + 34} ${y + 2} Z"/>
<circle class="deer" cx="${x + 42}" cy="${y - 34}" r="13"/>
<ellipse class="snout" cx="${x + 55}" cy="${y - 30}" rx="9" ry="7"/>
<circle cx="${x + 61}" cy="${y - 32}" r="3.5" fill="${INK}"/>
<circle cx="${x + 44}" cy="${y - 38}" r="2.6" fill="${INK}"/>
<path class="antler" d="M${x + 38} ${y - 46} L${x + 30} ${y - 66} L${x + 22} ${y - 72} M${x + 31} ${y - 62} L${x + 40} ${y - 72} M${x + 46} ${y - 46} L${x + 50} ${y - 64} L${x + 58} ${y - 70}"/>
<path class="harness" d="M${x + 18} ${y - 14} L${x + 26} ${y + 14}"/><circle cx="${x + 24}" cy="${y + 10}" r="4.5" fill="#f4c142" stroke="${INK}" stroke-width="2"/>
</g>`
}

function sleigh(): string {
  return `<g class="sleigh"><g class="bob">
<path class="trail" d="M-40 70 Q-140 40 -260 80 Q-340 104 -420 84"/>
<path class="rein" d="M118 22 Q170 30 214 36 M214 36 Q250 30 300 34"/>
<path class="sack" d="M16 40 Q4 -6 40 -14 Q74 -18 70 40 Z"/>
<rect x="30" y="-24" width="20" height="16" rx="2" fill="#3d8fe0" stroke="${INK}" stroke-width="3"/>
<rect x="48" y="-16" width="16" height="12" rx="2" fill="#f4c142" stroke="${INK}" stroke-width="3"/>
<circle class="santa" cx="100" cy="22" r="22"/>
<circle class="skin" cx="104" cy="-6" r="14"/>
<path class="beard" d="M90 -2 Q104 26 120 -2 Q112 6 104 4 Q96 6 90 -2Z"/>
<path class="santa" d="M90 -14 Q104 -40 128 -26 L118 -14 Z"/><circle cx="130" cy="-26" r="6" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
<rect x="88" y="-17" width="32" height="8" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
<path class="sleighbody" d="M6 36 L132 36 Q154 36 150 62 Q146 92 110 92 L36 92 Q6 92 8 62 Z"/>
<path d="M18 50 Q78 60 140 48" fill="none" stroke="#f4c142" stroke-width="5" stroke-linecap="round"/>
<path class="runner" d="M-6 110 L150 110 Q178 110 174 88 M40 92 L36 110 M110 92 L112 110"/>
${reindeer(214, 52, 0)}
${reindeer(330, 46, -0.25)}
</g></g>`
}

function moonAndClouds(): string {
  return `<g class="moon"><circle class="moonglow" cx="170" cy="150" r="96"/><path class="moonfill" d="M210 82 A74 74 0 1 0 226 210 A58 58 0 1 1 210 82 Z"/>
<path class="sleepy" d="M136 136 q8 6 16 0 M142 172 q10 8 20 2"/><circle cx="128" cy="158" r="7" class="cheek"/></g>
<g class="cloud"><path class="cloudfill" d="M90 190 Q70 150 112 142 Q122 100 170 112 Q202 82 238 116 Q282 112 280 152 Q306 170 282 192 Z"/>
<circle cx="160" cy="160" r="4.5" fill="${INK}"/><circle cx="200" cy="160" r="4.5" fill="${INK}"/><path class="smile" d="M168 172 Q180 182 192 172"/><circle cx="150" cy="172" r="6" class="cheek"/><circle cx="210" cy="172" r="6" class="cheek"/></g>
<g class="cloud"><path class="cloudfill" d="M1330 140 Q1316 110 1348 104 Q1360 74 1396 86 Q1424 66 1448 94 Q1484 92 1480 124 Q1500 138 1480 152 L1340 152 Q1318 150 1330 140 Z"/></g>`
}

function swag(): string {
  const colors = ['#e23a46', '#f4c142', '#3fa35f', '#3d8fe0', '#c45ad6']
  let wire = ''
  let bulbs = ''
  const span = 200
  for (let x0 = -100; x0 < 1700; x0 += span) {
    wire += `${x0 === -100 ? 'M-100 8 ' : ''}Q${x0 + span / 2} 70 ${x0 + span} 8 `
    for (let k = 1; k < 5; k++) {
      const t = k / 5
      const bx = x0 + span * t
      const by = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 70 + t * t * 8
      const c = colors[(Math.round((x0 + 100) / span) + k) % colors.length] ?? "#f4c142"
      bulbs += `<g class="hang"><rect x="${(bx - 4).toFixed(1)}" y="${(by - 2).toFixed(1)}" width="8" height="7" rx="1.5" fill="#5a5a5a" stroke="${INK}" stroke-width="2"/><ellipse class="bulb b${k % 3}" cx="${bx.toFixed(1)}" cy="${(by + 15).toFixed(1)}" rx="7" ry="11" fill="${c}"/></g>`
    }
  }
  return `<path d="${wire}" fill="none" stroke="#2f5a3a" stroke-width="4"/>${bulbs}`
}

const GROUND = 'M0 1200 L0 912 Q90 880 190 906 Q290 932 390 902 Q480 878 560 908 Q660 940 800 918 Q940 896 1060 918 Q1150 936 1230 908 Q1330 874 1430 902 Q1520 926 1600 900 L1600 1200 L0 1200 Z'

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.s0{stop-color:#a9d6f2}.s1{stop-color:#d9eefa}.s2{stop-color:#fff4e6}
path,rect,circle,ellipse{stroke-linejoin:round;stroke-linecap:round}
.pine{fill:#3fa35f;stroke:${INK};stroke-width:4}
.snowcap,.snowball,.roofsnow,.ground,.cloudfill{fill:#ffffff;stroke:${INK};stroke-width:4}
.ground{stroke-width:5}
.trunk{fill:#8a5a36;stroke:${INK};stroke-width:4}
.ball{stroke:${INK};stroke-width:3}
.garland{fill:none;stroke:#f4c142;stroke-width:4}
.bulb{stroke:${INK};stroke-width:2}
.glow{fill:#ffe9a0;opacity:.55}.starfill{fill:#ffd23f;stroke:${INK};stroke-width:4}
.present rect,.present path{stroke:${INK};stroke-width:3}
.shadow{fill:#7aa6c4;opacity:.25}
.stick{fill:none;stroke:#6b4423;stroke-width:6}
.coal{fill:${INK}}.cheek{fill:#ff8f9e;opacity:.75}
.carrot{fill:#ff8a2b;stroke:${INK};stroke-width:3}
.smile,.sleepy{fill:none;stroke:${INK};stroke-width:3.5}
.scarf{fill:#e23a46;stroke:${INK};stroke-width:3.5}
.scarfstripe{fill:none;stroke:#2f8a47;stroke-width:5}
.hat{fill:#2b2230;stroke:${INK};stroke-width:3}.hatband{fill:#e23a46}
.berry{fill:#e23a46;stroke:${INK};stroke-width:2}.holly{fill:#2f8a47;stroke:${INK};stroke-width:2}
.ginger{fill:#c7793f;stroke:${INK};stroke-width:4}
.icing{fill:none;stroke:#ffffff;stroke-width:6}
.roof{fill:#a8432f;stroke:${INK};stroke-width:4}
.brick{fill:#b0503a;stroke:${INK};stroke-width:4}
.window{fill:#ffd66b;stroke:${INK};stroke-width:4}.mullion{fill:none;stroke:${INK};stroke-width:3.5}
.door{fill:#7a3e22;stroke:${INK};stroke-width:4}
.gumdrop{stroke:${INK};stroke-width:3}
.puff{fill:#ffffff;opacity:0;stroke:${INK};stroke-width:2}
.deer{fill:#a46a3b;stroke:${INK};stroke-width:3.5}.snout{fill:#e9c39a;stroke:${INK};stroke-width:3}
.leg{fill:none;stroke:#6b4423;stroke-width:7}
.antler{fill:none;stroke:#7a5230;stroke-width:5}
.harness{fill:none;stroke:#e23a46;stroke-width:6}
.rein{fill:none;stroke:#7a3e22;stroke-width:3}
.sack{fill:#a5723f;stroke:${INK};stroke-width:3.5}
.santa{fill:#e23a46;stroke:${INK};stroke-width:3.5}.skin{fill:#f6c9a8;stroke:${INK};stroke-width:3}
.beard{fill:#ffffff;stroke:${INK};stroke-width:3}
.sleighbody{fill:#d6333c;stroke:${INK};stroke-width:4}
.runner{fill:none;stroke:#f4c142;stroke-width:6}
.trail{fill:none;stroke:#ffe9a0;stroke-width:5;stroke-dasharray:2 16;opacity:.9}
.twinkle{fill:#ffffff;opacity:.6}
.moon{display:none}.moonglow{fill:#fff3c4;opacity:.25}.moonfill{fill:#ffe9a6;stroke:${INK};stroke-width:4}
.dot{fill:#ffffff;stroke:#8fb9d6;stroke-width:1.4}
@media (prefers-color-scheme: dark){
.s0{stop-color:#3c3766}.s1{stop-color:#6a4a78}.s2{stop-color:#c0776e}
.moon{display:inline}.cloud{display:none}
.twinkle{fill:#fff2c2;opacity:1}
.ground,.snowcap,.snowball,.roofsnow{fill:#f6eef6}
.dot{stroke:none}
.shadow{fill:#2a1f3a;opacity:.3}
.window{fill:#ffc94a}
}
/* keep the corner art on screen whatever the window's shape */
.L{transform-box:view-box;transform-origin:0 1000px}.R{transform-box:view-box;transform-origin:1600px 1000px}.TL{transform-box:view-box;transform-origin:0 0}
@media (max-aspect-ratio:7/5){.L{transform:translate(100px,0)}.R{transform:translate(-100px,0)}.TL{transform:translate(100px,0)}}
@media (max-aspect-ratio:6/5){.L{transform:translate(200px,0)}.R{transform:translate(-200px,0)}.TL{transform:translate(200px,0)}}
@media (max-aspect-ratio:1/1){.L{transform:translate(300px,0) scale(.9)}.R{transform:translate(-300px,0) scale(.9)}.TL{transform:translate(300px,0) scale(.9)}}
@media (max-aspect-ratio:4/5){.L{transform:translate(400px,0) scale(.75)}.R{transform:translate(-400px,0) scale(.75)}.TL{transform:translate(400px,0) scale(.75)}}
@media (max-aspect-ratio:3/5){.L{transform:translate(500px,0) scale(.55)}.R{transform:translate(-500px,0) scale(.55)}.TL{transform:translate(500px,0) scale(.55)}}
@media (min-aspect-ratio:17/10){.up{transform:translate(0,-60px)}.down{transform:translate(0,60px)}}
@media (min-aspect-ratio:2/1){.up{transform:translate(0,-110px)}.down{transform:translate(0,110px)}}
@media (min-aspect-ratio:12/5){.up{transform:translate(0,-170px)}.down{transform:translate(0,170px)}}
/* motion */
.f{animation-name:fall1;animation-timing-function:linear;animation-iteration-count:infinite}
.d2{animation-name:fall2}.d3{animation-name:fall3}
@keyframes fall1{from{transform:translate(0,-40px)}50%{transform:translate(28px,500px)}to{transform:translate(0,1040px)}}
@keyframes fall2{from{transform:translate(0,-40px)}50%{transform:translate(-32px,500px)}to{transform:translate(10px,1040px)}}
@keyframes fall3{from{transform:translate(0,-40px)}50%{transform:translate(16px,500px)}to{transform:translate(-22px,1040px)}}
.spin{transform-box:fill-box;transform-origin:center;animation:spin linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.twinkle{transform-box:fill-box;transform-origin:center;animation:twinkle ease-in-out infinite alternate}
@keyframes twinkle{from{transform:scale(.4);opacity:.25}to{transform:scale(1.1)}}
.bulb{animation:blink 1.8s steps(1) infinite}.b1{animation-delay:-.6s}.b2{animation-delay:-1.2s}
@keyframes blink{0%{opacity:1}50%{opacity:.35}}
.topstar{transform-box:fill-box;transform-origin:center;animation:pulse 2.4s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(1.12) rotate(8deg)}}
.wave{animation:wave 1.4s ease-in-out infinite alternate}
@keyframes wave{from{transform:rotate(-8deg)}to{transform:rotate(16deg)}}
.window{animation:flicker 3s ease-in-out infinite}
@keyframes flicker{30%{fill-opacity:.8}60%{fill-opacity:1}80%{fill-opacity:.9}}
.puff{transform-box:fill-box;transform-origin:center;animation:puff 4.8s ease-out infinite}
@keyframes puff{0%{opacity:0;transform:translate(0,0) scale(.5)}15%{opacity:.9}100%{opacity:0;transform:translate(30px,-120px) scale(2.2)}}
.sleigh{animation:fly 46s linear -15s infinite}
@keyframes fly{0%{transform:translate(-520px,170px)}50%{transform:translate(780px,90px)}100%{transform:translate(2100px,150px)}}
.bob{animation:bob 1.6s ease-in-out infinite alternate}
@keyframes bob{to{transform:translate(0,-14px)}}
.gallop{animation:bob .5s ease-in-out infinite alternate}
.moon,.cloud{animation:float 6s ease-in-out infinite alternate}
@keyframes float{to{transform:translate(0,-10px)}}
@media (prefers-reduced-motion: reduce){
*{animation:none!important}.sleigh{display:none}.f{transform:translate(0,420px)}.puff{opacity:.6}
}
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s0"/><stop offset=".55" class="s1"/><stop offset="1" class="s2"/></linearGradient>
<g id="flk"><g stroke="#8fb9d6" stroke-width="8" stroke-linecap="round" fill="none" opacity=".55"><path d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7"/></g><g stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"><path d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7 M-4 -11 L0 -7 L4 -11 M-4 11 L0 7 L4 11 M-11 -2 L-7 -4 L-9 -9 M11 2 L7 4 L9 9 M11 -2 L7 -4 L9 -9 M-11 2 L-7 4 L-9 9"/></g></g>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
${stars()}
<g class="down"><g class="TL">${moonAndClouds()}</g></g>
${sleigh()}
<g class="down">${swag()}</g>
<g class="up"><path class="ground" d="${GROUND}"/>
<g class="R">${tree(1565, 932, 190, false)}
${cottage()}
${candyCane(1222, 944)}</g>
<g class="L">${tree(122, 930, 390, true)}
${present(176, 948, 58, 46, '#3d8fe0', '#f4c142')}
${present(226, 952, 42, 34, '#e23a46', '#ffffff')}
${snowman(330, 958)}</g></g>
${snow()}
</svg>`
