export interface PillarGuide {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  faqs: { q: string; a: string }[];
}

export const PILLAR_GUIDES: PillarGuide[] = [
  {
    slug: 'fda-nutrition-facts-rounding-rules-2026',
    title: 'FDA Nutrition Facts Rounding Rules (21 CFR 101.9): Complete 2026 Reference Table',
    description: 'Exact federal FDA 2020/2026 rounding increments for Calories, Total Fat, Sodium, Sugars, Cholesterol, and % Daily Value with worked bakery math.',
    category: 'FDA Compliance',
    readTime: '6 min read',
    updatedAt: '2026-12-01',
    intro:
      'Copying raw numbers out of a spreadsheet or fitness tracker onto a food package is one of the fastest ways to fail a grocery buyer or state inspector label review. Under 21 CFR 101.9(c), the U.S. FDA requires specific rounding increments for every single line on the Nutrition Facts panel — and % Daily Values must be computed from the rounded values, not the unrounded raw decimals.',
    table: {
      caption: 'Official FDA 21 CFR 101.9 Rounding Increments & 2020 Daily Reference Values',
      headers: ['Nutrient', 'Under Threshold', 'Mid Range Increment', 'Upper Range Increment', '2020 Daily Value'],
      rows: [
        ['Calories', '< 5 cal → 0', '5–50 cal → nearest 5', '> 50 cal → nearest 10', '2,000 kcal ref'],
        ['Total Fat / Sat Fat', '< 0.5g → 0g', '0.5–5g → nearest 0.5g', '≥ 5g → nearest 1g', '78g / 20g'],
        ['Trans Fat', '< 0.5g → 0g', '0.5–5g → nearest 0.5g', '≥ 5g → nearest 1g', 'No %DV'],
        ['Cholesterol', '< 2mg → 0mg', '2–5mg → "less than 5mg"', '> 5mg → nearest 5mg', '300mg'],
        ['Sodium', '< 5mg → 0mg', '5–140mg → nearest 5mg', '> 140mg → nearest 10mg', '2,300mg'],
        ['Total Carb / Fiber / Sugars', '< 0.5g → 0g', '0.5–1g → "less than 1g"', '≥ 1g → nearest 1g', '275g / 28g / 50g Added'],
        ['Protein', '< 0.5g → 0g', '0.5–1g → "less than 1g"', '≥ 1g → nearest 1g', '50g (optional %DV)'],
      ],
    },
    sections: [
      {
        heading: 'Worked Example: Why Raw Spreadsheet Math Breaks FDA Rules',
        paragraphs: [
          'Suppose a single 52g brown-butter chocolate chip cookie computes to 237.4 calories, 11.62g total fat, 138.2mg sodium, and 17.8g added sugars from USDA FoodData Central per-100g values.',
          'Under 21 CFR 101.9, 237.4 calories is above 50, so it must round to the nearest 10 → 240 Calories. Total fat of 11.62g is above 5g, so it rounds to the nearest 1g → 12g (and %DV is 12 ÷ 78 = 15%). Sodium of 138.2mg falls inside the 5–140mg band, so it rounds to the nearest 5mg → 140mg (6% DV). Added sugars of 17.8g round to 18g (18 ÷ 50 = 36% DV).',
        ],
      },
      {
        heading: 'Do Not Forget Oven Moisture Loss on Baked Goods & Jams',
        paragraphs: [
          'One of the largest accuracy errors in home-baked nutrition panels is dividing batch calories by raw dough weight instead of baked weight. Standard chocolate chip cookies lose 10%–14% of their weight as steam in a 350°F oven; artisan sourdough loses 14%–18%; stove-top fruit jam loses 20%–30% during simmering.',
          'Water has zero calories, so losing 12% water weight does NOT change total calories per cookie — it changes the serving weight in grams (e.g., from 59g raw dough down to 52g baked cookie) and increases the nutrition density per 100g. PantryLabel includes a live Bake Moisture Loss slider so both your package Net Weight and per-serving gram weight stay honest.',
        ],
      },
      {
        heading: 'When to Use Vertical, Tabular, or Linear FDA Formats',
        paragraphs: [
          'FDA allows three primary visual layouts depending on your packaging surface area available for labeling (excluding seams, folds, and caps):',
        ],
        bullets: [
          'Standard Vertical Format: Required when total available labeling surface exceeds 40 square inches (cereal boxes, large cookie bags, 16oz granola pouches).',
          'Tabular (Horizontal) Format: Allowed for packages with 12–40 sq. in. of surface area or where vertical space cannot fit the tall panel (5oz hot sauce woozy bottles, spice jars, protein bars).',
          'Linear (String) Format: Permitted on very small packages under 12 sq. in. of label space (single-serve truffles, 2oz sample jars, mini macarons).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which four micronutrients are mandatory on the 2020/2026 FDA Nutrition Facts label?',
        a: 'Vitamin D (mcg), Calcium (mg), Iron (mg), and Potassium (mg) are the four mandatory micronutrients on the current FDA label. Vitamin A and Vitamin C are now optional unless you make a claim about them.',
      },
      {
        q: 'Can I round 0.4g of trans fat to 0g?',
        a: 'Yes. Under 21 CFR 101.9(c)(2)(ii), if a serving contains less than 0.5 grams of trans fat, the declared value is expressed as 0g.',
      },
    ],
  },
  {
    slug: 'cottage-food-label-requirements-checklist',
    title: 'Cottage Food Label Requirements Checklist: 6 Elements Every Inspector Checks',
    description: 'Step-by-step cottage bakery and jam label compliance checklist covering descending ingredient order, sub-ingredients, dual net weight, allergens, and state disclaimers.',
    category: 'Cottage Food',
    readTime: '5 min read',
    updatedAt: '2026-12-01',
    intro:
      'Whether you sell sourdough loaves at a Saturday farmers market in Texas or small-batch fruit jam out of a registered home kitchen in California, county health inspectors check the exact same six legal elements on every label. Missing just one — most commonly sub-ingredients or metric net weight — can get a booth cited or force an expensive sticker reprint.',
    table: {
      caption: 'The 6 Mandatory Elements on Every U.S. Cottage Food Label',
      headers: ['Element', 'Legal Basis', 'Example Format', 'Most Common Mistake'],
      rows: [
        ['1. Product Identity', '21 CFR 101.3', 'Brown Butter Chocolate Chip Cookies', 'Using only a cute nickname without food name'],
        ['2. Ingredients by Weight', '21 CFR 101.4', 'Flour, Chocolate Chips (Sugar, Cocoa, Soy Lecithin), Butter...', 'Sorting by cups instead of grams; omitting sub-ingredients'],
        ['3. FDA 9 Allergens', 'FALCPA + FASTER Act', 'CONTAINS: Wheat, Milk, Eggs, Soy, Sesame.', 'Forgetting Sesame (2023) or specific Tree Nut species'],
        ['4. Dual Net Weight', 'FPLA 16 CFR 500', 'Net Wt. 8 oz (227g)', 'Printing only ounces without metric grams'],
        ['5. Producer Identity', '21 CFR 101.5 / State', 'Hearth & Crumb, 412 Oak Ln, Austin, TX 78704', 'Using a P.O. Box in states requiring street address'],
        ['6. Home-Kitchen Notice', 'State Cottage Statute', 'Exact verbatim state disclaimer (10–12pt)', 'Paraphrasing wording or missing ALL CAPS'],
      ],
    },
    sections: [
      {
        heading: '1. Sort Ingredients by Weight — Never by Cups or Tablespoons',
        paragraphs: [
          'Under 21 CFR 101.4, ingredients must be listed in descending order of predominance by weight. Volume traps bakers constantly: 1 cup of rolled oats weighs only 90g, while 1 cup of honey weighs 340g. If your granola uses 2 cups of oats (180g) and 1 cup of honey (340g), honey must come BEFORE oats on the label.',
          'Whenever you add a multi-ingredient component — such as salted butter, chocolate chips, baking powder, or vanilla extract — you must list its sub-ingredients in parentheses right after its name: Semi-Sweet Chocolate Chips (Sugar, Unsweetened Chocolate, Cocoa Butter, Soy Lecithin, Vanilla Extract).',
        ],
      },
      {
        heading: '2. Dual-Unit Net Weight (US Customary + Metric)',
        paragraphs: [
          'The Fair Packaging and Labeling Act (FPLA) requires net weight on the lower third of the principal display panel in both US Customary units (ounces or pounds/ounces) AND metric grams or milliliters — for example, Net Wt. 8 oz (227g). Never include the weight of the glass jar, cardboard box, or cello bag.',
        ],
      },
      {
        heading: '3. Exact State Verbatim Disclaimer & Minimum Type Size',
        paragraphs: [
          'Do not paraphrase your state cottage food disclaimer. Texas mandates 12-point ALL CAPS; California requires 12-point bold "Made in a Home Kitchen" plus county and CFO number; Georgia, South Carolina, Virginia, and Washington mandate ALL CAPS. Use PantryLabel’s 50-state selector so the statutory wording is injected verbatim.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I put a P.O. Box instead of my home street address on a cottage food label?',
        a: 'In most states (including Florida, Michigan, and Ohio), a physical street address is required. A few states such as Texas, California, and Minnesota allow substituting a state-issued registration or permit ID number — check your individual state page in our 50-State directory.',
      },
      {
        q: 'Do I have to list ingredients that make up less than 2% of my recipe in exact weight order?',
        a: 'Under 21 CFR 101.4(a)(2), ingredients present at 2% or less by weight may be grouped at the end after the phrase "Contains 2% or less of:" in any order. PantryLabel includes a one-click checkbox to apply this rule automatically.',
      },
    ],
  },
  {
    slug: 'fda-9-major-allergens-sesame-guide',
    title: 'FDA 9 Major Food Allergens Guide (Including Sesame Under the FASTER Act)',
    description: 'How to properly declare Milk, Eggs, Fish, Crustacean Shellfish, specific Tree Nuts, Peanuts, Wheat, Soybeans, and Sesame on packaged food labels.',
    category: 'Allergens & Safety',
    readTime: '5 min read',
    updatedAt: '2026-12-01',
    intro:
      'Undeclared allergens remain the #1 cause of U.S. FDA food recalls. Since January 1, 2023, the federal FASTER Act added Sesame as the 9th major food allergen — catching thousands of artisan bakers, bagel makers, granola kitchens, and hummus producers off guard when using tahini, sesame oil, or everything-bagel seasoning.',
    table: {
      caption: 'FDA 9 Major Allergens & Common Hidden Sources in Small-Batch Kitchens',
      headers: ['Allergen', 'Species Required?', 'Common Hidden Kitchen Sources'],
      rows: [
        ['Milk', 'No', 'Butter, buttermilk, milk chocolate, whey, caramel, ghee'],
        ['Eggs', 'No', 'Egg wash, meringue powder, fresh pasta, mayonnaise'],
        ['Wheat', 'No', 'All-purpose flour, spelt, farro, regular brewed soy sauce'],
        ['Soybeans', 'No', 'Soy lecithin in chocolate chips, tamari, vegetable shortening'],
        ['Tree Nuts', 'Yes (exact species)', 'Almond flour, marzipan, pesto (pine nuts), praline (pecans)'],
        ['Peanuts', 'No', 'Peanut butter, cold-pressed peanut oil, satay sauces'],
        ['Sesame (2023)', 'No', 'Tahini, toasted sesame oil, everything-bagel seasoning, za’atar'],
        ['Fish / Shellfish', 'Yes (exact species)', 'Anchovies in Worcestershire sauce, fish sauce in savory glazes'],
      ],
    },
    sections: [
      {
        heading: 'The 9 Major U.S. Food Allergens (FALCPA + FASTER Act)',
        paragraphs: [
          'Every packaged food sold in the United States must declare these nine allergens in plain English either parenthetically inside the ingredient list or in a dedicated "CONTAINS:" statement immediately adjacent to the ingredient list:',
        ],
        bullets: [
          'Milk (butter, cream, whey, casein, buttermilk, milk chocolate)',
          'Eggs (whole eggs, yolks, whites, meringue powder, mayonnaise)',
          'Fish (must name species — e.g., Anchovies in Worcestershire sauce!)',
          'Crustacean Shellfish (must name species — e.g., Shrimp, Crab, Lobster)',
          'Tree Nuts (must name exact species — e.g., Almonds, Walnuts, Pecans, Cashews, Pistachios, Hazelnuts, Macadamia)',
          'Peanuts (peanuts, peanut butter, cold-pressed peanut oil)',
          'Wheat (all-purpose flour, bread flour, spelt, farro, regular brewed soy sauce)',
          'Soybeans (soy lecithin in chocolate chips, tofu, edamame, tamari, soy sauce)',
          'Sesame (sesame seeds, tahini, toasted sesame oil, halva, za’atar blends)',
        ],
      },
      {
        heading: 'Hidden Allergen Traps in Home Bakeries',
        paragraphs: [
          'Three hidden allergens trip up small makers repeatedly: (1) Soy Lecithin inside commercial chocolate chips — you must declare Soy; (2) Anchovies inside Worcestershire sauce used in savory snack mixes and BBQ rubs — you must declare Fish (Anchovies); and (3) Wheat inside regular brewed soy sauce — switch to gluten-free tamari if targeting wheat-free buyers.',
          'Also note that FDA updated its Tree Nut guidance in early 2025: Coconut is no longer classified as a major tree nut allergen by FDA, though Almonds, Walnuts, Pecans, Cashews, Hazelnuts, Pistachios, and Macadamia Nuts remain strictly regulated and must be named by specific species.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is "May contain traces of nuts" legally required by the FDA?',
        a: 'No. Precautionary advisory statements like "Processed in a facility that also handles peanuts" are voluntary under federal law and can never replace declaring an actual ingredient allergen. However, several states (like Colorado, Illinois, and Arizona) require home-kitchen allergen notices in their state cottage food disclaimers.',
      },
    ],
  },
  {
    slug: 'print-food-labels-avery-vs-thermal-printer',
    title: 'Printing Cottage Food Labels at Home: Avery Sheets vs Thermal Printers (Real Cost Math)',
    description: 'Side-by-side cost-per-label comparison of Avery 5163/5164 inkjet sheets, Munbyn/Rollo 300 DPI direct thermal printers, and OnlineLabels/Sticker Mule custom rolls.',
    category: 'Printing & Packaging',
    readTime: '6 min read',
    updatedAt: '2026-12-01',
    intro:
      'Every cottage food seller hits the same packaging bottleneck around week four: standing over a home inkjet printer watching ink cartridges drain while Avery sheets jam right before a Saturday farmers market. Here is the honest cost-per-label math across all three printing setups so you know exactly when to upgrade.',
    table: {
      caption: 'Real Cost Per 2"×4" Label Across Home & Commercial Printing Methods',
      headers: ['Method', 'Upfront Gear', 'Cost / Label (500 qty)', 'Water / Oil Resistant?', 'Best Stage'],
      rows: [
        ['Avery 5163 + Home Inkjet', '$0 (existing printer)', '$0.14–$0.22 (incl. ink)', 'Only with weatherproof sheets', '0–150 packages/mo'],
        ['OnlineLabels Blank Weatherproof', '$0 (laser/inkjet)', '$0.07–$0.12', 'Yes (Matte/Gloss Poly)', '100–500 packages/mo'],
        ['Munbyn / Rollo Thermal (2×4" or 3×4")', '$90–$180 one-time', '$0.02–$0.04 (zero ink!)', 'Yes (BPA-free synthetic rolls)', '150–2,000 packages/mo'],
        ['Sticker Mule / Custom Roll Print', '$0', '$0.24–$0.48 (full color)', 'Yes (commercial laminated)', 'Retail / Wholesale launch'],
      ],
    },
    sections: [
      {
        heading: 'Why Most Cottage Bakers Switch to a Thermal Printer by Month 3',
        paragraphs: [
          'Direct thermal printers like Munbyn, Rollo, and Polono require zero ink or toner cartridges. A roll of 500 blank 2"×4" or 3"×4" thermal stickers costs roughly $12–$18 — dropping your per-package label cost from $0.18 down to $0.03 while printing 60 labels in under 20 seconds.',
          'The trade-off is monochrome black print on white, kraft, or pastel pre-tinted rolls. That makes thermal printers unbeatable for back-of-bag ingredient stickers, cottage food disclaimers, and black-and-white FDA Nutrition Facts panels — while you keep a small colorful logo sticker on the front of the pouch.',
        ],
      },
      {
        heading: 'Avoiding Alignment Drift on Avery 5163, 5164 & 22822 Sheets',
        paragraphs: [
          'When printing PantryLabel’s multi-up Avery PDF sheets on a home inkjet or laser printer, always select "Actual Size" or "Scale: 100%" in your print dialog — never "Fit to Page" or "Shrink to Printable Area," which shrinks the grid by 3%–5% and pushes bottom-row labels off the die-cut edge.',
          'Always test-print one page on plain copy paper first, hold it behind a blank Avery sheet against a sunny window, and verify alignment before feeding expensive weatherproof label stock.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which label size fits both a full ingredient list and a long state disclaimer?',
        a: 'A 2"×4" label (Avery 5163, 10-up per sheet) is the workhorse size for cookies, bread loaves, and spice jars. For long disclaimers (Colorado, Illinois, South Dakota) or recipes with 12+ ingredients, use 3⅓"×4" (Avery 5164, 6-up) or a 3"×4" thermal roll.',
      },
    ],
  },
  {
    slug: 'how-to-price-cottage-bakery-wholesale-vs-farmers-market',
    title: 'How to Price Cottage Bakery & Small-Batch Food for Farmers Markets vs 50% Wholesale',
    description: 'Real COGS, packaging, kitchen labor, and margin math so you stop underpricing handmade food and stay profitable when local cafes ask for wholesale.',
    category: 'Pricing & Margins',
    readTime: '6 min read',
    updatedAt: '2026-12-01',
    intro:
      'Most cottage food makers price their first cookie box or jam jar by looking at what the grocery store charges and adding two dollars. That works right up until a local coffee shop asks to buy 40 bags a week at 50% wholesale — and you realize you would lose $1.10 on every single bag sold.',
    table: {
      caption: 'Worked Margin Example: 4 Bags of 6 Brown-Butter Cookies (24 Cookies / Batch)',
      headers: ['Cost Component', 'Per Batch (4 Bags)', 'Per 6-Pack Bag', 'Share of COGS'],
      rows: [
        ['Direct Ingredients (USDA priced)', '$7.20', '$1.80', '26%'],
        ['Cello Bag + Twine + Cardstock', '$1.80', '$0.45', '7%'],
        ['2×4" Thermal Compliance Label', '$0.56', '$0.14', '2%'],
        ['Kitchen Labor (45 min @ $24/hr)', '$18.00', '$4.50', '65%'],
        ['Total Fully-Loaded COGS', '$27.56', '$6.89', '100%'],
        ['Suggested Retail ($14.00) / 50% Wholesale ($7.00)', '$56.00 / $28.00', '51% Retail / 2% W/S', 'Target Retail ≥ $15–$16 for wholesale'],
      ],
    },
    sections: [
      {
        heading: 'The True 4-Part COGS Formula (Do Not Skip Kitchen Labor)',
        paragraphs: [
          'Your real Cost of Goods Sold (COGS) per package has four components: (1) Direct Ingredients (butter, flour, chocolate, pectin — priced at actual landed cost including shipping/tax), (2) Primary Packaging (glass jar, stand-up pouch, bakery box, twine), (3) Compliance & Front Labels ($0.03 thermal to $0.35 custom color), and (4) Kitchen Labor (your actual batch time in minutes × a realistic $22–$28/hr wage so you can eventually hire help).',
          'For example, a batch of 24 brown-butter cookies packed into four 6-cookie bags might total $7.20 in ingredients, $2.36 in bags + labels, and $18.00 in labor (45 minutes @ $24/hr) = $27.56 batch COGS, or $6.89 per 6-pack bag. If you only count ingredients ($1.80/bag), $8 retail looks profitable — until you realize you are working for $3/hour.',
        ],
      },
      {
        heading: 'The 2× Wholesale / 3.5× Retail Pricing Rule of Thumb',
        paragraphs: [
          'Specialty grocers and cafes typically expect 40%–50% off your suggested retail price (MSRP). To survive wholesale without burning out, aim for Wholesale Price ≥ 2.0× COGS (a 50% gross wholesale margin) and Farmers Market / DTC Retail Price ≥ 3.5× to 4.0× COGS (70%–75% gross retail margin, which absorbs farmers market booth fees, Square card processing, and unsold shrinkage).',
          'Inside PantryLabel Studio’s Cost & Margin mode, you can enter per-kilogram ingredient costs, packaging, label cost, and labor minutes to watch your exact farmers market profit and 50% wholesale margin update live as you scale batches 2× or 4×.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a healthy wholesale margin for small-batch packaged food?',
        a: 'Target at least 35%–50% gross margin on wholesale orders after including ingredients, jar/pouch, labels, and direct kitchen labor. Below 30%, delivery fuel, damaged jars, and payment terms will quickly erase your profit.',
      },
    ],
  },
];

export const GUIDE_BY_SLUG: Record<string, PillarGuide> = Object.fromEntries(
  PILLAR_GUIDES.map((g) => [g.slug, g])
);
