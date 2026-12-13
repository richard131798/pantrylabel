import type { AllergenCode, UsdaIngredient } from '../data/usda-ingredients';

export type WeightUnit = 'g' | 'oz' | 'lb' | 'cup' | 'tbsp' | 'tsp' | 'unit';

export interface RecipeItem {
  uid: string;
  ingredientId: string;
  qty: number;
  unit: WeightUnit;
  /** Optional custom price override in USD per kg */
  costPerKg?: number;
  /** Optional custom ingredient snapshot if user created a custom ingredient */
  customIngredient?: UsdaIngredient;
}

export interface RecipeState {
  productName: string;
  brandName: string;
  producerAddress: string;
  permitNumber: string;
  stateSlug: string;
  servingsPerContainer: number;
  servingSizeLabel: string; // e.g. "1 cookie"
  packagesPerBatch: number;
  moistureLossPct: number; // e.g. 12 for baked cookies/bread
  groupUnderTwoPct: boolean;
  includeNutritionOnSticker: boolean;
  labelFormat: 'vertical' | 'tabular' | 'linear';
  stickerSize: '2x4' | '3.33x4' | '2x3' | '3x4' | '4x6';
  packagingCostPerPkg: number;
  labelStickerCostPerPkg: number;
  laborMinutesPerBatch: number;
  laborHourlyRate: number;
  targetRetailPrice: number;
  brandLogoDataUrl?: string;
  items: RecipeItem[];
}

export interface NutrientTotals {
  rawWeightG: number;
  cookedWeightG: number;
  servingWeightG: number;
  packageWeightG: number;
  kcal: number;
  fat: number;
  satFat: number;
  transFat: number;
  chol: number;
  sodium: number;
  carb: number;
  fiber: number;
  sugar: number;
  addedSugar: number;
  protein: number;
  vitD: number;
  calcium: number;
  iron: number;
  potassium: number;
}

export interface FdaRoundedPanel {
  servingsDisplay: string;
  servingSizeWeightG: number;
  calories: number;
  fat: { label: string; dv: number };
  satFat: { label: string; dv: number };
  transFat: { label: string };
  chol: { label: string; dv: number };
  sodium: { label: string; dv: number };
  carb: { label: string; dv: number };
  fiber: { label: string; dv: number };
  sugar: { label: string };
  addedSugar: { label: string; dv: number };
  protein: { label: string };
  vitD: { label: string; dv: number };
  calcium: { label: string; dv: number };
  iron: { label: string; dv: number };
  potassium: { label: string; dv: number };
}

export interface ComplianceCheck {
  level: 'pass' | 'warn' | 'error';
  code: string;
  title: string;
  detail: string;
}

/** Official FDA 2020 Daily Reference Values (21 CFR 101.9(c)) */
export const FDA_2020_DV = {
  fat: 78,
  satFat: 20,
  chol: 300,
  sodium: 2300,
  carb: 275,
  fiber: 28,
  addedSugar: 50,
  protein: 50,
  vitD: 20,
  calcium: 1300,
  iron: 18,
  potassium: 4700,
} as const;

export function unitToGrams(item: RecipeItem, ing: UsdaIngredient): number {
  const q = Math.max(0, Number(item.qty) || 0);
  switch (item.unit) {
    case 'g':
      return q;
    case 'oz':
      return q * 28.3495;
    case 'lb':
      return q * 453.592;
    case 'cup':
      return q * (ing.gPerCup || 240);
    case 'tbsp':
      return q * (ing.gPerTbsp || 15);
    case 'tsp':
      return q * (ing.gPerTsp || 5);
    case 'unit':
      return q * (ing.gPerUnit || 50);
    default:
      return q;
  }
}

/** Exact FDA 21 CFR 101.9 Rounding Rules */
export function roundCalories(val: number): number {
  if (val < 5) return 0;
  if (val <= 50) return Math.round(val / 5) * 5;
  return Math.round(val / 10) * 10;
}

export function roundFatGrams(val: number): { num: number; label: string } {
  if (val < 0.5) return { num: 0, label: '0g' };
  if (val < 5) {
    const r = Math.round(val * 2) / 2;
    return { num: r, label: `${r}g` };
  }
  const r = Math.round(val);
  return { num: r, label: `${r}g` };
}

export function roundCholesterol(val: number): { num: number; label: string } {
  if (val < 2) return { num: 0, label: '0mg' };
  if (val <= 5) return { num: 5, label: 'less than 5mg' };
  const r = Math.round(val / 5) * 5;
  return { num: r, label: `${r}mg` };
}

export function roundSodium(val: number): { num: number; label: string } {
  if (val < 5) return { num: 0, label: '0mg' };
  if (val <= 140) {
    const r = Math.round(val / 5) * 5;
    return { num: r, label: `${r}mg` };
  }
  const r = Math.round(val / 10) * 10;
  return { num: r, label: `${r}mg` };
}

export function roundCarbFiberSugarProtein(val: number): { num: number; label: string } {
  if (val < 0.5) return { num: 0, label: '0g' };
  if (val < 1) return { num: 1, label: 'less than 1g' };
  const r = Math.round(val);
  return { num: r, label: `${r}g` };
}

export function roundServings(val: number): string {
  if (val <= 1) return '1';
  if (val < 2) return 'about 2';
  if (val <= 5) {
    const half = Math.round(val * 2) / 2;
    return Number.isInteger(half) ? String(half) : `about ${half}`;
  }
  return String(Math.round(val));
}

export function formatDualNetWeight(grams: number): string {
  const g = Math.max(1, Math.round(grams));
  const totalOz = grams / 28.3495;
  if (totalOz >= 16) {
    const lb = Math.floor(totalOz / 16);
    const remOz = +(totalOz - lb * 16).toFixed(1);
    const lbStr = remOz >= 0.1 ? `${lb} lb ${remOz} oz` : `${lb} lb`;
    return `Net Wt. ${lbStr} (${g}g)`;
  }
  return `Net Wt. ${totalOz.toFixed(1).replace(/\.0$/, '')} oz (${g}g)`;
}

export function computeRecipeAnalysis(
  state: RecipeState,
  lookup: (id: string) => UsdaIngredient | undefined
) {
  const resolved = state.items
    .map((item) => {
      const ing = item.customIngredient || lookup(item.ingredientId);
      if (!ing) return null;
      const grams = unitToGrams(item, ing);
      const costPerKg = item.costPerKg !== undefined && item.costPerKg >= 0 ? item.costPerKg : ing.defaultCostPerKg;
      const itemCost = (grams / 1000) * costPerKg;
      return { item, ing, grams, costPerKg, itemCost };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const rawWeightG = resolved.reduce((acc, r) => acc + r.grams, 0);
  const lossFactor = 1 - Math.min(60, Math.max(0, Number(state.moistureLossPct) || 0)) / 100;
  const cookedWeightG = Math.max(1, rawWeightG * lossFactor);

  const pkgs = Math.max(1, Number(state.packagesPerBatch) || 1);
  const srvPerPkg = Math.max(0.5, Number(state.servingsPerContainer) || 1);
  const totalServingsInBatch = pkgs * srvPerPkg;
  const packageWeightG = cookedWeightG / pkgs;
  const servingWeightG = cookedWeightG / totalServingsInBatch;

  const batchTotals = {
    kcal: 0, fat: 0, satFat: 0, transFat: 0, chol: 0, sodium: 0,
    carb: 0, fiber: 0, sugar: 0, addedSugar: 0, protein: 0,
    vitD: 0, calcium: 0, iron: 0, potassium: 0,
  };

  for (const r of resolved) {
    const factor = r.grams / 100;
    batchTotals.kcal += r.ing.kcal * factor;
    batchTotals.fat += r.ing.fat * factor;
    batchTotals.satFat += r.ing.satFat * factor;
    batchTotals.transFat += r.ing.transFat * factor;
    batchTotals.chol += r.ing.chol * factor;
    batchTotals.sodium += r.ing.sodium * factor;
    batchTotals.carb += r.ing.carb * factor;
    batchTotals.fiber += r.ing.fiber * factor;
    batchTotals.sugar += r.ing.sugar * factor;
    batchTotals.addedSugar += r.ing.addedSugar * factor;
    batchTotals.protein += r.ing.protein * factor;
    batchTotals.vitD += r.ing.vitD * factor;
    batchTotals.calcium += r.ing.calcium * factor;
    batchTotals.iron += r.ing.iron * factor;
    batchTotals.potassium += r.ing.potassium * factor;
  }

  const perServing: NutrientTotals = {
    rawWeightG,
    cookedWeightG,
    servingWeightG,
    packageWeightG,
    kcal: batchTotals.kcal / totalServingsInBatch,
    fat: batchTotals.fat / totalServingsInBatch,
    satFat: batchTotals.satFat / totalServingsInBatch,
    transFat: batchTotals.transFat / totalServingsInBatch,
    chol: batchTotals.chol / totalServingsInBatch,
    sodium: batchTotals.sodium / totalServingsInBatch,
    carb: batchTotals.carb / totalServingsInBatch,
    fiber: batchTotals.fiber / totalServingsInBatch,
    sugar: batchTotals.sugar / totalServingsInBatch,
    addedSugar: batchTotals.addedSugar / totalServingsInBatch,
    protein: batchTotals.protein / totalServingsInBatch,
    vitD: batchTotals.vitD / totalServingsInBatch,
    calcium: batchTotals.calcium / totalServingsInBatch,
    iron: batchTotals.iron / totalServingsInBatch,
    potassium: batchTotals.potassium / totalServingsInBatch,
  };

  const fatR = roundFatGrams(perServing.fat);
  const satFatR = roundFatGrams(perServing.satFat);
  const transFatR = roundFatGrams(perServing.transFat);
  const cholR = roundCholesterol(perServing.chol);
  const sodiumR = roundSodium(perServing.sodium);
  const carbR = roundCarbFiberSugarProtein(perServing.carb);
  const fiberR = roundCarbFiberSugarProtein(perServing.fiber);
  const sugarR = roundCarbFiberSugarProtein(perServing.sugar);
  const addedSugarR = roundCarbFiberSugarProtein(Math.min(perServing.addedSugar, perServing.sugar));
  const proteinR = roundCarbFiberSugarProtein(perServing.protein);

  const dv = (val: number, ref: number) => Math.round((val / ref) * 100);
  const vitDR = perServing.vitD < 0.2 ? 0 : Math.round(perServing.vitD * 10) / 10;
  const calcR = Math.round(perServing.calcium / 10) * 10;
  const ironR = perServing.iron < 0.1 ? 0 : Math.round(perServing.iron * 10) / 10;
  const potR = Math.round(perServing.potassium / 10) * 10;

  const panel: FdaRoundedPanel = {
    servingsDisplay: roundServings(srvPerPkg),
    servingSizeWeightG: Math.round(servingWeightG),
    calories: roundCalories(perServing.kcal),
    fat: { label: fatR.label, dv: dv(fatR.num, FDA_2020_DV.fat) },
    satFat: { label: satFatR.label, dv: dv(satFatR.num, FDA_2020_DV.satFat) },
    transFat: { label: transFatR.label },
    chol: { label: cholR.label, dv: dv(cholR.num, FDA_2020_DV.chol) },
    sodium: { label: sodiumR.label, dv: dv(sodiumR.num, FDA_2020_DV.sodium) },
    carb: { label: carbR.label, dv: dv(carbR.num, FDA_2020_DV.carb) },
    fiber: { label: fiberR.label, dv: dv(fiberR.num, FDA_2020_DV.fiber) },
    sugar: { label: sugarR.label },
    addedSugar: { label: addedSugarR.label, dv: dv(addedSugarR.num, FDA_2020_DV.addedSugar) },
    protein: { label: proteinR.label },
    vitD: { label: `${vitDR}mcg`, dv: dv(perServing.vitD, FDA_2020_DV.vitD) },
    calcium: { label: `${calcR}mg`, dv: dv(perServing.calcium, FDA_2020_DV.calcium) },
    iron: { label: `${ironR}mg`, dv: dv(perServing.iron, FDA_2020_DV.iron) },
    potassium: { label: `${potR}mg`, dv: dv(perServing.potassium, FDA_2020_DV.potassium) },
  };

  // Descending-weight FDA ingredient list (21 CFR 101.4)
  const mergedByLabel = new Map<string, number>();
  for (const r of resolved) {
    if (r.grams <= 0) continue;
    const key = r.ing.labelName || r.ing.name;
    mergedByLabel.set(key, (mergedByLabel.get(key) || 0) + r.grams);
  }
  const sortedIngs = [...mergedByLabel.entries()].sort((a, b) => b[1] - a[1]);
  const major = sortedIngs.filter(([, g]) => rawWeightG > 0 && g / rawWeightG >= 0.02);
  const minor = sortedIngs.filter(([, g]) => rawWeightG > 0 && g / rawWeightG < 0.02);

  let ingredientStatement = sortedIngs.map(([n]) => n).join(', ');
  if (state.groupUnderTwoPct && minor.length >= 2 && major.length > 0) {
    ingredientStatement = `${major.map(([n]) => n).join(', ')}, Contains 2% or less of: ${minor.map(([n]) => n).join(', ')}`;
  }

  // FDA 9 Major Allergens (FALCPA + FASTER Act 2023 Sesame)
  const allergenSet = new Set<string>();
  const treeNuts = new Set<string>();
  for (const r of resolved) {
    if (r.grams <= 0) continue;
    for (const a of r.ing.allergens || []) {
      if (a === 'Tree Nuts') {
        if (r.ing.treeNutSpecies) treeNuts.add(r.ing.treeNutSpecies);
        else allergenSet.add('Tree Nuts');
      } else {
        allergenSet.add(a);
      }
    }
  }
  if (treeNuts.size > 0) {
    allergenSet.add(`Tree Nuts (${[...treeNuts].join(', ')})`);
  }
  const allergens = [...allergenSet];
  const allergenStatement = allergens.length ? `CONTAINS: ${allergens.join(', ')}.` : '';

  // Cost & Margin analysis
  const ingredientCostBatch = resolved.reduce((acc, r) => acc + r.itemCost, 0);
  const packagingCostBatch =
    pkgs * ((Number(state.packagingCostPerPkg) || 0) + (Number(state.labelStickerCostPerPkg) || 0));
  const laborCostBatch = ((Number(state.laborMinutesPerBatch) || 0) / 60) * (Number(state.laborHourlyRate) || 0);
  const totalBatchCost = ingredientCostBatch + packagingCostBatch + laborCostBatch;
  const cogsPerPkg = totalBatchCost / pkgs;
  const ingCostPerPkg = ingredientCostBatch / pkgs;
  const suggestedWholesale = Math.ceil(cogsPerPkg * 2.0 * 4) / 4; // 50% wholesale margin, rounded to $0.25
  const suggestedRetail = Math.ceil(cogsPerPkg * 3.5 * 4) / 4; // ~71% farmers market / DTC retail margin
  const targetRetail = Math.max(0.01, Number(state.targetRetailPrice) || suggestedRetail);
  const retailGrossProfit = targetRetail - cogsPerPkg;
  const retailMarginPct = (retailGrossProfit / targetRetail) * 100;
  const wholesalePrice = targetRetail * 0.5;
  const wholesaleMarginPct = wholesalePrice > 0 ? ((wholesalePrice - cogsPerPkg) / wholesalePrice) * 100 : 0;

  // Domain-Insider Mistake-Proof Compliance Audit
  const checks: ComplianceCheck[] = [];
  if (resolved.length === 0 || rawWeightG <= 0) {
    checks.push({
      level: 'error',
      code: 'NO_INGREDIENTS',
      title: 'Add at least one ingredient with weight > 0',
      detail: 'Enter ingredients to compute FDA 21 CFR 101.9 nutrition values and descending ingredient order.',
    });
  } else {
    checks.push({
      level: 'pass',
      code: 'DESC_ORDER',
      title: `Ingredients auto-sorted by descending weight (${sortedIngs.length} items)`,
      detail: `Heaviest ingredient: ${sortedIngs[0][0]} (${Math.round((sortedIngs[0][1] / rawWeightG) * 100)}% of raw batch).`,
    });
  }

  if (allergens.length > 0) {
    const hasSesame = allergens.some((a) => a.includes('Sesame'));
    checks.push({
      level: 'pass',
      code: 'ALLERGENS_FLAGGED',
      title: `FDA 9 Major Allergens detected (${allergens.length})`,
      detail: hasSesame
        ? `${allergenStatement} Includes Sesame per FASTER Act (mandatory since Jan 2023).`
        : `${allergenStatement} Declared immediately below ingredient list per FALCPA.`,
    });
  } else {
    checks.push({
      level: 'warn',
      code: 'NO_ALLERGENS',
      title: 'No FDA Top-9 allergens detected',
      detail: 'Double-check custom/packaged sub-ingredients (butter, soy lecithin, wheat flour, sesame oil) for hidden allergens.',
    });
  }

  if (!state.brandName.trim() || !state.producerAddress.trim()) {
    checks.push({
      level: 'warn',
      code: 'PRODUCER_MISSING',
      title: 'Producer name or address incomplete',
      detail: 'Both FDA (21 CFR 101.5) and every state Cottage Food law require the business name and street/city address on the label.',
    });
  } else {
    checks.push({
      level: 'pass',
      code: 'PRODUCER_OK',
      title: 'Producer identity & dual-unit net weight present',
      detail: `${formatDualNetWeight(packageWeightG)} meets FPLA US Customary + Metric requirement.`,
    });
  }

  if (state.moistureLossPct === 0 && resolved.some((r) => ['ap-flour', 'bread-flour', 'whole-wheat-flour'].includes(r.ing.id))) {
    checks.push({
      level: 'warn',
      code: 'MOISTURE_HINT',
      title: 'Baked goods tip: Moisture loss is set to 0%',
      detail: 'Cookies, bread, and brownies typically lose 8%–18% water weight in the oven. Adjust moisture loss so per-gram calories stay accurate.',
    });
  }

  if (wholesaleMarginPct < 30 && resolved.length > 0) {
    checks.push({
      level: 'warn',
      code: 'LOW_WHOLESALE_MARGIN',
      title: `Wholesale margin is tight (${wholesaleMarginPct.toFixed(0)}%)`,
      detail: `At $${targetRetail.toFixed(2)} retail ($${wholesalePrice.toFixed(2)} wholesale @ 50%), COGS is $${cogsPerPkg.toFixed(2)}/pkg. Consider retail ≥ $${suggestedRetail.toFixed(2)}.`,
    });
  }

  return {
    resolved,
    perServing,
    panel,
    ingredientStatement,
    allergens,
    allergenStatement,
    netWeightDisplay: formatDualNetWeight(packageWeightG),
    cost: {
      ingredientCostBatch,
      packagingCostBatch,
      laborCostBatch,
      totalBatchCost,
      cogsPerPkg,
      ingCostPerPkg,
      suggestedWholesale,
      suggestedRetail,
      targetRetail,
      retailGrossProfit,
      retailMarginPct,
      wholesalePrice,
      wholesaleMarginPct,
    },
    checks,
  };
}

function escXml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if (cur.length + 1 + w.length <= maxChars) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Pure Vector SVG Renderer for FDA 2020 Nutrition Facts Panels
 * Supports: 'vertical' (Standard), 'tabular' (Horizontal small-package), 'linear' (Tiny package)
 */
export function renderFdaNutritionSvg(
  panel: FdaRoundedPanel,
  servingSizeLabel: string,
  format: 'vertical' | 'tabular' | 'linear',
  watermarked: boolean
): { svg: string; width: number; height: number } {
  const font = 'Helvetica, Arial, sans-serif';
  const wm = watermarked
    ? `<g opacity="0.16" transform="rotate(-24 140 240)"><text x="140" y="210" font-family="${font}" font-size="22" font-weight="900" fill="#B84323" text-anchor="middle">PANTRYLABEL DRAFT</text><text x="140" y="236" font-family="${font}" font-size="11" font-weight="700" fill="#B84323" text-anchor="middle">UNLOCK PRO FOR CLEAN PRINT</text></g>`
    : '';

  if (format === 'linear') {
    const line1 = `Nutrition Facts Servings: ${panel.servingsDisplay}, Serv. size: ${servingSizeLabel} (${panel.servingSizeWeightG}g), Amount per serving: Calories ${panel.calories}, Total Fat ${panel.fat.label} (${panel.fat.dv}% DV), Sat. Fat ${panel.satFat.label} (${panel.satFat.dv}% DV), Trans Fat ${panel.transFat.label}, Cholest. ${panel.chol.label} (${panel.chol.dv}% DV), Sodium ${panel.sodium.label} (${panel.sodium.dv}% DV), Total Carb. ${panel.carb.label} (${panel.carb.dv}% DV), Fiber ${panel.fiber.label} (${panel.fiber.dv}% DV), Total Sugars ${panel.sugar.label} (Incl. ${panel.addedSugar.label} Added Sugars, ${panel.addedSugar.dv}% DV), Protein ${panel.protein.label}, Vit. D (${panel.vitD.dv}% DV), Calcium (${panel.calcium.dv}% DV), Iron (${panel.iron.dv}% DV), Potas. (${panel.potassium.dv}% DV).`;
    const lines = wrapText(line1, 56);
    const width = 360;
    const height = Math.max(110, 24 + lines.length * 14);
    const tspans = lines
      .map((l, idx) => `<text x="10" y="${20 + idx * 14}" font-family="${font}" font-size="9.5" fill="#000">${escXml(l)}</text>`)
      .join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;display:block">
  <rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF"/>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#000000" stroke-width="1.5"/>
  ${tspans}
  ${watermarked ? `<text x="${width / 2}" y="${height / 2}" font-family="${font}" font-size="16" font-weight="900" fill="#B84323" opacity="0.2" text-anchor="middle">PANTRYLABEL DRAFT</text>` : ''}
</svg>`;
    return { svg, width, height };
  }

  if (format === 'tabular') {
    const width = 540;
    const height = 188;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;display:block">
  <rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF"/>
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#000000" stroke-width="1.5"/>
  <!-- Left Column -->
  <text x="10" y="26" font-family="${font}" font-size="19" font-weight="900" fill="#000">Nutrition</text>
  <text x="10" y="45" font-family="${font}" font-size="19" font-weight="900" fill="#000">Facts</text>
  <line x1="10" y1="53" x2="122" y2="53" stroke="#000" stroke-width="1"/>
  <text x="10" y="66" font-family="${font}" font-size="9.5" fill="#000">${escXml(panel.servingsDisplay)} servings/container</text>
  <text x="10" y="80" font-family="${font}" font-size="10" font-weight="700" fill="#000">Serving size</text>
  <text x="10" y="93" font-family="${font}" font-size="10" font-weight="700" fill="#000">${escXml(servingSizeLabel)} (${panel.servingSizeWeightG}g)</text>
  <line x1="10" y1="102" x2="122" y2="102" stroke="#000" stroke-width="5"/>
  <text x="10" y="124" font-family="${font}" font-size="12" font-weight="900" fill="#000">Calories</text>
  <text x="122" y="132" font-family="${font}" font-size="24" font-weight="900" fill="#000" text-anchor="end">${panel.calories}</text>
  <text x="10" y="148" font-family="${font}" font-size="8.5" fill="#000">per serving</text>
  <line x1="130" y1="2" x2="130" y2="${height - 2}" stroke="#000" stroke-width="1"/>

  <!-- Middle Column -->
  <text x="138" y="17" font-family="${font}" font-size="8.5" font-weight="700" fill="#000">Amount/serving</text>
  <text x="328" y="17" font-family="${font}" font-size="8.5" font-weight="700" fill="#000" text-anchor="end">% DV*</text>
  <line x1="138" y1="22" x2="328" y2="22" stroke="#000" stroke-width="4"/>
  <text x="138" y="38" font-family="${font}" font-size="10" fill="#000"><tspan font-weight="700">Total Fat</tspan> ${escXml(panel.fat.label)}</text>
  <text x="328" y="38" font-family="${font}" font-size="10" font-weight="700" fill="#000" text-anchor="end">${panel.fat.dv}%</text>
  <line x1="138" y1="44" x2="328" y2="44" stroke="#000" stroke-width="0.6"/>
  <text x="148" y="58" font-family="${font}" font-size="9.5" fill="#000">Saturated Fat ${escXml(panel.satFat.label)}</text>
  <text x="328" y="58" font-family="${font}" font-size="9.5" font-weight="700" fill="#000" text-anchor="end">${panel.satFat.dv}%</text>
  <line x1="148" y1="64" x2="328" y2="64" stroke="#000" stroke-width="0.6"/>
  <text x="148" y="78" font-family="${font}" font-size="9.5" fill="#000"><tspan font-style="italic">Trans</tspan> Fat ${escXml(panel.transFat.label)}</text>
  <line x1="138" y1="84" x2="328" y2="84" stroke="#000" stroke-width="0.6"/>
  <text x="138" y="98" font-family="${font}" font-size="10" fill="#000"><tspan font-weight="700">Cholesterol</tspan> ${escXml(panel.chol.label)}</text>
  <text x="328" y="98" font-family="${font}" font-size="10" font-weight="700" fill="#000" text-anchor="end">${panel.chol.dv}%</text>
  <line x1="138" y1="104" x2="328" y2="104" stroke="#000" stroke-width="0.6"/>
  <text x="138" y="118" font-family="${font}" font-size="10" fill="#000"><tspan font-weight="700">Sodium</tspan> ${escXml(panel.sodium.label)}</text>
  <text x="328" y="118" font-family="${font}" font-size="10" font-weight="700" fill="#000" text-anchor="end">${panel.sodium.dv}%</text>
  <line x1="138" y1="126" x2="530" y2="126" stroke="#000" stroke-width="3"/>
  <text x="138" y="142" font-family="${font}" font-size="8.5" fill="#000">Vitamin D ${panel.vitD.dv}% • Calcium ${panel.calcium.dv}% • Iron ${panel.iron.dv}% • Potassium ${panel.potassium.dv}%</text>
  <text x="138" y="160" font-family="${font}" font-size="7.5" fill="#000">* The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet.</text>
  <text x="138" y="172" font-family="${font}" font-size="7.5" fill="#000">2,000 calories a day is used for general nutrition advice.</text>

  <!-- Right Column -->
  <text x="342" y="17" font-family="${font}" font-size="8.5" font-weight="700" fill="#000">Amount/serving</text>
  <text x="530" y="17" font-family="${font}" font-size="8.5" font-weight="700" fill="#000" text-anchor="end">% DV*</text>
  <line x1="342" y1="22" x2="530" y2="22" stroke="#000" stroke-width="4"/>
  <text x="342" y="38" font-family="${font}" font-size="10" fill="#000"><tspan font-weight="700">Total Carb.</tspan> ${escXml(panel.carb.label)}</text>
  <text x="530" y="38" font-family="${font}" font-size="10" font-weight="700" fill="#000" text-anchor="end">${panel.carb.dv}%</text>
  <line x1="342" y1="44" x2="530" y2="44" stroke="#000" stroke-width="0.6"/>
  <text x="352" y="58" font-family="${font}" font-size="9.5" fill="#000">Dietary Fiber ${escXml(panel.fiber.label)}</text>
  <text x="530" y="58" font-family="${font}" font-size="9.5" font-weight="700" fill="#000" text-anchor="end">${panel.fiber.dv}%</text>
  <line x1="352" y1="64" x2="530" y2="64" stroke="#000" stroke-width="0.6"/>
  <text x="352" y="78" font-family="${font}" font-size="9.5" fill="#000">Total Sugars ${escXml(panel.sugar.label)}</text>
  <line x1="362" y1="84" x2="530" y2="84" stroke="#000" stroke-width="0.6"/>
  <text x="362" y="98" font-family="${font}" font-size="9" fill="#000">Incl. ${escXml(panel.addedSugar.label)} Added Sugars</text>
  <text x="530" y="98" font-family="${font}" font-size="9.5" font-weight="700" fill="#000" text-anchor="end">${panel.addedSugar.dv}%</text>
  <line x1="342" y1="104" x2="530" y2="104" stroke="#000" stroke-width="0.6"/>
  <text x="342" y="118" font-family="${font}" font-size="10" fill="#000"><tspan font-weight="700">Protein</tspan> ${escXml(panel.protein.label)}</text>
  ${watermarked ? `<text x="270" y="98" font-family="${font}" font-size="22" font-weight="900" fill="#B84323" opacity="0.18" text-anchor="middle">PANTRYLABEL DRAFT</text>` : ''}
</svg>`;
    return { svg, width, height };
  }

  // Standard FDA 2020 Vertical Panel (280 x 545)
  const width = 280;
  const height = 546;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;display:block">
  <rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF"/>
  <rect x="3" y="3" width="${width - 6}" height="${height - 6}" fill="none" stroke="#000000" stroke-width="1.5"/>
  <text x="12" y="36" font-family="${font}" font-size="31" font-weight="900" letter-spacing="-0.8" fill="#000">Nutrition Facts</text>
  <line x1="12" y1="44" x2="268" y2="44" stroke="#000" stroke-width="1"/>
  <text x="12" y="61" font-family="${font}" font-size="13" fill="#000">${escXml(panel.servingsDisplay)} servings per container</text>
  <text x="12" y="81" font-family="${font}" font-size="14" font-weight="900" fill="#000">Serving size</text>
  <text x="268" y="81" font-family="${font}" font-size="14" font-weight="900" fill="#000" text-anchor="end">${escXml(servingSizeLabel)} (${panel.servingSizeWeightG}g)</text>
  <line x1="12" y1="92" x2="268" y2="92" stroke="#000" stroke-width="10"/>

  <text x="12" y="114" font-family="${font}" font-size="10.5" font-weight="900" fill="#000">Amount per serving</text>
  <text x="12" y="142" font-family="${font}" font-size="25" font-weight="900" fill="#000">Calories</text>
  <text x="268" y="144" font-family="${font}" font-size="38" font-weight="900" fill="#000" text-anchor="end">${panel.calories}</text>
  <line x1="12" y1="154" x2="268" y2="154" stroke="#000" stroke-width="5"/>

  <text x="268" y="170" font-family="${font}" font-size="10.5" font-weight="900" fill="#000" text-anchor="end">% Daily Value*</text>
  <line x1="12" y1="176" x2="268" y2="176" stroke="#000" stroke-width="0.9"/>

  <text x="12" y="193" font-family="${font}" font-size="12" fill="#000"><tspan font-weight="900">Total Fat</tspan> ${escXml(panel.fat.label)}</text>
  <text x="268" y="193" font-family="${font}" font-size="12" font-weight="900" fill="#000" text-anchor="end">${panel.fat.dv}%</text>
  <line x1="12" y1="200" x2="268" y2="200" stroke="#000" stroke-width="0.8"/>

  <text x="26" y="217" font-family="${font}" font-size="11.5" fill="#000">Saturated Fat ${escXml(panel.satFat.label)}</text>
  <text x="268" y="217" font-family="${font}" font-size="11.5" font-weight="900" fill="#000" text-anchor="end">${panel.satFat.dv}%</text>
  <line x1="26" y1="224" x2="268" y2="224" stroke="#000" stroke-width="0.8"/>

  <text x="26" y="241" font-family="${font}" font-size="11.5" fill="#000"><tspan font-style="italic">Trans</tspan> Fat ${escXml(panel.transFat.label)}</text>
  <line x1="12" y1="248" x2="268" y2="248" stroke="#000" stroke-width="0.8"/>

  <text x="12" y="265" font-family="${font}" font-size="12" fill="#000"><tspan font-weight="900">Cholesterol</tspan> ${escXml(panel.chol.label)}</text>
  <text x="268" y="265" font-family="${font}" font-size="12" font-weight="900" fill="#000" text-anchor="end">${panel.chol.dv}%</text>
  <line x1="12" y1="272" x2="268" y2="272" stroke="#000" stroke-width="0.8"/>

  <text x="12" y="289" font-family="${font}" font-size="12" fill="#000"><tspan font-weight="900">Sodium</tspan> ${escXml(panel.sodium.label)}</text>
  <text x="268" y="289" font-family="${font}" font-size="12" font-weight="900" fill="#000" text-anchor="end">${panel.sodium.dv}%</text>
  <line x1="12" y1="296" x2="268" y2="296" stroke="#000" stroke-width="0.8"/>

  <text x="12" y="313" font-family="${font}" font-size="12" fill="#000"><tspan font-weight="900">Total Carbohydrate</tspan> ${escXml(panel.carb.label)}</text>
  <text x="268" y="313" font-family="${font}" font-size="12" font-weight="900" fill="#000" text-anchor="end">${panel.carb.dv}%</text>
  <line x1="12" y1="320" x2="268" y2="320" stroke="#000" stroke-width="0.8"/>

  <text x="26" y="337" font-family="${font}" font-size="11.5" fill="#000">Dietary Fiber ${escXml(panel.fiber.label)}</text>
  <text x="268" y="337" font-family="${font}" font-size="11.5" font-weight="900" fill="#000" text-anchor="end">${panel.fiber.dv}%</text>
  <line x1="26" y1="344" x2="268" y2="344" stroke="#000" stroke-width="0.8"/>

  <text x="26" y="361" font-family="${font}" font-size="11.5" fill="#000">Total Sugars ${escXml(panel.sugar.label)}</text>
  <line x1="40" y1="368" x2="268" y2="368" stroke="#000" stroke-width="0.8"/>

  <text x="40" y="385" font-family="${font}" font-size="11" fill="#000">Includes ${escXml(panel.addedSugar.label)} Added Sugars</text>
  <text x="268" y="385" font-family="${font}" font-size="11.5" font-weight="900" fill="#000" text-anchor="end">${panel.addedSugar.dv}%</text>
  <line x1="12" y1="392" x2="268" y2="392" stroke="#000" stroke-width="0.8"/>

  <text x="12" y="409" font-family="${font}" font-size="12" fill="#000"><tspan font-weight="900">Protein</tspan> ${escXml(panel.protein.label)}</text>
  <line x1="12" y1="420" x2="268" y2="420" stroke="#000" stroke-width="10"/>

  <text x="12" y="438" font-family="${font}" font-size="11" fill="#000">Vitamin D ${escXml(panel.vitD.label)}</text>
  <text x="268" y="438" font-family="${font}" font-size="11" fill="#000" text-anchor="end">${panel.vitD.dv}%</text>
  <line x1="12" y1="444" x2="268" y2="444" stroke="#000" stroke-width="0.7"/>

  <text x="12" y="459" font-family="${font}" font-size="11" fill="#000">Calcium ${escXml(panel.calcium.label)}</text>
  <text x="268" y="459" font-family="${font}" font-size="11" fill="#000" text-anchor="end">${panel.calcium.dv}%</text>
  <line x1="12" y1="465" x2="268" y2="465" stroke="#000" stroke-width="0.7"/>

  <text x="12" y="480" font-family="${font}" font-size="11" fill="#000">Iron ${escXml(panel.iron.label)}</text>
  <text x="268" y="480" font-family="${font}" font-size="11" fill="#000" text-anchor="end">${panel.iron.dv}%</text>
  <line x1="12" y1="486" x2="268" y2="486" stroke="#000" stroke-width="0.7"/>

  <text x="12" y="501" font-family="${font}" font-size="11" fill="#000">Potassium ${escXml(panel.potassium.label)}</text>
  <text x="268" y="501" font-family="${font}" font-size="11" fill="#000" text-anchor="end">${panel.potassium.dv}%</text>
  <line x1="12" y1="509" x2="268" y2="509" stroke="#000" stroke-width="4"/>

  <text x="12" y="523" font-family="${font}" font-size="7.8" fill="#000">* The % Daily Value (DV) tells you how much a nutrient in a</text>
  <text x="18" y="533" font-family="${font}" font-size="7.8" fill="#000">serving of food contributes to a daily diet. 2,000 calories a</text>
  <text x="18" y="542" font-family="${font}" font-size="7.8" fill="#000">day is used for general nutrition advice.</text>
  ${wm}
</svg>`;
  return { svg, width, height };
}

/**
 * Pure Vector SVG Renderer for 50-State Cottage Food Compliance Sticker
 * Sized at 96px/inch logical SVG coordinates for exact 2x4, 3.33x4, 2x3, or 3x4 print scaling
 */
export function renderCottageStickerSvg(opts: {
  size: '2x4' | '3.33x4' | '2x3' | '3x4' | '4x6';
  productName: string;
  brandName: string;
  producerAddress: string;
  permitNumber: string;
  ingredientStatement: string;
  allergenStatement: string;
  netWeightDisplay: string;
  disclaimerText: string;
  watermarked: boolean;
  logoDataUrl?: string;
}): { svg: string; width: number; height: number; widthIn: number; heightIn: number } {
  const dims = {
    '2x4': { wIn: 4.0, hIn: 2.0 },
    '3.33x4': { wIn: 4.0, hIn: 3.33 },
    '2x3': { wIn: 3.0, hIn: 2.0 },
    '3x4': { wIn: 4.0, hIn: 3.0 },
    '4x6': { wIn: 6.0, hIn: 4.0 },
  }[opts.size];

  const width = Math.round(dims.wIn * 100);
  const height = Math.round(dims.hIn * 100);
  const font = 'Helvetica, Arial, sans-serif';
  const serif = "Georgia, 'Times New Roman', serif";
  const compactW = dims.wIn < 3.5;
  const compactH = dims.hIn < 2.5;

  // Footer layout: stack producer line above Net Wt on compact 2x3 stickers so they NEVER overlap
  const prodLineRaw = [opts.producerAddress, opts.permitNumber ? `Permit #${opts.permitNumber}` : ''].filter(Boolean).join(' • ') || 'Producer Street Address, City, ST';
  const stackedFooter = compactW || prodLineRaw.length > 36;
  const footerTopY = stackedFooter ? height - 30 : height - 20;

  // Disclaimer box sits cleanly above footer
  const discFontSize = compactW ? 6.6 : 7.4;
  const discLineH = compactW ? 8.5 : 9.8;
  const discMaxChars = compactW ? 52 : 68;
  const discLines = wrapText(opts.disclaimerText || '', discMaxChars).slice(0, 3);
  const discBoxH = discLines.length ? discLines.length * discLineH + 7 : 0;
  const discBoxTop = discLines.length ? footerTopY - discBoxH - 4 : footerTopY - 2;

  let y = compactH ? 24 : 30;
  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF"/>`);
  parts.push(`<rect x="6" y="6" width="${width - 12}" height="${height - 12}" rx="4" fill="none" stroke="#1F1B16" stroke-width="1.5"/>`);

  // Optional local brand logo (rendered cleanly above title, never uploaded)
  const safeLogo = opts.logoDataUrl && /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,/i.test(opts.logoDataUrl) ? opts.logoDataUrl : '';
  if (safeLogo) {
    const logoH = compactH ? 20 : 28;
    const logoW = compactH ? 56 : 78;
    parts.push(`<image href="${escXml(safeLogo)}" x="${(width - logoW) / 2}" y="10" width="${logoW}" height="${logoH}" preserveAspectRatio="xMidYMid meet"/>`);
    y = 10 + logoH + (compactH ? 12 : 14);
  }

  // Header brand + product name (auto-scale long titles on compact stickers)
  const prodTitle = opts.productName || 'Small-Batch Product';
  const titleSize = compactW ? (prodTitle.length > 26 ? 11.5 : 13.5) : (prodTitle.length > 32 ? 14.5 : 17);
  parts.push(`<text x="${width / 2}" y="${y}" font-family="${serif}" font-size="${titleSize}" font-weight="700" fill="#1F1B16" text-anchor="middle">${escXml(prodTitle)}</text>`);
  y += compactH ? 12 : 14;
  parts.push(`<text x="${width / 2}" y="${y}" font-family="${font}" font-size="8" font-weight="700" letter-spacing="0.9" fill="#5C544B" text-anchor="middle">${escXml((opts.brandName || 'Your Kitchen Name').toUpperCase())}</text>`);
  y += 7;
  parts.push(`<line x1="14" y1="${y}" x2="${width - 14}" y2="${y}" stroke="#1F1B16" stroke-width="0.9"/>`);
  y += 11;

  // Adaptive ingredient wrapping so long ingredient lists fit without mid-word truncation or overlapping allergens/disclaimer
  const allergenReserve = opts.allergenStatement ? 13 : 2;
  const availIngH = Math.max(24, discBoxTop - allergenReserve - y);
  const fullIngText = `INGREDIENTS: ${opts.ingredientStatement || 'Add ingredients to generate list.'}`;

  let ingFont = compactW ? 7.6 : 8.5;
  let ingLineH = compactW ? 9.4 : 11;
  let ingChars = compactW ? 48 : 66;
  let ingLines = wrapText(fullIngText, ingChars);

  if (ingLines.length * ingLineH > availIngH) {
    ingFont = compactW ? 6.8 : 7.5;
    ingLineH = compactW ? 8.3 : 9.4;
    ingChars = compactW ? 55 : 76;
    ingLines = wrapText(fullIngText, ingChars);
  }
  if (ingLines.length * ingLineH > availIngH) {
    ingFont = compactW ? 6.1 : 6.7;
    ingLineH = compactW ? 7.4 : 8.4;
    ingChars = compactW ? 62 : 86;
    ingLines = wrapText(fullIngText, ingChars);
  }

  const maxIngLines = Math.max(2, Math.floor(availIngH / ingLineH));
  if (ingLines.length > maxIngLines) {
    const trimmed = ingLines.slice(0, maxIngLines);
    const last = trimmed[trimmed.length - 1].replace(/[,;:\s]+$/, '');
    trimmed[trimmed.length - 1] = last.length > ingChars - 2 ? last.slice(0, ingChars - 2).replace(/\s+\S*$/, '') + '…' : last + '…';
    ingLines = trimmed;
  }

  for (const line of ingLines) {
    parts.push(`<text x="14" y="${y}" font-family="${font}" font-size="${ingFont}" fill="#1F1B16">${escXml(line)}</text>`);
    y += ingLineH;
  }

  // Allergens
  if (opts.allergenStatement) {
    const alText = opts.allergenStatement.length > (compactW ? 48 : 68)
      ? opts.allergenStatement
      : opts.allergenStatement;
    const alSize = compactW ? (alText.length > 42 ? 7.2 : 8.2) : 9;
    y += 1.5;
    parts.push(`<text x="14" y="${y}" font-family="${font}" font-size="${alSize}" font-weight="900" fill="#000000">${escXml(alText)}</text>`);
    y += 11;
  }

  // State mandatory disclaimer box
  if (discLines.length) {
    parts.push(`<rect x="13" y="${discBoxTop}" width="${width - 26}" height="${discBoxH}" rx="2" fill="#F8F5F0" stroke="#D4CBC0" stroke-width="0.8"/>`);
    discLines.forEach((dl, idx) => {
      parts.push(`<text x="${width / 2}" y="${discBoxTop + 9 + idx * discLineH}" font-family="${font}" font-size="${discFontSize}" font-weight="700" fill="#1F1B16" text-anchor="middle">${escXml(dl)}</text>`);
    });
  }

  // Footer: Guaranteed zero-overlap producer address + Dual Net Wt
  if (stackedFooter) {
    const prodMax = compactW ? 52 : 70;
    const prodShort = prodLineRaw.length > prodMax ? prodLineRaw.slice(0, prodMax - 1).trimEnd() + '…' : prodLineRaw;
    parts.push(`<text x="14" y="${height - 22}" font-family="${font}" font-size="${compactW ? 6.8 : 7.4}" fill="#3D362F">${escXml(prodShort)}</text>`);
    parts.push(`<text x="${width - 14}" y="${height - 12}" font-family="${font}" font-size="${compactW ? 7.8 : 8.4}" font-weight="900" fill="#000000" text-anchor="end">${escXml(opts.netWeightDisplay)}</text>`);
  } else {
    const footY = height - 13;
    parts.push(`<text x="14" y="${footY}" font-family="${font}" font-size="7.8" fill="#3D362F">${escXml(prodLineRaw)}</text>`);
    parts.push(`<text x="${width - 14}" y="${footY}" font-family="${font}" font-size="8.4" font-weight="900" fill="#000000" text-anchor="end">${escXml(opts.netWeightDisplay)}</text>`);
  }

  if (opts.watermarked) {
    parts.push(`<text x="${width / 2}" y="${height / 2 + 4}" font-family="${font}" font-size="18" font-weight="900" fill="#B84323" opacity="0.18" text-anchor="middle">PANTRYLABEL DRAFT</text>`);
    parts.push(`<text x="${width / 2}" y="${height - 3}" font-family="${font}" font-size="5.5" fill="#7A6F64" opacity="0.85" text-anchor="middle">Draft via pantrylabel.com</text>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;display:block">\n  ${parts.join('\n  ')}\n</svg>`;
  return { svg, width, height, widthIn: dims.wIn, heightIn: dims.hIn };
}

/**
 * Combo Retail Label Renderer:
 * Places FDA 2020 Nutrition Facts Panel (left) + Ingredients, Allergens, State Disclaimer & Producer Info (right)
 * on a single 3.33"x4" (Avery 5164) or 4"x6" thermal label.
 */
export function renderComboLabelSvg(opts: {
  size: '3.33x4' | '4x6';
  panel: FdaRoundedPanel;
  servingSizeLabel: string;
  productName: string;
  brandName: string;
  producerAddress: string;
  permitNumber: string;
  ingredientStatement: string;
  allergenStatement: string;
  netWeightDisplay: string;
  disclaimerText: string;
  watermarked: boolean;
  logoDataUrl?: string;
}): { svg: string; width: number; height: number; widthIn: number; heightIn: number } {
  const isLarge = opts.size === '4x6';
  const wIn = isLarge ? 6.0 : 4.0;
  const hIn = isLarge ? 4.0 : 3.33;
  const width = Math.round(wIn * 100);
  const height = Math.round(hIn * 100);
  const font = 'Helvetica, Arial, sans-serif';
  const serif = "Georgia, 'Times New Roman', serif";

  const nf = renderFdaNutritionSvg(opts.panel, opts.servingSizeLabel, 'vertical', false);
  const nfInner = nf.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const nfPad = 12;
  const nfTargetH = height - nfPad * 2;
  const nfScale = nfTargetH / nf.height;
  const nfTargetW = nf.width * nfScale;

  const rightX = Math.round(nfPad + nfTargetW + 12);
  const rightW = width - rightX - 12;
  const rightCenter = rightX + rightW / 2;

  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${width}" height="${height}" fill="#FFFFFF"/>`);
  parts.push(`<rect x="5" y="5" width="${width - 10}" height="${height - 10}" rx="4" fill="none" stroke="#1F1B16" stroke-width="1.4"/>`);
  parts.push(`<g transform="translate(${nfPad}, ${nfPad}) scale(${nfScale.toFixed(4)})">${nfInner}</g>`);

  let y = isLarge ? 34 : 28;
  const safeComboLogo = opts.logoDataUrl && /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,/i.test(opts.logoDataUrl) ? opts.logoDataUrl : '';
  if (safeComboLogo) {
    const logoH = isLarge ? 28 : 22;
    const logoW = isLarge ? 76 : 60;
    parts.push(`<image href="${escXml(safeComboLogo)}" x="${rightCenter - logoW / 2}" y="12" width="${logoW}" height="${logoH}" preserveAspectRatio="xMidYMid meet"/>`);
    y = 12 + logoH + (isLarge ? 16 : 13);
  }
  const titleText = opts.productName || 'Small-Batch Product';
  const titleChars = isLarge ? 30 : 24;
  const titleLines = wrapText(titleText, titleChars).slice(0, 2);
  const titleSize = isLarge ? 16 : 12.5;
  for (const tl of titleLines) {
    parts.push(`<text x="${rightCenter}" y="${y}" font-family="${serif}" font-size="${titleSize}" font-weight="700" fill="#1F1B16" text-anchor="middle">${escXml(tl)}</text>`);
    y += isLarge ? 18 : 14;
  }
  parts.push(`<text x="${rightCenter}" y="${y}" font-family="${font}" font-size="${isLarge ? 9 : 7.5}" font-weight="700" letter-spacing="1" fill="#5C544B" text-anchor="middle">${escXml((opts.brandName || 'Your Kitchen Name').toUpperCase())}</text>`);
  y += 8;
  parts.push(`<line x1="${rightX}" y1="${y}" x2="${width - 14}" y2="${y}" stroke="#1F1B16" stroke-width="0.9"/>`);
  y += 14;

  // Footer & Disclaimer anchored at bottom of right column
  const prodLineRaw = [opts.producerAddress, opts.permitNumber ? `Permit #${opts.permitNumber}` : ''].filter(Boolean).join(' • ') || 'Producer Street Address, City, ST';
  const prodLines = wrapText(prodLineRaw, isLarge ? 52 : 38).slice(0, 2);
  const netWtY = height - 14;
  const prodStartY = netWtY - prodLines.length * (isLarge ? 10 : 8.5) - 2;

  const discFont = isLarge ? 7.6 : 6.4;
  const discLineH = isLarge ? 9.8 : 8.2;
  const discLines = wrapText(opts.disclaimerText || '', isLarge ? 52 : 38).slice(0, 3);
  const discBoxH = discLines.length ? discLines.length * discLineH + 8 : 0;
  const discBoxTop = discLines.length ? prodStartY - discBoxH - 6 : prodStartY - 4;

  // Ingredients adaptive fit
  const allergenReserve = opts.allergenStatement ? (isLarge ? 26 : 20) : 4;
  const availH = Math.max(30, discBoxTop - allergenReserve - y);
  const fullIng = `INGREDIENTS: ${opts.ingredientStatement || 'Add ingredients to generate list.'}`;
  let ingFont = isLarge ? 9.2 : 7.4;
  let ingLH = isLarge ? 11.8 : 9.2;
  let ingChars = isLarge ? 50 : 37;
  let ingLines = wrapText(fullIng, ingChars);
  if (ingLines.length * ingLH > availH) {
    ingFont = isLarge ? 8.0 : 6.6;
    ingLH = isLarge ? 10.2 : 8.1;
    ingChars = isLarge ? 58 : 43;
    ingLines = wrapText(fullIng, ingChars);
  }
  const maxLines = Math.max(2, Math.floor(availH / ingLH));
  if (ingLines.length > maxLines) {
    ingLines = ingLines.slice(0, maxLines);
    ingLines[ingLines.length - 1] = ingLines[ingLines.length - 1].replace(/[,;:\s]+$/, '') + '…';
  }
  for (const il of ingLines) {
    parts.push(`<text x="${rightX}" y="${y}" font-family="${font}" font-size="${ingFont}" fill="#1F1B16">${escXml(il)}</text>`);
    y += ingLH;
  }

  if (opts.allergenStatement) {
    y += 3;
    const alLines = wrapText(opts.allergenStatement, isLarge ? 46 : 34).slice(0, 2);
    for (const al of alLines) {
      parts.push(`<text x="${rightX}" y="${y}" font-family="${font}" font-size="${isLarge ? 9.5 : 7.8}" font-weight="900" fill="#000000">${escXml(al)}</text>`);
      y += isLarge ? 11.5 : 9.5;
    }
  }

  if (discLines.length) {
    parts.push(`<rect x="${rightX}" y="${discBoxTop}" width="${rightW}" height="${discBoxH}" rx="2" fill="#F8F5F0" stroke="#D4CBC0" stroke-width="0.8"/>`);
    discLines.forEach((dl, idx) => {
      parts.push(`<text x="${rightCenter}" y="${discBoxTop + 9 + idx * discLineH}" font-family="${font}" font-size="${discFont}" font-weight="700" fill="#1F1B16" text-anchor="middle">${escXml(dl)}</text>`);
    });
  }

  prodLines.forEach((pl, idx) => {
    parts.push(`<text x="${rightX}" y="${prodStartY + idx * (isLarge ? 10 : 8.5)}" font-family="${font}" font-size="${isLarge ? 8.2 : 6.8}" fill="#3D362F">${escXml(pl)}</text>`);
  });
  parts.push(`<text x="${width - 14}" y="${netWtY}" font-family="${font}" font-size="${isLarge ? 10.5 : 8.8}" font-weight="900" fill="#000000" text-anchor="end">${escXml(opts.netWeightDisplay)}</text>`);

  if (opts.watermarked) {
    parts.push(`<text x="${width / 2}" y="${height / 2}" font-family="${font}" font-size="24" font-weight="900" fill="#B84323" opacity="0.18" text-anchor="middle" transform="rotate(-16 ${width / 2} ${height / 2})">PANTRYLABEL DRAFT</text>`);
    parts.push(`<text x="${width / 2}" y="${height - 3}" font-family="${font}" font-size="6" fill="#7A6F64" opacity="0.85" text-anchor="middle">Draft via pantrylabel.com</text>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="max-width:100%;height:auto;display:block">\n  ${parts.join('\n  ')}\n</svg>`;
  return { svg, width, height, widthIn: wIn, heightIn: hIn };
}

/**
 * Pure-JS Batch Recipe Text Parser
 * Example input: "240g bread flour\n150g unsalted butter\n2 eggs\n1 tsp sea salt"
 */
export function parseRecipeText(
  rawText: string,
  catalog: UsdaIngredient[]
): { matched: RecipeItem[]; unmatched: string[] } {
  const lines = rawText
    .split(/[\n;]+/)
    .map((l) => l.replace(/^(?:[-*•]+|\d+[.)])\s+/, '').trim())
    .filter(Boolean);

  const unitMap: Record<string, WeightUnit> = {
    g: 'g', gram: 'g', grams: 'g',
    oz: 'oz', ounce: 'oz', ounces: 'oz',
    lb: 'lb', lbs: 'lb', pound: 'lb', pounds: 'lb',
    cup: 'cup', cups: 'cup', c: 'cup',
    tbsp: 'tbsp', tablespoon: 'tbsp', tablespoons: 'tbsp', tbs: 'tbsp',
    tsp: 'tsp', teaspoon: 'tsp', teaspoons: 'tsp',
    unit: 'unit', units: 'unit', large: 'unit', medium: 'unit', whole: 'unit',
  };

  const matched: RecipeItem[] = [];
  const unmatched: string[] = [];

  for (const rawLine of lines) {
    // Support fractions like "1/2 cup", "1 1/2 tsp", "240g bread flour", or "2 eggs"
    const m = rawLine.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s*(?:([a-zA-Z]+)\s+(?:of\s+)?)?(.+)$/i);
    if (!m) {
      unmatched.push(rawLine);
      continue;
    }
    const qtyStr = m[1].trim();
    let qty = 0;
    if (qtyStr.includes(' ')) {
      const [whole, frac] = qtyStr.split(/\s+/);
      const [n, d] = frac.split('/').map(Number);
      qty = Number(whole) + (d ? n / d : 0);
    } else if (qtyStr.includes('/')) {
      const [n, d] = qtyStr.split('/').map(Number);
      qty = d ? n / d : 0;
    } else {
      qty = Number(qtyStr);
    }
    if (!Number.isFinite(qty) || qty <= 0) {
      unmatched.push(rawLine);
      continue;
    }

    const rawUnit = (m[2] || '').toLowerCase();
    let unit: WeightUnit = unitMap[rawUnit] || 'g';
    let query = (unitMap[rawUnit] ? m[3] : `${m[2] || ''} ${m[3]}`).trim().toLowerCase();
    query = query.replace(/\(.*?\)/g, '').replace(/,.*$/, '').trim();
    if (!unitMap[rawUnit] && /\b(eggs?|egg yolks?|egg whites?|lemons?|limes?|jalape)/i.test(query)) {
      unit = 'unit';
    }

    const exactAliases: Record<string, string> = {
      egg: 'egg-whole',
      eggs: 'egg-whole',
      'large egg': 'egg-whole',
      'large eggs': 'egg-whole',
      flour: 'ap-flour',
      butter: 'butter-unsalted',
      sugar: 'white-sugar',
      salt: 'sea-salt',
      'chocolate chips': 'choc-chips-semi',
      'dark chocolate chips': 'dark-choc-70',
      'dark chocolate': 'dark-choc-70',
    };
    if (exactAliases[query]) {
      const aliased = catalog.find((c) => c.id === exactAliases[query]);
      if (aliased) {
        matched.push({
          uid: 'p' + Date.now() + Math.random().toString(36).slice(2, 6),
          ingredientId: aliased.id,
          qty: +qty.toFixed(2),
          unit,
        });
        continue;
      }
    }

    // Score catalog items: prioritize exact/substring matches in primary `ing.name` over sub-ingredients in `labelName`
    const qTokens = query.split(/[^a-z0-9]+/).filter((t) => t.length > 1);
    let best: UsdaIngredient | null = null;
    let bestScore = 0;
    for (const ing of catalog) {
      const nameLow = `${ing.name} ${ing.id.replace(/-/g, ' ')}`.toLowerCase();
      const hay = `${nameLow} ${ing.labelName.toLowerCase()}`;
      let score = 0;
      if (ing.name.toLowerCase() === query) {
        score = 160;
      } else if (nameLow.includes(query)) {
        score = 130 - Math.abs(ing.name.length - query.length) * 0.3;
      } else {
        let nameHits = 0;
        let hayHits = 0;
        for (const tok of qTokens) {
          const sing = tok.endsWith('s') ? tok.slice(0, -1) : tok;
          if (nameLow.includes(tok) || nameLow.includes(sing)) nameHits++;
          if (hay.includes(tok) || hay.includes(sing)) hayHits++;
        }
        if (qTokens.length && nameHits > 0) {
          score = (nameHits / qTokens.length) * 95 + nameHits * 6 - Math.abs(ing.name.length - query.length) * 0.15;
        } else if (hay.includes(query)) {
          score = 65 - Math.abs(ing.name.length - query.length) * 0.1;
        } else if (qTokens.length && hayHits > 0) {
          score = (hayHits / qTokens.length) * 45 + hayHits * 3;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = ing;
      }
    }

    if (best && bestScore >= 32) {
      matched.push({
        uid: 'p' + Date.now() + Math.random().toString(36).slice(2, 6),
        ingredientId: best.id,
        qty: +qty.toFixed(2),
        unit,
        customIngredient: best.category === 'Custom' ? best : undefined,
      });
    } else {
      unmatched.push(rawLine);
    }
  }

  return { matched, unmatched };
}
