import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const pinsDir = path.join(projectRoot, 'public', 'pins');
const queueDir = path.join(projectRoot, 'marketing', 'pinterest');

fs.mkdirSync(pinsDir, { recursive: true });
fs.mkdirSync(queueDir, { recursive: true });

const BOARD = 'Cottage Food Labeling & Laws';
const HASHTAGS = '#cottagefood #foodlabels #homebakery #fdalabels #smallbatchfood';

function escXml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapWords(text, maxChars, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const merged = lines.slice(0, maxLines - 1);
    merged.push(lines.slice(maxLines - 1).join(' '));
    return merged;
  }
  return lines;
}

function metricFontSize(val) {
  const len = String(val || '').length;
  if (len <= 10) return 46;
  if (len <= 13) return 40;
  if (len <= 16) return 35;
  return 31;
}

const THEMES = {
  cream: {
    bg: '#F7F3EA',
    border: '#DED6C8',
    pillBg: '#F6EAE3',
    pillText: '#B2441E',
    brandText: '#5A534B',
    titleText: '#1F1B16',
    subText: '#59524A',
    barFill: '#B2441E',
    cardBg: '#FFFFFF',
    cardBorder: '#DFD8CC',
    card1Bar: '#B2441E',
    card1Label: '#B2441E',
    card2Bar: '#2E584B',
    card2Label: '#2E584B',
    cardSub: '#6B645C',
    cardVal: '#1F1B16',
    stripBg: '#F7EDE7',
    stripText: '#B2441E',
    checkBg: '#E7F1EC',
    checkText: '#2E584B',
    bulletText: '#24201B',
    ctaBg: '#B2441E',
    ctaText: '#FFFFFF',
    footerText: '#5C554D',
  },
  sage: {
    bg: '#F2F5F0',
    border: '#D5DDD2',
    pillBg: '#E4EFE9',
    pillText: '#2E584B',
    brandText: '#535B55',
    titleText: '#19221D',
    subText: '#525B54',
    barFill: '#2E584B',
    cardBg: '#FFFFFF',
    cardBorder: '#D8DFD5',
    card1Bar: '#2E584B',
    card1Label: '#2E584B',
    card2Bar: '#B2441E',
    card2Label: '#B2441E',
    cardSub: '#636B65',
    cardVal: '#19221D',
    stripBg: '#E4EFE9',
    stripText: '#2E584B',
    checkBg: '#FAECE6',
    checkText: '#B2441E',
    bulletText: '#1E2722',
    ctaBg: '#2E584B',
    ctaText: '#FFFFFF',
    footerText: '#555E57',
  },
};

function renderLightPinSvg(pin) {
  const t = THEMES[pin.theme || 'cream'];
  const titleLines = pin.titleLines || wrapWords(pin.headline, 21, 2);
  const subLines = pin.subLines || wrapWords(pin.subhead, 44, 3);
  const titleSize = titleLines.some((l) => l.length > 22) ? 62 : 68;
  const titleLineHeight = titleSize + 12;

  const titleStartY = 232;
  const subStartY = titleStartY + titleLines.length * titleLineHeight + 36;
  const barY = Math.max(572, subStartY + subLines.length * 38 + 38);
  const cardsY = barY + 42;
  const stripY = cardsY + 258;
  const bulletsStartY = stripY + 106;
  const bulletGap = 72;

  const pillWidth = Math.min(640, Math.max(350, Math.round(pin.kicker.length * 15.2 + 64)));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">
  <rect width="1000" height="1500" fill="${t.bg}"/>
  <rect x="28" y="28" width="944" height="1444" rx="34" fill="${t.bg}" stroke="${t.border}" stroke-width="2.5"/>

  <!-- Top Kicker Pill + Brand -->
  <rect x="80" y="84" width="${pillWidth}" height="48" rx="24" fill="${t.pillBg}"/>
  <text x="${80 + 28}" y="115" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1.6" fill="${t.pillText}">${escXml(pin.kicker)}</text>
  <text x="920" y="117" text-anchor="end" font-family="Georgia, serif" font-size="28" font-weight="700" fill="${t.brandText}">PantryLabel</text>

  <!-- Editorial Headline -->
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="80" y="${titleStartY + idx * titleLineHeight}" font-family="Georgia, serif" font-size="${titleSize}" font-weight="700" fill="${t.titleText}">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Subtitle -->
  ${subLines
    .map(
      (line, idx) =>
        `<text x="80" y="${subStartY + idx * 38}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" font-weight="400" fill="${t.subText}">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Accent Divider Bar -->
  <rect x="80" y="${barY}" width="108" height="8" rx="4" fill="${t.barFill}"/>

  <!-- Left Metric Card -->
  <rect x="80" y="${cardsY}" width="405" height="232" rx="22" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="2"/>
  <rect x="108" y="${cardsY + 28}" width="14" height="52" rx="7" fill="${t.card1Bar}"/>
  <text x="138" y="${cardsY + 52}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="1.2" fill="${t.card1Label}">${escXml(pin.card1Label)}</text>
  <text x="138" y="${cardsY + 78}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="18" fill="${t.cardSub}">${escXml(pin.card1Sub)}</text>
  <text x="110" y="${cardsY + 178}" font-family="Georgia, serif" font-size="${metricFontSize(pin.card1Val)}" font-weight="700" fill="${t.cardVal}">${escXml(pin.card1Val)}</text>

  <!-- Right Metric Card -->
  <rect x="515" y="${cardsY}" width="405" height="232" rx="22" fill="${t.cardBg}" stroke="${t.cardBorder}" stroke-width="2"/>
  <rect x="543" y="${cardsY + 28}" width="14" height="52" rx="7" fill="${t.card2Bar}"/>
  <text x="573" y="${cardsY + 52}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="1.2" fill="${t.card2Label}">${escXml(pin.card2Label)}</text>
  <text x="573" y="${cardsY + 78}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="18" fill="${t.cardSub}">${escXml(pin.card2Sub)}</text>
  <text x="545" y="${cardsY + 178}" font-family="Georgia, serif" font-size="${metricFontSize(pin.card2Val)}" font-weight="700" fill="${t.cardVal}">${escXml(pin.card2Val)}</text>

  <!-- Feature Strip -->
  <rect x="80" y="${stripY}" width="840" height="56" rx="16" fill="${t.stripBg}"/>
  <text x="500" y="${stripY + 35}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="${t.stripText}">✓ 300 DPI Avery Sheets  ·  ✓ Munbyn &amp; Rollo Thermal  ·  ✓ Vector SVG</text>

  <!-- Checklist Rows -->
  ${pin.bullets
    .map((b, idx) => {
      const cy = bulletsStartY + idx * bulletGap;
      return `<circle cx="106" cy="${cy - 8}" r="18" fill="${t.checkBg}"/>
  <text x="106" y="${cy - 1}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="${t.checkText}">✓</text>
  <text x="144" y="${cy}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="25" font-weight="700" fill="${t.bulletText}">${escXml(b)}</text>`;
    })
    .join('\n  ')}

  <!-- Primary CTA Button -->
  <rect x="80" y="1312" width="840" height="96" rx="28" fill="${t.ctaBg}"/>
  <text x="500" y="1371" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="33" font-weight="700" fill="${t.ctaText}">${escXml(pin.cta)}</text>

  <!-- Footer -->
  <text x="500" y="1448" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" letter-spacing="1.6" fill="${t.footerText}">PANTRYLABEL.COM  ·  FREE FDA &amp; COTTAGE FOOD LABEL STUDIO</text>
</svg>`;
}

function renderDarkComparePinSvg(pin) {
  const titleLines = pin.titleLines || wrapWords(pin.headline, 21, 3);
  const subLines = pin.subLines || wrapWords(pin.subhead, 44, 3);
  const pillWidth = Math.min(620, Math.max(360, pin.kicker.length * 14 + 60));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500">
  <rect width="1000" height="1500" fill="#201C17"/>
  <rect x="28" y="28" width="944" height="1444" rx="34" fill="#201C17" stroke="#3D362E" stroke-width="2.5"/>

  <!-- Top Kicker Pill + Brand -->
  <rect x="80" y="84" width="${pillWidth}" height="48" rx="24" fill="#3B2921"/>
  <text x="108" y="115" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1.6" fill="#E68A65">${escXml(pin.kicker)}</text>
  <text x="920" y="117" text-anchor="end" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#CFC7BC">PantryLabel</text>

  <!-- Headline -->
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="80" y="${232 + idx * 78}" font-family="Georgia, serif" font-size="66" font-weight="700" fill="#FAF7F2">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Subtitle -->
  ${subLines
    .map(
      (line, idx) =>
        `<text x="80" y="${478 + idx * 38}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="26" fill="#CFC7BC">${escXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Coral Accent Bar -->
  <rect x="80" y="582" width="108" height="8" rx="4" fill="#DF7852"/>

  <!-- Left Muted SaaS Card -->
  <rect x="80" y="620" width="405" height="292" rx="24" fill="#29241D" stroke="#4D453B" stroke-width="2"/>
  <text x="114" y="672" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1.4" fill="#A99F93">${escXml(pin.leftCardLabel)}</text>
  <text x="114" y="756" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#F2ECE4">${escXml(pin.leftCardPrice)}</text>
  <text x="114" y="794" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" fill="#A99F93">${escXml(pin.leftCardSub)}</text>
  <line x1="114" y1="818" x2="450" y2="818" stroke="#423B33" stroke-width="1.5"/>
  <text x="114" y="854" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" fill="#DF7852">${escXml(pin.leftCardCon1)}</text>
  <text x="114" y="886" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" fill="#DF7852">${escXml(pin.leftCardCon2)}</text>

  <!-- Right Highlight One-Time Card -->
  <rect x="515" y="620" width="405" height="292" rx="24" fill="#FFFFFF" stroke="#DF7852" stroke-width="4"/>
  <rect x="547" y="646" width="212" height="36" rx="18" fill="#2E584B"/>
  <text x="653" y="670" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="1.1" fill="#FFFFFF">ONE-TIME UNLOCK</text>
  <text x="547" y="756" font-family="Georgia, serif" font-size="60" font-weight="700" fill="#B2441E">$19.90</text>
  <text x="547" y="794" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="#1F1B16">pay once, use forever</text>
  <line x1="547" y1="818" x2="886" y2="818" stroke="#E5DFD5" stroke-width="1.5"/>
  <text x="547" y="854" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="#2E584B">✓ Unlimited SKUs &amp; PDFs</text>
  <text x="547" y="886" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="20" font-weight="700" fill="#2E584B">✓ 50-State Cottage rules</text>

  <!-- Checklist Rows -->
  ${pin.bullets
    .map((b, idx) => {
      const cy = 1004 + idx * 72;
      return `<circle cx="106" cy="${cy - 8}" r="18" fill="#263830"/>
  <text x="106" y="${cy - 1}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="#6EC29C">✓</text>
  <text x="144" y="${cy}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="25" font-weight="700" fill="#F4F0E8">${escXml(b)}</text>`;
    })
    .join('\n  ')}

  <!-- CTA Button -->
  <rect x="80" y="1312" width="840" height="96" rx="28" fill="#DF7852"/>
  <text x="500" y="1371" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="33" font-weight="700" fill="#FFFFFF">${escXml(pin.cta)}</text>

  <!-- Footer -->
  <text x="500" y="1448" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="21" font-weight="700" letter-spacing="1.6" fill="#CFC7BC">PANTRYLABEL.COM  ·  FREE FDA &amp; COTTAGE FOOD LABEL STUDIO</text>
</svg>`;
}

const PINS = [
  {
    day: 16,
    refCode: 'p16',
    date: '12/21/2026',
    isoDate: '2026-12-21',
    file: 'pin-16-new-york-cottage-food-label.png',
    path: '/states/new-york/',
    theme: 'cream',
    kicker: 'NEW YORK HOME PROCESSOR · 2026',
    titleLines: ['New York Home', 'Processor Labels'],
    subLines: [
      'No sales cap and wholesale to NY cafes is allowed —',
      'register free with NYSDAM and format compliant',
      'labels in 60 seconds.',
    ],
    card1Label: 'SALES CAP',
    card1Sub: 'Verified 2026 Rule',
    card1Val: 'No Cap',
    card2Label: 'WHOLESALE',
    card2Sub: 'NY Cafes & Stores',
    card2Val: 'Allowed',
    bullets: [
      'Free NYSDAM Home Processor registration (no fee)',
      'Exact NY Home Processor disclaimer wording built in',
      'Auto-sorts ingredients descending by gram weight',
      'Exports 300 DPI Avery 5163 / 5164 & Munbyn rolls',
    ],
    cta: 'Generate Free NY Label →',
    pinTitle: 'New York Home Processor Label Rules 2026 (No Cap + Wholesale)',
    pinDesc:
      'Baking from home in New York? NYSDAM Home Processor registration is free, has no annual sales cap, and allows wholesale to NY cafes and stores. Build your compliant NY food label free at PantryLabel.',
  },
  {
    day: 17,
    refCode: 'p17',
    date: '12/22/2026',
    isoDate: '2026-12-22',
    file: 'pin-17-ohio-cottage-food-label.png',
    path: '/states/ohio/',
    theme: 'sage',
    kicker: 'OHIO COTTAGE FOOD · ORC 3715',
    titleLines: ['Ohio Cottage Food', 'Label Requirements'],
    subLines: [
      'No license, no inspection, and no annual sales cap —',
      'just include Ohio’s exact 10pt "This Product is',
      'Home Produced." line.',
    ],
    card1Label: 'PERMIT FEE',
    card1Sub: 'ODA Eligible Foods',
    card1Val: '$0 · None',
    card2Label: 'DISCLAIMER',
    card2Sub: 'Exact ODA Wording',
    card2Val: '10pt Exact',
    bullets: [
      'Built-in "This Product is Home Produced." statement',
      'Supports wholesale to Ohio cafes & grocery stores',
      'Flags all 9 mandatory FDA food allergens automatically',
      'Print crisp 300 DPI Avery sheets or thermal rolls',
    ],
    cta: 'Build Free Ohio Label →',
    pinTitle: 'Ohio Cottage Food Label Checklist (No Permit & No Sales Cap)',
    pinDesc:
      'Ohio lets home bakers sell eligible cottage foods with no license, no inspection, and no sales cap—plus wholesale in-state. Generate your exact ODA-compliant Ohio food label free in 60 seconds.',
  },
  {
    day: 18,
    refCode: 'p18',
    date: '12/23/2026',
    isoDate: '2026-12-23',
    file: 'pin-18-pennsylvania-cottage-food-label.png',
    path: '/states/pennsylvania/',
    theme: 'cream',
    kicker: 'PENNSYLVANIA PDA · LIMITED FOOD',
    titleLines: ['Pennsylvania Home', 'Bakery Label Rules'],
    subLines: [
      'Register your PA Limited Food Establishment ($35/yr)',
      'with no sales cap and ship or wholesale across',
      'Pennsylvania cleanly.',
    ],
    card1Label: 'REGISTRATION',
    card1Sub: 'PA Dept. of Ag',
    card1Val: '$35 / yr',
    card2Label: 'SALES CAP',
    card2Sub: 'Retail + Online',
    card2Val: 'No Cap',
    bullets: [
      'Formatted for PA Limited Food Establishment labels',
      'Dual net weight (oz/lb + g) & descending ingredients',
      'Catches Wheat, Milk, Egg, Soy, Tree Nuts & Sesame',
      '300 DPI print-ready PDFs for Avery & Rollo printers',
    ],
    cta: 'Create Free PA Label →',
    pinTitle: 'Pennsylvania Limited Food Establishment Label Guide ($35/yr)',
    pinDesc:
      'Running a registered Pennsylvania home bakery? With PDA Limited Food Establishment registration ($35/yr), there is no sales cap and wholesale is allowed. Build clean 300 DPI labels free at PantryLabel.',
  },
  {
    day: 19,
    refCode: 'p19',
    date: '12/24/2026',
    isoDate: '2026-12-24',
    file: 'pin-19-michigan-cottage-food-label.png',
    path: '/states/michigan/',
    theme: 'sage',
    kicker: 'MICHIGAN COTTAGE FOOD · PA 113',
    titleLines: ['Michigan Cottage', 'Food Label Rules'],
    subLines: [
      'Sell up to $25,000/yr from home with zero state',
      'permit — as long as your sticker carries MDARD’s',
      'exact home-kitchen notice.',
    ],
    card1Label: 'SALES CAP',
    card1Sub: 'Verified 2026 Rule',
    card1Val: '$25,000/yr',
    card2Label: 'PERMIT RULE',
    card2Sub: 'Direct to Consumer',
    card2Val: 'No Permit',
    bullets: [
      'Pre-loaded MDARD uninspected home-kitchen wording',
      'Full street address, net weight & sub-ingredients',
      'Auto-detects all Big 9 allergens including Sesame',
      'Instant 2×3", 2×4" Avery 5163 & thermal PDF sheets',
    ],
    cta: 'Generate Free MI Label →',
    pinTitle: 'Michigan Cottage Food Label Checklist ($25K Cap & MDARD Text)',
    pinDesc:
      'Selling homemade bread, cookies, or jam in Michigan? No permit is required up to $25,000/year, but MDARD checks your exact disclaimer and allergen list. Generate your compliant MI label free.',
  },
  {
    day: 20,
    refCode: 'p20',
    date: '12/25/2026',
    isoDate: '2026-12-25',
    file: 'pin-20-illinois-cottage-food-label.png',
    path: '/states/illinois/',
    theme: 'cream',
    kicker: 'ILLINOIS HOME-TO-MARKET ACT',
    titleLines: ['Illinois Cottage', 'Food Label Checklist'],
    subLines: [
      'No sales cap plus online in-state shipping — include',
      'Illinois’ mandatory IDPH allergen & local health',
      'department disclaimer.',
    ],
    card1Label: 'SALES CAP',
    card1Sub: 'PA 102-0633 Law',
    card1Val: 'No Cap',
    card2Label: 'COUNTY REG',
    card2Sub: 'Annual Cap',
    card2Val: '≤ $50 / yr',
    bullets: [
      'Exact Illinois IDPH home-kitchen disclaimer included',
      'Supports baked goods, jams & tested acidified salsas',
      'Auto-sorts recipe ingredients by weight (grams/oz)',
      'Clean 300 DPI Avery & Munbyn thermal sticker export',
    ],
    cta: 'Build Free Illinois Label →',
    pinTitle: 'Illinois Cottage Food Label Rules (Home-to-Market Act Checklist)',
    pinDesc:
      'Under the Illinois Home-to-Market Act, registered cottage food makers have no sales cap and can ship in-state. Auto-insert the mandatory IDPH disclaimer and export 300 DPI labels free.',
  },
  {
    day: 21,
    refCode: 'p21',
    date: '12/26/2026',
    isoDate: '2026-12-26',
    file: 'pin-21-north-carolina-cottage-food-label.png',
    path: '/states/north-carolina/',
    theme: 'sage',
    kicker: 'NORTH CAROLINA · NCDA&CS',
    titleLines: ['North Carolina', 'Home Processor Guide'],
    subLines: [
      'Free NCDA&CS kitchen inspection unlocks unlimited',
      'sales, in-state shipping, and wholesale to NC cafes',
      'and grocery stores.',
    ],
    card1Label: 'SALES CAP',
    card1Sub: 'Inspected Kitchen',
    card1Val: 'No Cap',
    card2Label: 'WHOLESALE',
    card2Sub: 'NC Retail & Cafes',
    card2Val: 'Allowed',
    bullets: [
      'Built for NCDA&CS Home Processor label review',
      'Clean product identity, net weight & street address',
      'FDA 2020 Nutrition panel option for retail stores',
      'Zero Canva blur — crisp 300 DPI PDF & vector SVG',
    ],
    cta: 'Generate Free NC Label →',
    pinTitle: 'North Carolina Home Processor Label Rules (Wholesale + No Cap)',
    pinDesc:
      'Applying for North Carolina’s free NCDA&CS Home Processor inspection? Submit clean, compliant food labels with descending ingredients, Big 9 allergens, and optional FDA Nutrition Facts.',
  },
  {
    day: 22,
    refCode: 'p22',
    date: '12/27/2026',
    isoDate: '2026-12-27',
    file: 'pin-22-georgia-cottage-food-label.png',
    path: '/states/georgia/',
    theme: 'cream',
    kicker: 'GEORGIA COTTAGE FOOD · GDA',
    titleLines: ['Georgia Cottage', 'Food Label Checklist'],
    subLines: [
      'No sales cap under Georgia’s $100/yr GDA license —',
      'make sure your label includes the exact ALL-CAPS',
      'uninspected disclaimer.',
    ],
    card1Label: 'GDA LICENSE',
    card1Sub: 'Annual Renewal',
    card1Val: '$100 / yr',
    card2Label: 'SALES CAP',
    card2Sub: 'Direct to Consumer',
    card2Val: 'No Cap',
    bullets: [
      'Exact Georgia ALL-CAPS GDA disclaimer pre-loaded',
      'Formats sub-ingredients & Big 9 allergens cleanly',
      'Dual net weight (oz + grams) in bottom 30% zone',
      'Exports 300 DPI Avery 5163 / 5164 & thermal PDFs',
    ],
    cta: 'Build Free Georgia Label →',
    pinTitle: 'Georgia Cottage Food Label Requirements (GDA ALL-CAPS Notice)',
    pinDesc:
      'Preparing for your Georgia Department of Agriculture Cottage Food License? Format the required ALL-CAPS GDA disclaimer, net weight, and allergen statement in 60 seconds with PantryLabel.',
  },
  {
    day: 23,
    refCode: 'p23',
    date: '12/28/2026',
    isoDate: '2026-12-28',
    file: 'pin-23-virginia-cottage-food-label.png',
    path: '/states/virginia/',
    theme: 'sage',
    kicker: 'VIRGINIA VDACS · 3.2-5130',
    titleLines: ['Virginia Cottage', 'Food Label Rules'],
    subLines: [
      'Sell baked goods, jams & honey directly with no',
      'permit or sales cap — just add Virginia’s exact',
      'VDACS exemption notice.',
    ],
    card1Label: 'PERMIT RULE',
    card1Sub: 'Exempt Direct Sales',
    card1Val: 'No Permit',
    card2Label: 'SALES CAP',
    card2Sub: 'Baked Goods & Jam',
    card2Val: 'No Cap',
    bullets: [
      'Exact "NOT FOR RESALE — PROCESSED..." VDACS text',
      'Auto-adds production date, address & net weight',
      'Flags all 9 FDA allergens including hidden soy/milk',
      'Print on 2×4" Avery sheets or 4×6" thermal rolls',
    ],
    cta: 'Generate Free VA Label →',
    pinTitle: 'Virginia Cottage Food Label Requirements (VDACS Exemption Guide)',
    pinDesc:
      'Selling homemade cookies, sourdough, or jam at Virginia farmers markets? No permit or cap applies to exempt goods—just print VDACS’s exact NOT FOR RESALE notice with our free label generator.',
  },
  {
    day: 24,
    refCode: 'p24',
    date: '12/29/2026',
    isoDate: '2026-12-29',
    file: 'pin-24-washington-cottage-food-label.png',
    path: '/states/washington/',
    theme: 'cream',
    kicker: 'WASHINGTON WSDA · RCW 69.22',
    titleLines: ['Washington Cottage', 'Food Label Guide'],
    subLines: [
      'WSDA reviews every recipe and label before approval —',
      'pass on your first try with exact uppercase',
      'disclaimer & net weight.',
    ],
    card1Label: 'SALES CAP',
    card1Sub: 'Verified 2026 Rule',
    card1Val: '$35,000/yr',
    card2Label: 'WSDA PERMIT',
    card2Sub: 'Includes Label Review',
    card2Val: '$230 / yr',
    bullets: [
      'Exact WSDA ALL-CAPS home-kitchen statement built in',
      'Clean sub-ingredient breakdown for permit packets',
      'Auto-calculates dual net weight & Big 9 allergens',
      'Export 300 DPI PDFs ready for WSDA submission',
    ],
    cta: 'Build Free WA Label →',
    pinTitle: 'Washington Cottage Food Label Checklist (WSDA Permit & $35K Cap)',
    pinDesc:
      'Submitting recipes and mockups for a Washington WSDA Cottage Food Permit? Get the exact ALL-CAPS disclaimer, descending ingredients, and dual net weight formatted right the first time.',
  },
  {
    day: 25,
    refCode: 'p25',
    date: '12/30/2026',
    isoDate: '2026-12-30',
    file: 'pin-25-colorado-cottage-food-label.png',
    path: '/states/colorado/',
    theme: 'sage',
    kicker: 'COLORADO COTTAGE FOODS ACT',
    titleLines: ['Colorado Cottage', 'Food Label Rules'],
    subLines: [
      'No state license needed — just your food safety',
      'certificate and Colorado’s full CDPHE allergen &',
      'home-kitchen disclaimer.',
    ],
    card1Label: 'PRODUCT CAP',
    card1Sub: 'Net Per Product/Yr',
    card1Val: '$10,000/yr',
    card2Label: 'LICENSE FEE',
    card2Sub: 'Training Cert Only',
    card2Val: '$0 · None',
    bullets: [
      'Full Colorado CDPHE home-kitchen notice pre-loaded',
      'Fits long Colorado wording cleanly on 3.33×4" labels',
      'Includes production date, producer name & address',
      'Exports 300 DPI Avery 5164 & thermal roll PDFs',
    ],
    cta: 'Create Free CO Label →',
    pinTitle: 'Colorado Cottage Food Label Template (CDPHE Wording & $10K Cap)',
    pinDesc:
      'Colorado’s Cottage Foods Act requires a long home-kitchen and allergen disclaimer plus production date. Fit every required word crisply on Avery 5164 or thermal labels free at PantryLabel.',
  },
  {
    day: 26,
    refCode: 'p26',
    date: '12/31/2026',
    isoDate: '2026-12-31',
    file: 'pin-26-fda-racc-serving-size-lookup.png',
    path: '/tools/fda-serving-size-lookup/',
    theme: 'cream',
    kicker: 'FDA 21 CFR 101.12 · FREE TOOL',
    titleLines: ['FDA Serving Size', '(RACC) Cheat Sheet'],
    subLines: [
      'Stop guessing serving sizes for cookies, sourdough,',
      'muffins, jam & granola — look up all 30 official',
      'FDA 2020 RACC weights.',
    ],
    card1Label: 'COOKIES / BARS',
    card1Sub: 'Official FDA RACC',
    card1Val: '30g / 40g',
    card2Label: 'MUFFINS / BAGELS',
    card2Sub: 'Updated 2020 Rule',
    card2Val: '110g',
    bullets: [
      'Instant lookup for 30+ bakery, jam & snack foods',
      'Includes the 200% single-serving container rule',
      'Converts gram RACC to real household measures',
      'One-click launch straight into Nutrition Studio',
    ],
    cta: 'Open Free RACC Lookup →',
    pinTitle: 'FDA Serving Size Lookup (21 CFR 101.12 RACC Table for Bakers)',
    pinDesc:
      'Unsure what serving size to put on your cookie, sourdough, jam, or muffin Nutrition Facts label? Search 30+ official FDA RACC reference amounts free and calculate compliant panels instantly.',
  },
  {
    day: 27,
    refCode: 'p27',
    date: '01/01/2027',
    isoDate: '2027-01-01',
    file: 'pin-27-fda-nutrition-rounding-rules.png',
    path: '/guides/fda-nutrition-facts-rounding-rules-2026/',
    theme: 'sage',
    kicker: 'FDA 21 CFR 101.9 · 2026 GUIDE',
    titleLines: ['FDA Nutrition', 'Rounding Rules'],
    subLines: [
      'Never copy raw spreadsheet decimals onto a food',
      'label — learn exact federal rounding increments',
      'for calories, fat & sodium.',
    ],
    card1Label: 'CALORIES > 50',
    card1Sub: 'Federal Increment',
    card1Val: 'Nearest 10',
    card2Label: 'SODIUM 5–140MG',
    card2Sub: 'Federal Increment',
    card2Val: 'Nearest 5mg',
    bullets: [
      'Complete 21 CFR 101.9 rounding chart for every row',
      'Calories ≤50 round by 5; >50 round by nearest 10',
      'Exact rules for <0.5g Fat, <1g Sugars & % Daily Value',
      'PantryLabel Studio applies FDA rounding automatically',
    ],
    cta: 'See Full Rounding Table →',
    pinTitle: 'FDA Nutrition Facts Rounding Rules 2026 (Complete 21 CFR Table)',
    pinDesc:
      'Avoid rookie Nutrition Facts compliance errors! Learn the exact 2026 FDA rounding rules for Calories, Fat, Sodium, Added Sugars, and % Daily Value—or let PantryLabel auto-round your recipe.',
  },
  {
    day: 28,
    refCode: 'p28',
    date: '01/02/2027',
    isoDate: '2027-01-02',
    file: 'pin-28-waterproof-food-labels-guide.png',
    path: '/guides/waterproof-food-labels-thermal-vs-laser-condensation/',
    theme: 'cream',
    kicker: 'PACKAGING & PRINT · FIELD GUIDE',
    titleLines: ['Waterproof Labels', 'for Cold Jars & Oils'],
    subLines: [
      'Stop stickers from smudging on chilled jars or',
      'butter-rich bakery bags — compare thermal BOPP,',
      'laser vinyl & the 2-sticker trick.',
    ],
    card1Label: 'THERMAL COST',
    card1Sub: 'Synthetic BOPP Roll',
    card1Val: '~$0.03/ea',
    card2Label: 'HYBRID HACK',
    card2Sub: 'Front + Back Split',
    card2Val: 'Best Margin',
    bullets: [
      'Why inkjet paper smudges on jam jars & butter bags',
      'Direct thermal vs waterproof laser synthetic BOPP',
      '2-sticker method: pretty front + cheap thermal back',
      'Export exact 300 DPI PDFs for Munbyn, Rollo & Avery',
    ],
    cta: 'Read Waterproof Print Guide →',
    pinTitle: 'Waterproof Cottage Food Labels: Thermal vs Laser BOPP Guide',
    pinDesc:
      'Tired of food labels smearing from condensation on honey jars or butter oils on cookie bags? Compare waterproof thermal BOPP, laser vinyl, and the 2-sticker hybrid system for home bakeries.',
  },
  {
    day: 29,
    refCode: 'p29',
    date: '01/03/2027',
    isoDate: '2027-01-03',
    file: 'pin-29-price-cottage-bakery-margins.png',
    path: '/guides/how-to-price-cottage-bakery-wholesale-vs-farmers-market/',
    theme: 'sage',
    kicker: 'HOME BAKERY PROFIT · PRICING',
    titleLines: ['How to Price Your', 'Cottage Bakery'],
    subLines: [
      'Stop underpricing handmade bread, cookies & jam —',
      'real COGS, packaging, kitchen labor & 50% café',
      'wholesale margin math.',
    ],
    card1Label: 'RETAIL MARKUP',
    card1Sub: 'Farmers Market Goal',
    card1Val: '3× – 4× COGS',
    card2Label: 'WHOLESALE RULE',
    card2Sub: 'Cafe / Retail Margin',
    card2Val: '50% Keystone',
    bullets: [
      'Include jars, labels, bags & market booth fees in COGS',
      'Pay yourself real hourly kitchen labor before profit',
      'Check if your product survives a 50% wholesale split',
      'Cut label cost from $0.14 to $0.02 with thermal rolls',
    ],
    cta: 'Read Bakery Pricing Guide →',
    pinTitle: 'How to Price Cottage Bakery Goods (Farmers Market vs Wholesale)',
    pinDesc:
      'Underpricing cookies, sourdough, or jam at farmers markets? Use our real COGS, packaging, labor, and 50% wholesale margin breakdown so your home bakery actually stays profitable.',
  },
  {
    day: 30,
    refCode: 'p30',
    date: '01/04/2027',
    isoDate: '2027-01-04',
    file: 'pin-30-food-label-maker-alternative.png',
    path: '/alternatives/food-label-maker-alternative/',
    theme: 'dark',
    kicker: 'SAVE $568/YEAR ON LABEL SOFTWARE',
    titleLines: ['Food Label Maker', 'Alternative:', '$19.90 One-Time'],
    subLines: [
      'Why small-batch kitchens are ditching $49/mo cloud',
      'subscriptions for a browser-local FDA & 50-state',
      'cottage food label studio.',
    ],
    leftCardLabel: 'MONTHLY SAAS',
    leftCardPrice: '$588',
    leftCardSub: 'every single year ($49/mo)',
    leftCardCon1: '× Pay monthly forever to edit',
    leftCardCon2: '× No 50-state cottage disclaimers',
    bullets: [
      'Official USDA FoodData Central + 21 CFR 101.9 math',
      'All 50-state Cottage Food disclaimers pre-loaded',
      'Recipes stay 100% private inside your own browser',
      'Unlimited SKUs, Avery sheets & thermal PDFs forever',
    ],
    cta: 'Compare Side-by-Side →',
    pinTitle: 'Food Label Maker Alternative: $19.90 One-Time vs $49/mo SaaS',
    pinDesc:
      'Save $568/year vs Food Label Maker! Get browser-local FDA 2020 Nutrition Facts panels, all 50-state cottage food disclaimers, and 300 DPI Avery/thermal PDFs for a single $19.90 payment.',
  },
];

// Generate PNGs via rsvg-convert
const generatedManifestEntries = [];
const queueEntries = [];

for (const pin of PINS) {
  const svg = pin.theme === 'dark' ? renderDarkComparePinSvg(pin) : renderLightPinSvg(pin);
  const outPng = path.join(pinsDir, pin.file);
  execFileSync('/opt/homebrew/bin/rsvg-convert', ['-w', '1000', '-h', '1500', '-f', 'png', '-o', outPng], {
    input: Buffer.from(svg, 'utf8'),
  });
  const bytes = fs.statSync(outPng).size;
  const link = `https://pantrylabel.com${pin.path}`;
  const destinationUrl = `${link}?r=${pin.refCode}`;
  const img = `https://pantrylabel.com/pins/${pin.file}`;
  const fullDesc = `${pin.pinDesc} ${HASHTAGS}`;

  generatedManifestEntries.push({
    id: pin.refCode,
    file: pin.file,
    cdnUrl: img,
    title: pin.pinTitle,
    description: pin.pinDesc,
    destinationUrl,
    board: BOARD,
    altText: `${pin.titleLines.join(' ')} — ${pin.subLines.join(' ')}`,
    bytes,
  });

  queueEntries.push({
    id: `pl-day-${String(pin.day).padStart(2, '0')}`,
    date: pin.date,
    isoDate: pin.isoDate,
    key: pin.pinTitle.slice(0, 28).trim(),
    file: `projects/pantrylabel/public/pins/${pin.file}`,
    img,
    title: pin.pinTitle,
    desc: fullDesc,
    link,
    destinationUrl,
    refCode: pin.refCode,
    board: BOARD,
  });

  console.log(`✓ Generated ${pin.file} (${bytes} bytes)`);
}

// Write queue_day16_30.json
const queuePath = path.join(queueDir, 'queue_day16_30.json');
fs.writeFileSync(queuePath, JSON.stringify(queueEntries, null, 2) + '\n', 'utf8');
console.log(`✓ Wrote ${queuePath} (${queueEntries.length} items)`);

// Update public/pins/manifest.json (preserve p1..p15, upsert p16..p30)
const manifestPath = path.join(pinsDir, 'manifest.json');
const existingManifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : { site: 'pantrylabel.com', pins: [] };
const existingById = new Map((existingManifest.pins || []).map((p) => [p.id, p]));
for (const entry of generatedManifestEntries) {
  existingById.set(entry.id, entry);
}
const mergedPins = Array.from(existingById.values()).sort(
  (a, b) => Number(String(a.id).replace(/\D/g, '')) - Number(String(b.id).replace(/\D/g, ''))
);
fs.writeFileSync(
  manifestPath,
  JSON.stringify(
    {
      site: 'pantrylabel.com',
      generatedAt: new Date().toISOString(),
      count: mergedPins.length,
      pins: mergedPins,
    },
    null,
    2
  ) + '\n',
  'utf8'
);
console.log(`✓ Updated ${manifestPath} (total ${mergedPins.length} pins)`);
