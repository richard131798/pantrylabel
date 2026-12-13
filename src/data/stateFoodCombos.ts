import { STATE_BY_SLUG, type CottageFoodState } from './cottage-food-states';

export type FoodCategorySlug =
  | 'sourdough-bread'
  | 'homemade-jam'
  | 'baked-cookies-brownies';

export type TopStateSlug =
  | 'texas'
  | 'california'
  | 'florida'
  | 'new-york'
  | 'ohio'
  | 'pennsylvania'
  | 'georgia'
  | 'north-carolina'
  | 'michigan'
  | 'illinois';

export const TOP_10_STATE_SLUGS: TopStateSlug[] = [
  'texas',
  'california',
  'florida',
  'new-york',
  'ohio',
  'pennsylvania',
  'georgia',
  'north-carolina',
  'michigan',
  'illinois',
];

export interface FoodCategorySpec {
  slug: FoodCategorySlug;
  name: string;
  shortName: string;
  presetId: string;
  templateHref: string;
  badge: string;
  fdaCitation: string;
  raccServing: string;
  moistureOrPhSpec: string;
  primaryAllergens: string;
  stockRecommendation: string;
  thermalRecommendation: string;
  sampleProductName: string;
  sampleIngredients: string;
  sampleAllergens: string;
  sampleNetWeight: string;
  packagingChallenge: string;
  ingredientDeepDive: string;
  packagingDeepDive: string;
  allergenDeepDive: string;
  baseChecklist: string[];
}

export const FOOD_CATEGORIES: FoodCategorySpec[] = [
  {
    slug: 'sourdough-bread',
    name: 'Sourdough Bread',
    shortName: 'Sourdough Bread',
    presetId: 'country-sourdough',
    templateHref: '/templates/sourdough-bread-label/',
    badge: 'Artisan Loaf · 21 CFR 136.110',
    fdaCitation: '21 CFR 101.4, 21 CFR 101.7, 21 CFR 136.110 & FASTER Act',
    raccServing: '50g (1 slice, about 1.8 oz) per 21 CFR 101.12',
    moistureOrPhSpec: '14% to 16% oven-spring moisture loss (950g raw dough bakes to ~805g / 28.4 oz)',
    primaryAllergens: 'Wheat (mandatory); Sesame if crust-rolled; Milk/Tree Nuts for inclusions',
    stockRecommendation: 'Avery 5163 (2" × 4", 10-up) kraft or matte high-tack permanent adhesive',
    thermalRecommendation: '2" × 4" or 3" × 2" direct thermal matte stock (300 DPI Munbyn/Rollo)',
    sampleProductName: 'Country Levain Sourdough Boule',
    sampleIngredients:
      'Enriched Unbleached Wheat Flour (Wheat Flour, Malted Barley Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Water, Whole Wheat Flour, Sourdough Starter (Wheat Flour, Water), Sea Salt.',
    sampleAllergens: 'CONTAINS: Wheat.',
    sampleNetWeight: 'Net Wt. 28 oz (794g)',
    packagingChallenge:
      'Warm sourdough loaves release steam through paper bread bags and perforated cello bags, causing standard uncoated adhesives to lift within 30 minutes.',
    ingredientDeepDive:
      'Under FDA 21 CFR 101.4, you cannot write only "sourdough starter" or "wild yeast" without declaring its components. Either declare "Sourdough Starter (Wheat Flour, Water)" in parentheses or combine starter flour and water into the main flour and water weights. Enriched commercial bread flour must also list its enrichment sub-ingredients (niacin, reduced iron, thiamine mononitrate, riboflavin, folic acid) in parentheses after Wheat Flour.',
    packagingDeepDive:
      'Cool loaves completely to an internal crumb temperature below 85°F (29°C) before bagging so crust moisture does not condense on the sticker face. Avery 5163 (2" × 4", 10 per US Letter sheet) in matte white or kraft stock with permanent high-tack adhesive grips paper bread bags cleanly, while 2" × 4" direct thermal rolls at 300 DPI eliminate inkjet smearing on humid market mornings. Always weigh 3 cooled baked loaves (not raw dough balls) because a 950g raw boule loses 14% to 16% weight during oven spring and cooling.',
    allergenDeepDive:
      'Every wheat sourdough loaf must display a bold "CONTAINS: Wheat." line under FALCPA. If you roll boules in sesame seeds or everything bagel seasoning, federal FASTER Act rules (effective January 2023) mandate declaring Sesame explicitly. For specialty inclusions such as toasted walnuts, pecans, or cheddar, name the exact tree nut species (e.g., Walnuts) and confirm your state allows baked-in cheese.',
    baseChecklist: [
      'Expand commercial enriched bread flour and sourdough starter into parenthetical sub-ingredients (21 CFR 101.4).',
      'Declare "CONTAINS: Wheat" plus Sesame for seeded crusts and exact tree nut species for walnut or pecan loaves.',
      'Weigh cooled baked loaves after 14% to 16% moisture loss and print dual Net Wt. in oz and grams (21 CFR 101.7).',
      'Apply 2" × 4" high-tack Avery 5163 or 300 DPI thermal stickers only after the loaf cools below 85°F.',
    ],
  },
  {
    slug: 'homemade-jam',
    name: 'Homemade Jam & Jelly',
    shortName: 'Homemade Jam',
    presetId: 'strawberry-balsamic-jam',
    templateHref: '/templates/jam-jar-label-template/',
    badge: 'High-Acid Preserves · pH ≤ 4.6',
    fdaCitation: '21 CFR 101.4, 21 CFR 101.7, 21 CFR 150.160 & pH ≤ 4.6 Acid Rule',
    raccServing: '1 tbsp (20g) per 21 CFR 101.12',
    moistureOrPhSpec: 'Finished equilibrium pH ≤ 4.6 (target 3.0 to 3.8); 20% to 28% kettle simmer reduction',
    primaryAllergens: 'Usually none of Big 9; watch butter (Milk), nut liqueurs (Tree Nuts), or sulfites',
    stockRecommendation: 'Avery 22806 (2" × 2" square) or Avery 22807 (2" round lid) + 2" × 3" waterproof BOPP wrap',
    thermalRecommendation: '2" × 3" waterproof direct thermal BOPP roll for 4 oz & 8 oz mason jars (300 DPI)',
    sampleProductName: 'Small-Batch Strawberry Lemon Jam',
    sampleIngredients:
      'Strawberries, Cane Sugar, Lemon Juice, Fruit Pectin (Dextrose, Fruit Pectin, Citric Acid).',
    sampleAllergens: 'Contains no Big 9 major food allergens (verify if adding butter or tree nuts).',
    sampleNetWeight: 'Net Wt. 8.5 oz (241g)',
    packagingChallenge:
      'Curved 4 oz and 8 oz glass mason jars experience refrigerator condensation after opening and hot-fill shrinkage during water-bath canning, which wrinkles uncoated paper stock.',
    ingredientDeepDive:
      'Under FDA 21 CFR 150.160 (fruit preserves and jams), traditional high-sugar fruit jams must use naturally high-acid fruit and reach a safe equilibrium pH of 4.6 or below (most berry and stone-fruit jams test between pH 3.0 and 3.8). Commercial boxed pectin is a compound ingredient: inspect the manufacturer box and declare sub-ingredients such as "Fruit Pectin (Dextrose, Fruit Pectin, Citric Acid)". Weigh raw fruit against granulated sugar accurately because sugar frequently ranks #1 or #2 by weight.',
    packagingDeepDive:
      'Never label jam in fluid ounces (fl oz): FDA 21 CFR 101.7 classifies jam, jelly, and fruit butter as semi-solid foods that must show dual Net Weight in ounces and grams (for example, Net Wt. 8.5 oz (241g) in an 8 oz mason jar, or Net Wt. 4.25 oz (120g) in a 4 oz quilted jar). Pair an Avery 22807 (2" round, 12-up) or Avery 22806 (2" × 2" square, 12-up) lid seal with a 2" × 3" waterproof matte vinyl or BOPP jar body wrap so chilled condensation never smudges your mandatory state disclaimer.',
    allergenDeepDive:
      'Standard fruit-sugar-pectin-acid jams contain none of the Big 9 allergens, which makes them popular at farmers markets. However, adding a pat of butter to reduce kettle foaming introduces Milk, and adding toasted pecans, amaretto, or sesame chili oil triggers Tree Nuts or Sesame under FALCPA and the FASTER Act. If your recipe uses low-sugar pectin, hot peppers, or vegetables (such as onion jam or pepper jelly), verify state acid-food rules because many states ban low-sugar or vegetable jams under cottage food laws.',
    baseChecklist: [
      'Verify equilibrium pH ≤ 4.6 and confirm your fruit recipe meets traditional jam/jelly standards (21 CFR 150.160).',
      'Declare boxed pectin sub-ingredients (e.g., Dextrose, Fruit Pectin, Citric Acid) in descending weight order.',
      'Print dual Net Weight in oz and grams (never fl oz alone) after weighing filled cooled jars minus tare weight.',
      'Use Avery 22807 (2" round) or Avery 22806 (2" × 2") lid seals with 2" × 3" waterproof BOPP jar wraps.',
    ],
  },
  {
    slug: 'baked-cookies-brownies',
    name: 'Baked Cookies & Brownies',
    shortName: 'Cookies & Brownies',
    presetId: 'brown-butter-cookies',
    templateHref: '/templates/cookie-label-template/',
    badge: 'Big 9 Allergens · 21 CFR 101.4',
    fdaCitation: '21 CFR 101.4, 21 CFR 101.7, FALCPA & FASTER Act (Big 9)',
    raccServing: '30g cookies / 40g brownies per 21 CFR 101.12',
    moistureOrPhSpec: '10% to 14% oven bake loss (59g raw scoop yields ~52g baked cookie)',
    primaryAllergens: 'Wheat, Eggs, Milk, Soy (chocolate chips/oil), Tree Nuts (exact species), Peanuts, Sesame',
    stockRecommendation: 'Avery 5163 (2" × 4", 10-up) grease-resistant matte or Avery 5164 (3⅓" × 4", 6-up) combo',
    thermalRecommendation: '2" × 4" or 3" × 2" direct thermal labels for cello bags & bakery boxes (300 DPI)',
    sampleProductName: 'Brown Butter Chocolate Chip Cookies',
    sampleIngredients:
      'Unbleached Enriched Wheat Flour (Wheat Flour, Malted Barley Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Semi-Sweet Chocolate Chips (Sugar, Unsweetened Chocolate, Cocoa Butter, Dextrose, Soy Lecithin), Unsalted Butter (Pasteurized Cream, Natural Flavorings), Brown Sugar (Sugar, Molasses), Cane Sugar, Whole Eggs, Vanilla Extract, Baking Soda, Sea Salt.',
    sampleAllergens: 'CONTAINS: Wheat, Soy, Milk, Eggs.',
    sampleNetWeight: 'Net Wt. 10.5 oz (298g)',
    packagingChallenge:
      'Butter-rich cookies and fudgy brownies transfer grease onto paper bags and boxes, while multi-ingredient inclusions (chocolate chips, sprinkles, crushed cookies) create long ingredient decks.',
    ingredientDeepDive:
      'Cookies and brownies generate more health-inspector citations than any other cottage baked good because of unexpanded compound ingredients. Under 21 CFR 101.4, you cannot write "chocolate chips", "butter", "baking powder", or "sprinkles" by themselves. Copy the supplier sub-ingredients in parentheses immediately after each compound item, sorted by total batch weight. Ingredients below 2% by weight (such as vanilla extract, baking soda, and sea salt) may be grouped after a "Contains 2% or less of:" statement.',
    packagingDeepDive:
      'For heat-sealed cellophane bags, gusseted kraft bags, and 6-count bakery boxes, Avery 5163 (2" × 4", 10-up) or 3" × 2" direct thermal stickers provide clean readability for 8 to 14 ingredients plus a bold disclaimer at 10pt to 12pt. If your chocolate-chunk or stuffed-brownie recipe exceeds 15 ingredients or includes an FDA Nutrition Facts panel, step up to Avery 5164 (3⅓" × 4", 6-up) or a 4" × 6" thermal combo sticker with grease-resistant matte coating.',
    allergenDeepDive:
      'A classic chocolate chip cookie or walnut brownie triggers up to five of the Big 9 federal allergens simultaneously: Wheat (flour), Milk (butter and milk chocolate), Eggs, Soy (soy lecithin hidden in nearly all commercial chocolate chips and non-stick pan sprays), and Tree Nuts (must name exact species like Walnuts, Pecans, or Almonds). Check tahini, halva, or specialty sprinkles for Sesame under the FASTER Act. Avoid cream cheese, mascarpone, or pastry-cream fillings that make baked goods Time/Temperature Controlled for Safety (TCS).',
    baseChecklist: [
      'Expand every compound inclusion (chocolate chips, butter, baking powder, sprinkles) with parenthetical sub-ingredients.',
      'Audit Soy Lecithin in chocolate chips and pan spray, and list exact Tree Nut species in the CONTAINS: line.',
      'Calculate Net Wt. for the entire sealed bag or box (oz and g) after 10% to 14% oven bake loss.',
      'Print on 2" × 4" (Avery 5163) or 3" × 2" grease-resistant thermal stock with zero TCS cream-cheese fillings.',
    ],
  },
];

export const FOOD_BY_SLUG: Record<FoodCategorySlug, FoodCategorySpec> = Object.fromEntries(
  FOOD_CATEGORIES.map((f) => [f.slug, f])
) as Record<FoodCategorySlug, FoodCategorySpec>;

export interface StateMetaExtra {
  sampleAddress: string;
  extraLabelLine: string;
  disclaimerFormatRule: string;
  foodSpecificNotes: Record<
    FoodCategorySlug,
    {
      eligibilitySummary: string;
      localRuleHighlight: string;
      commonRejectionTrap: string;
      channelNote: string;
    }
  >;
}

const STATE_EXTRA: Record<TopStateSlug, StateMetaExtra> = {
  texas: {
    sampleAddress: 'Hearth & Crumb Kitchen · 412 Oak Hollow Ln, Austin, TX 78704 (or DSHS ID #TX-0000)',
    extraLabelLine: 'Optional privacy option: Texas allows a DSHS-assigned unique ID number instead of your home street address.',
    disclaimerFormatRule: 'ALL CAPS, minimum 12-point font (Texas SB 572 / SB 541)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Permitted non-TCS baked good under Texas SB 572 & 2025 SB 541 ($150,000 annual gross sales cap).',
        localRuleHighlight:
          'Plain, whole-wheat, rosemary, and seeded sourdough boules are allowed without a kitchen inspection. If you bake jalapeño cheddar or roasted-garlic loaves, verify the finished bread remains non-TCS at room temperature and never add raw garlic-in-oil toppings.',
        commonRejectionTrap:
          'Printing the Texas private-residence notice in 9pt mixed case on a narrow bread tie tag. Texas DSHS requires 12-point ALL CAPS lettering on every package.',
        channelNote:
          'Texas allows direct farmers market, home pickup, online in-state orders, and expanded indirect vendor sales under SB 541 once you hold an accredited Basic Food Safety handler certificate.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Permitted under Texas cottage food rules for fruit jams, jellies, and acidified plant-based items (pH ≤ 4.6).',
        localRuleHighlight:
          'Texas is more permissive than most states on preserves: fruit jams, jellies, fruit butters, and acidified plant-based canned foods (equilibrium pH ≤ 4.6) qualify when produced using tested recipes or a pH meter log.',
        commonRejectionTrap:
          'Selling 8 oz mason jars labeled "8 fl oz" without a dual weight statement or omitting the 12-point ALL CAPS Texas disclaimer on compact 2" round lid stickers.',
        channelNote:
          'Shippable within Texas for non-TCS jars and eligible for local Texas farmers markets; retain batch pH records if selling pepper jellies or acidified fruit spreads.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Permitted baked goods up to $150,000/yr with an accredited Texas food handler card.',
        localRuleHighlight:
          'Drop cookies, royal-icing sugar cookies, and fudgy brownies are fully eligible. Avoid cream cheese frostings, buttercream made with unpasteurized dairy, or chilled mousse toppings that push cookies into TCS territory.',
        commonRejectionTrap:
          'Forgetting to declare Soy from semi-sweet chocolate chips or printing a tiny 8pt disclaimer on cellophane cookie bags instead of Texas 12-point ALL CAPS.',
        channelNote:
          'Texas bakers can take online orders for Texas shipping or local delivery and use a DSHS unique ID number on cookie bags if you prefer not to publish your home address.',
      },
    },
  },
  california: {
    sampleAddress: 'Orchard Row Bakery · Registered in Sonoma County, CA · CFO Permit #CA-2026-418',
    extraLabelLine: 'California mandatory fields: County of registration + CFO Registration/Permit Number + "Made in a Home Kitchen" in 12pt bold.',
    disclaimerFormatRule: '"Made in a Home Kitchen" in 12-point bold font + County & CFO Permit # (AB 1616)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Approved on the official CDPH Cottage Food list under Class A ($75,000/yr direct) or Class B ($150,000/yr wholesale).',
        localRuleHighlight:
          'Artisan sourdough loaves, focaccia (without fresh wet garlic-oil pools), and bagels are on the CDPH approved foods list. Every California bread bag must show your county of registration, CFO number, and "Made in a Home Kitchen" in 12pt bold.',
        commonRejectionTrap:
          'Leaving off the California County name or CFO Permit Number on farmers market bread bags — county environmental health inspectors check those two fields immediately.',
        channelNote:
          'Class A permits direct sales and in-state California shipping; upgrading to a Class B inspected permit ($150,000 cap) lets you wholesale sourdough loaves to local cafes and markets in your county.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Standardized fruit jams, jellies, and preserves are on the CDPH approved list (Class A $75k / Class B $150k).',
        localRuleHighlight:
          'California strictly limits cottage food preserves to fruit jams, jellies, and preserves complying with federal 21 CFR 150 standards. Pepper jellies, tomato jams, hot sauces, and low-sugar non-standard fruit spreads are excluded from the CDPH CFO list.',
        commonRejectionTrap:
          'Listing a non-CDPH flavor like jalapeño pepper jelly or omitting "Made in a Home Kitchen" in 12pt bold on an Avery 22807 lid label (put the 12pt bold line on the 2" × 3" jar body wrap instead).',
        channelNote:
          'Complete the required CDPH Food Processor Course within 3 months of registration; Class B jam makers can supply county specialty grocers and farm stands.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Approved CDPH cottage foods (without cream, custard, or meat fillings) under Class A ($75k) or Class B ($150k).',
        localRuleHighlight:
          'Chocolate chip cookies, shortbread, biscotti, and brownies are fully covered by AB 1616. Cream cheese frosting, mascarpone fillings, and custard-filled cookies are prohibited even with a Class B permit.',
        commonRejectionTrap:
          'Submitting sample labels to County Environmental Health without sub-ingredients for chocolate chips or missing the 12pt bold font size for "Made in a Home Kitchen".',
        channelNote:
          'California Class B cookie and brownie makers can wholesale to coffee shops and boutiques inside their registered county (and neighboring counties that opt in).',
      },
    },
  },
  florida: {
    sampleAddress: 'Millstone Hearth Kitchen · 704 Pinecrest Ave, Tampa, FL 33606 (Physical Street Address Required)',
    extraLabelLine: 'Florida address rule: Must display your physical street address — P.O. Boxes are not allowed under FS 500.80.',
    disclaimerFormatRule: 'Minimum 10-point type verbatim FDACS statement (FS 500.80 Home Sweet Home Act)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Permitted non-TCS bread up to $250,000 gross annual sales with zero state permit or kitchen inspection.',
        localRuleHighlight:
          'Under Florida FS 500.80, sourdough boules, sandwich loaves, and dry herb breads are permitted up to $250,000/yr. Never include fresh cheese chunks, wet vegetable fillings, or garlic-in-oil mixtures that require refrigeration in Florida heat.',
        commonRejectionTrap:
          'Using a P.O. Box or UPS Store mailbox on your bread sticker. FDACS explicitly requires the physical street address where the cottage food was produced.',
        channelNote:
          'Florida allows direct farmers market sales, online orders, and mail-order shipping anywhere within Florida, but strictly prohibits wholesale to cafes or grocery stores.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Permitted high-acid fruit jams, jellies, and preserves up to $250,000/yr with no FDACS permit.',
        localRuleHighlight:
          'Florida allows traditional high-acid fruit jams, jellies, and fruit preserves. Salsas, BBQ sauces, pepper jellies containing low-acid peppers, and canned vegetables are prohibited under FS 500.80.',
        commonRejectionTrap:
          'Labeling 8 oz mason jars by volume ("8 fl oz") instead of dual Net Weight (oz and g), or condensing the 14-word FDACS disclaimer below 10-point font.',
        channelNote:
          'You may sell jars online and ship by mail to Florida consumers; retail store consignment and out-of-state shipping remain prohibited.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Permitted non-TCS cookies and brownies up to $250,000 gross annual sales with no inspection.',
        localRuleHighlight:
          'Drop cookies, decorated sugar cookies (royal icing), and brownies qualify cleanly. Florida specifically flags tres leches, cheesecake brownies, and cream cheese frosting as prohibited TCS desserts.',
        commonRejectionTrap:
          'Omitting Soy Lecithin from chocolate chips or selling wholesale cookie packs to a local Florida coffee shop (FS 500.80 is direct-to-consumer only).',
        channelNote:
          'High $250,000 cap plus legal in-state mail shipping makes Florida one of the strongest direct-to-consumer cookie-box markets in the U.S.',
      },
    },
  },
  'new-york': {
    sampleAddress: 'Hudson Valley Bakehouse · 118 Maple Ave, Beacon, NY 12508 · NYSDAM Home Processor',
    extraLabelLine: 'New York registration: Free NYSDAM Home Processor registration (1 NYCRR 276.4); private well water test required if not on municipal water.',
    disclaimerFormatRule: 'Full FDA 21 CFR 101 format + NYSDAM Home Processor registration (wholesale-ready)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Permitted with free NYSDAM Home Processor registration — NO annual sales cap and wholesale allowed.',
        localRuleHighlight:
          'NYSDAM explicitly allows standard yeast and sourdough breads, rolls, and dry-herb loaves, but strictly PROHIBITS breads containing cheese, vegetables, or focaccia with fresh tomatoes/garlic under 1 NYCRR 276.4.',
        commonRejectionTrap:
          'Baking jalapeño cheddar or roasted-vegetable sourdough in New York. Stick to flour, water, salt, starter, seeds, and dried spices to stay inside NYSDAM Home Processor eligibility.',
        channelNote:
          'New York allows uncapped sales, online shipping within New York State, and wholesale to NY grocery stores, farm stands, and cafes once your NYSDAM registration is approved.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Traditional fruit jams, jellies, and marmalades permitted with free NYSDAM registration (uncapped + wholesale).',
        localRuleHighlight:
          'NYSDAM restricts Home Processor preserves to traditional high-sugar fruit jams, jellies, and marmalades. Pepper jellies, vegetable jams, fruit butters, and reduced-sugar/no-sugar pectin spreads are excluded.',
        commonRejectionTrap:
          'Adding apple butter, pumpkin butter, or jalapeño jelly to a NY Home Processor line without moving to a licensed 20-C commercial kitchen.',
        channelNote:
          'Because NY allows wholesale to retail stores, format every 2" × 3" jar wrap with full FDA descending ingredients, dual net weight (oz & g), and street address.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped cookies and brownies eligible for NY retail wholesale after free NYSDAM Home Processor registration.',
        localRuleHighlight:
          'Cookies, brownies, and double-crust fruit bars qualify. NYSDAM bans chocolate-dipped fruit, cream cheese icing, pumpkin/custard fillings, and fudge made with fresh cream that requires cold storage.',
        commonRejectionTrap:
          'Shipping wholesale cookie boxes across state lines into New Jersey or Connecticut — NYSDAM Home Processor wholesale and shipping apply inside New York State only.',
        channelNote:
          'Print 2" × 4" Avery 5163 or 3⅓" × 4" combo stickers (with FDA Nutrition Facts if requested by NY specialty grocers) using PantryLabel Studio.',
      },
    },
  },
  ohio: {
    sampleAddress: 'Golden Oat Kitchen · 219 Elm Street, Columbus, OH 43215',
    extraLabelLine: 'Ohio formatting rule: "This Product is Home Produced." must appear in at least 10-point bold font (ORC 3715.025).',
    disclaimerFormatRule: '"This Product is Home Produced." in 10-point bold font (ODA / ORC 3715.025)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Uncapped cottage food in Ohio with zero state license, zero inspection, and full in-state wholesale allowed.',
        localRuleHighlight:
          'Ohio ORC 3715.025 lets cottage bakers sell non-TCS sourdough loaves at farmers markets, online within Ohio, and wholesale to Ohio coffee shops and grocery stores with no annual sales cap.',
        commonRejectionTrap:
          'Printing "This Product is Home Produced." in light 8pt italic font instead of 10-point bold, or omitting dual-unit net weight (oz and g) on wholesale loaves.',
        channelNote:
          'Ohio is one of the strongest states for micro-bakeries scaling into retail accounts; keep loaves strictly non-TCS (no fresh cream cheese swirls).',
      },
      'homemade-jam': {
        eligibilitySummary: 'Permitted uncapped for traditional fruit jams, jellies, and fruit butters (no ODA permit required).',
        localRuleHighlight:
          'Ohio explicitly allows fruit jams, jellies, and fruit butters under ORC 3715.025, while excluding salsas, pickles, hot sauces, and low-acid canned vegetables (those require a Home Bakery or Cannery license).',
        commonRejectionTrap:
          'Omitting the 10-point bold "This Product is Home Produced." statement on compact 2" round lid seals — place it clearly on the 2" × 3" jar body label.',
        channelNote:
          'Wholesale to Ohio farm markets, wineries, and specialty grocers is legal directly under Ohio Cottage Food rules with full FDA-style labeling.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped non-TCS cookies and brownies with no license required and wholesale permitted across Ohio.',
        localRuleHighlight:
          'Cookies, brownies, and bars without refrigerated fillings qualify under ORC 3715.025. Pumpkin pie bars, cheesecake brownies, and cream-filled pastries require an inspected Ohio Home Bakery license.',
        commonRejectionTrap:
          'Missing Soy Lecithin sub-ingredients in chocolate chips or failing to list exact Tree Nut species when wholesaling cookie packs to Ohio cafes.',
        channelNote:
          'If an Ohio grocery buyer asks for a Nutrition Facts box on your brownie packaging, switch PantryLabel Studio to Combo Sticker mode on Avery 5164 (3⅓" × 4").',
      },
    },
  },
  pennsylvania: {
    sampleAddress: 'Keystone Hearth Bakery · 304 Walnut St, Lancaster, PA 17603 · PDA Reg #PA-LFE-000',
    extraLabelLine: 'Pennsylvania requirement: PDA Limited Food Establishment registration ($35/yr) + mandatory home kitchen inspection (zero pets in home kitchen).',
    disclaimerFormatRule: 'Full FDA 21 CFR 101 labeling + PDA Limited Food Establishment registration',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Uncapped production, online shipping, and wholesale allowed after PDA Limited Food Establishment registration ($35/yr).',
        localRuleHighlight:
          'Pennsylvania inspects your home kitchen under the PDA Limited Food Establishment program ($35/yr, private water testing if on a well, and strict no-pets separation from the food prep area).',
        commonRejectionTrap:
          'Skipping PDA label review before printing 500 bread bags or omitting enriched wheat flour sub-ingredients required by full FDA 21 CFR 101 standards.',
        channelNote:
          'Once registered with PDA, PA sourdough bakers have no annual sales cap and can wholesale to local PA grocers, cafes, and regional markets.',
      },
      'homemade-jam': {
        eligibilitySummary: 'High-acid fruit jams and jellies permitted uncapped under PDA Limited Food Establishment ($35/yr + inspection).',
        localRuleHighlight:
          'Standard fruit jams and jellies qualify cleanly; acidified spreads or low-sugar specialty jams require a scheduled process from a recognized food process authority before PDA approval.',
        commonRejectionTrap:
          'Submitting a jam label to PDA measured in fluid ounces ("8 fl oz") instead of dual Net Weight (oz and g), or omitting boxed pectin sub-ingredients.',
        channelNote:
          'Inspected PDA status lets jam kitchens sell wholesale to PA farm stands, gift shops, and online buyers without hitting a revenue ceiling.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped non-TCS cookies and brownies with retail wholesale allowed via PDA Limited Food Establishment.',
        localRuleHighlight:
          'Non-TCS baked cookies, brownies, and bars are core PDA Limited Food Establishment items. Refrigerated cream cheese frostings, mousse toppings, and custard fillings are disqualified.',
        commonRejectionTrap:
          'Operating with indoor pets in the kitchen area or printing retail wholesale cookie boxes without complete Big 9 allergen declarations (Wheat, Milk, Eggs, Soy, Tree Nuts, Sesame).',
        channelNote:
          'Use 2" × 4" Avery 5163 stickers for market bags or 3⅓" × 4" Avery 5164 combo labels when PA specialty retailers request Nutrition Facts.',
      },
    },
  },
  georgia: {
    sampleAddress: 'Peachtree Crumb Bakery · 519 Magnolia Dr, Savannah, GA 31401 · GDA License #GA-CF-000',
    extraLabelLine: 'Georgia requirement: GDA Cottage Food License ($100/yr) + home kitchen inspection + ANSI food handler certificate.',
    disclaimerFormatRule: 'ALL CAPS in at least 10-point font (GDA Rule 40-7-19)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Uncapped direct-to-consumer sales with a GDA Cottage Food License ($100/yr + inspection + ANSI cert).',
        localRuleHighlight:
          'Loaf breads, rolls, and artisan sourdough boules are approved under GDA Rule 40-7-19. Every bread sticker must display the verbatim Georgia GDA statement in ALL CAPS at 10-point font or larger.',
        commonRejectionTrap:
          'Printing the Georgia disclaimer in Title Case instead of ALL CAPS, or selling unlicensed loaves at a weekend farmers market before your GDA inspector signs off.',
        channelNote:
          'Georgia allows uncapped direct sales and online orders for Georgia residents, but strictly forbids wholesale to coffee shops or retail stores.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Uncapped fruit jams, jellies, and preserves under a GDA Cottage Food License ($100/yr).',
        localRuleHighlight:
          'Georgia approves traditional fruit jams, jellies, and preserves while prohibiting pickles, salsas, hot sauces, and canned tomato products under GDA Rule 40-7-19.',
        commonRejectionTrap:
          'Squeezing the 14-word ALL CAPS Georgia disclaimer onto a tiny 2" round lid below 10-point font — always place the GDA disclosure on the 2" × 3" jar body label.',
        channelNote:
          'Direct sales at Georgia farmers markets, roadside stands, and online orders to Georgia residents are allowed; third-party retail consignment is barred.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped non-TCS cookies and brownies under GDA Rule 40-7-19 ($100/yr license + inspection).',
        localRuleHighlight:
          'Cookies, brownies, cakes, and pastries without cream or custard fillings are approved. Georgia requires your physical home street address, descending ingredients, Big 9 allergens, and ALL CAPS disclaimer.',
        commonRejectionTrap:
          'Leaving out Soy from chocolate chips or assuming a GDA Cottage Food License permits wholesaling brownie boxes to local Atlanta cafes.',
        channelNote:
          'Avery 5163 (2" × 4") gives enough room for Georgia’s 10pt+ ALL CAPS disclaimer plus full chocolate-chip sub-ingredients on cookie bags.',
      },
    },
  },
  'north-carolina': {
    sampleAddress: 'Blue Ridge Hearth · 310 Clover Creek Rd, Asheville, NC 28801 · NCDA&CS Inspected Home Processor',
    extraLabelLine: 'North Carolina requirement: Free NCDA&CS application + mandatory home inspection (homes with indoor pets are ineligible).',
    disclaimerFormatRule: 'Full FDA 21 CFR 101 labeling (inspected NCDA&CS Home Processor — wholesale-ready)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Uncapped sales, online shipping, and NC retail wholesale after free NCDA&CS home kitchen inspection.',
        localRuleHighlight:
          'North Carolina treats approved Home Processors as inspected low-risk facilities (free application, no indoor pets anywhere in the residence, full FDA 21 CFR 101 label compliance).',
        commonRejectionTrap:
          'Applying for NCDA&CS inspection while keeping an indoor dog or cat (NC strictly bars indoor pets in Home Processor residences) or omitting enriched flour sub-ingredients.',
        channelNote:
          'Inspected NC sourdough bakers can supply coffee shops, farm stores, and local grocers across North Carolina with zero annual revenue cap.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Uncapped fruit jams and jellies permitted (including wholesale) after free NCDA&CS Home Processor inspection.',
        localRuleHighlight:
          'High-acid fruit jams and jellies qualify directly after NCDA&CS inspection. Acidified spreads (such as pepper jelly or salsa) require completing Better Process Control School and scheduled process filing.',
        commonRejectionTrap:
          'Labeling jars in fluid ounces instead of dual Net Weight (oz & g) or failing to test private well water for coliform bacteria prior to NCDA&CS inspection.',
        channelNote:
          'Because NC Home Processors can wholesale to grocery stores, use waterproof 2" × 3" BOPP jar labels with full descending ingredients and physical street address.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped non-TCS cookies and brownies eligible for NC wholesale and shipping after NCDA&CS inspection.',
        localRuleHighlight:
          'Cookies, brownies, and dry-frosted bars qualify cleanly. Cream cheese icing, refrigerated cheesecakes, and dairy pastry fillings are excluded from the NC Home Processor program.',
        commonRejectionTrap:
          'Omitting compound sub-ingredients on wholesale bakery boxes — NCDA&CS inspectors review label proofs closely against FDA 21 CFR 101.4.',
        channelNote:
          'Pair a 2" × 4" Avery 5163 sticker for farmers market packs with a 3⅓" × 4" Avery 5164 combo Nutrition + Ingredient sticker for NC specialty grocers.',
      },
    },
  },
  michigan: {
    sampleAddress: 'Great Lakes Crumb · 142 Cedar St, Ann Arbor, MI 48104',
    extraLabelLine: 'Michigan formatting rule: Exact MDARD disclaimer in minimum 11-point font; physical street address required (PA 113).',
    disclaimerFormatRule: 'Minimum 11-point font verbatim MDARD statement (PA 113 of 2010)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Permitted up to $25,000 gross annual sales with zero state permit, license, or home inspection.',
        localRuleHighlight:
          'Artisan sourdough breads, rolls, and dry-herb boules qualify under Michigan PA 113. Every bread label must print the verbatim MDARD uninspected statement in at least 11-point font alongside your physical street address.',
        commonRejectionTrap:
          'Printing the MDARD disclaimer at 9pt or 10pt font (Michigan explicitly mandates 11pt minimum) or mailing sourdough loaves via USPS/UPS (Michigan requires in-person delivery).',
        channelNote:
          'Online pre-orders are allowed for in-person farmers market pickup or hand delivery inside Michigan; mail-order shipping and retail wholesale are prohibited.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Permitted up to $25,000/yr in glass jars with zero state permit or kitchen inspection.',
        localRuleHighlight:
          'Michigan MDARD specifically approves fruit jams, jellies, and fruit preserves packaged in glass jars. Salsas, pickles, hot sauces, and low-acid canned vegetables are strictly prohibited under PA 113.',
        commonRejectionTrap:
          'Trying to fit Michigan’s 18-word 11-point MDARD disclaimer on a tiny 2" round lid — use a 2" × 3" or 2" × 4" waterproof jar body wrap so 11pt type stays legible.',
        channelNote:
          'Sell direct to consumers at Michigan farmers markets, roadside stands, and craft shows; stay within the $25,000 gross annual cap.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Permitted non-TCS cookies and brownies up to $25,000/yr with no permit or inspection.',
        localRuleHighlight:
          'Cookies, brownies, and fruit-filled bars are approved under Michigan PA 113. Cream cheese frosting, pumpkin/custard fillings, and refrigerated cheesecakes are barred.',
        commonRejectionTrap:
          'Accepting online mail-order cookie box shipments or dropping the 11-point MDARD disclaimer below 11pt on compact cellophane cookie bags.',
        channelNote:
          'Use Avery 5163 (2" × 4") or 3" × 2" thermal labels so Michigan’s 11-point notice, descending ingredients, and Big 9 allergens never crowd or clip.',
      },
    },
  },
  illinois: {
    sampleAddress: 'Prairie Grain Bakery · 808 Oak Park Ave, Evanston, IL 60201 · Cook County Reg #IL-CF-000',
    extraLabelLine: 'Illinois mandatory fields: Date product was made + County Health registration number + exact 2-sentence IDPH disclaimer (PA 102-0633).',
    disclaimerFormatRule: 'Exact 2-sentence IDPH statement + Date Made + County Reg # (Home-to-Market Act PA 102-0633)',
    foodSpecificNotes: {
      'sourdough-bread': {
        eligibilitySummary: 'Uncapped sales under Illinois Home-to-Market Act (PA 102-0633) with annual county registration (≤$50) + CFPM cert.',
        localRuleHighlight:
          'Illinois removed its old sales cap and expanded sales channels to include online orders and in-state shipping. Every sourdough bag must show the date baked, your county registration number, and the exact 2-sentence IDPH disclaimer.',
        commonRejectionTrap:
          'Omitting the bake date ("Made: MM/DD/YYYY") or truncating the second sentence of the IDPH disclaimer ("If you have safety concerns, contact your local health department.").',
        channelNote:
          'Direct sales at Illinois farmers markets, home pickup, local delivery, and in-state shipping are permitted; wholesale to retail stores remains prohibited.',
      },
      'homemade-jam': {
        eligibilitySummary: 'Uncapped fruit jams, jellies, and pH-tested acidified foods (pH ≤ 4.6) with county registration + CFPM cert.',
        localRuleHighlight:
          'Illinois PA 102-0633 allows both traditional fruit jams/jellies and acidified/fermented spreads (such as pepper jelly or salsa) when finished equilibrium pH is verified ≤ 4.6 and documented per IDPH rules.',
        commonRejectionTrap:
          'Leaving off the production date or county registration number on 8 oz mason jars, or failing to fit both sentences of the IDPH notice cleanly on a 2" × 3" waterproof wrap.',
        channelNote:
          'Online sales and in-state Illinois shipping are permitted for shelf-stable jars; keep your annual county registration (capped at $50) and CFPM certificate current.',
      },
      'baked-cookies-brownies': {
        eligibilitySummary: 'Uncapped non-TCS cookies and brownies with annual county registration (≤$50) + CFPM certificate.',
        localRuleHighlight:
          'Cookies and brownies without refrigerated dairy fillings qualify with no revenue ceiling. Remember to stamp or print the exact production date on every cookie bag or brownie box.',
        commonRejectionTrap:
          'Using a 2" × 2" square label that cannot fit Illinois’s long 2-sentence disclaimer plus chocolate-chip sub-ingredients — use 2" × 4" Avery 5163 or 3⅓" × 4" Avery 5164.',
        channelNote:
          'Take online pre-orders and ship cookie boxes anywhere within Illinois under PA 102-0633, while keeping sales strictly direct to end consumers.',
      },
    },
  },
};

export interface StateFoodCombo {
  slug: string; // e.g. "texas-sourdough-bread-label"
  stateSlug: TopStateSlug;
  foodSlug: FoodCategorySlug;
  state: CottageFoodState;
  food: FoodCategorySpec;
  extra: StateMetaExtra;
  comboNotes: StateMetaExtra['foodSpecificNotes'][FoodCategorySlug];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  sampleLabelBlock: string;
  studioHref: string;
  checklist: string[];
  faqs: { q: string; a: string }[];
}

function buildSeoTitle(state: CottageFoodState, food: FoodCategorySpec): string {
  // Strictly <= 65 characters even after HTML-escaping '&'
  if (food.slug === 'baked-cookies-brownies') {
    const candidate = `${state.name} Cookie & Brownie Label Rules (2026) | PantryLabel`;
    if (candidate.replace(/&/g, '&amp;').length <= 65) return candidate;
    return `${state.name} Cookie & Brownie Labels (2026) | PantryLabel`;
  }
  const candidate = `${state.name} ${food.shortName} Label Rules (2026) | PantryLabel`;
  if (candidate.replace(/&/g, '&amp;').length <= 65) return candidate;
  return `${state.name} ${food.shortName} Labels (2026) | PantryLabel`;
}

function buildSeoDescription(state: CottageFoodState, food: FoodCategorySpec): string {
  const shortCap = state.salesCap.split('(')[0].trim();
  const foodPlain = food.name.toLowerCase().replace(/\s*&\s*/g, ' and ');
  let desc = `${state.name} (${state.abbr}) ${foodPlain} label rules: ${shortCap}, verbatim disclaimer, FDA allergens and print specs. Free studio.`;
  if (desc.length > 155) {
    desc = `${state.name} ${food.shortName.toLowerCase().replace(/\s*&\s*/g, ' and ')} label rules (2026): ${shortCap}, ${state.abbr} disclaimer, FDA allergens and Avery/thermal sizes.`;
  }
  if (desc.length > 155) {
    desc = `${state.name} ${food.shortName.toLowerCase().replace(/\s*&\s*/g, ' and ')} labels (2026): ${state.abbr} disclaimer, sales cap, FDA Big 9 allergens and Avery/thermal specs.`;
  }
  return desc;
}

function buildSampleLabel(state: CottageFoodState, food: FoodCategorySpec, extra: StateMetaExtra): string {
  const dateLine =
    state.slug === 'illinois' ? '\nDATE PRODUCED: 04/18/2026' : '';
  return [
    food.sampleProductName.toUpperCase(),
    `INGREDIENTS: ${food.sampleIngredients}`,
    food.sampleAllergens,
    `${food.sampleNetWeight}${dateLine}`,
    `PRODUCED BY: ${extra.sampleAddress}`,
    `DISCLAIMER: ${state.disclaimerText}`,
  ].join('\n');
}

export const STATE_FOOD_COMBOS: StateFoodCombo[] = TOP_10_STATE_SLUGS.flatMap((stateSlug) => {
  const state = STATE_BY_SLUG[stateSlug];
  const extra = STATE_EXTRA[stateSlug];
  return FOOD_CATEGORIES.map((food) => {
    const comboNotes = extra.foodSpecificNotes[food.slug];
    const slug = `${stateSlug}-${food.slug}-label`;
    const seoTitle = buildSeoTitle(state, food);
    const seoDescription = buildSeoDescription(state, food);
    const h1 = `${state.name} ${food.name} Label Requirements (2026)`;
    const sampleLabelBlock = buildSampleLabel(state, food, extra);
    const studioHref = `/studio/?preset=${food.presetId}&state=${stateSlug}&mode=sticker`;

    const checklist = [
      `Print the verbatim ${state.name} disclaimer (${extra.disclaimerFormatRule}): "${state.disclaimerText}"`,
      `Confirm your ${state.name} compliance status: ${state.permitRequired}.`,
      ...food.baseChecklist,
    ];

    const faqs = [
      {
        q: `What disclaimer is legally required on ${state.name} ${food.shortName.toLowerCase()} labels in 2026?`,
        a: `Under ${state.programName} (${state.agencyName}), ${state.name} ${food.shortName.toLowerCase()} packaging must include the exact statement: "${state.disclaimerText}" formatted per ${extra.disclaimerFormatRule}.`,
      },
      {
        q: `Can I sell homemade ${food.shortName.toLowerCase()} online or wholesale in ${state.name}?`,
        a: `Online sales: ${state.allowsOnline}. Wholesale and retail stores: ${state.allowsWholesale}. Current annual sales limit: ${state.salesCap}.`,
      },
      {
        q: `What FDA 21 CFR 101 ingredient and allergen rules apply to ${state.name} ${food.shortName.toLowerCase()}?`,
        a: `List ingredients in descending order by weight with parenthetical sub-ingredients (${food.fdaCitation}), display dual Net Weight in oz and grams (${food.sampleNetWeight}), and declare applicable Big 9 allergens (${food.primaryAllergens}).`,
      },
      {
        q: `Which Avery sheet or thermal label size works best for ${state.name} ${food.shortName.toLowerCase()}?`,
        a: `For ${food.name.toLowerCase()} in ${state.name}, we recommend ${food.stockRecommendation} or ${food.thermalRecommendation} so the full ingredient list, allergen line, and ${state.abbr} statutory disclaimer stay crisp at 300 DPI without shrinking below required point sizes.`,
      },
    ];

    return {
      slug,
      stateSlug,
      foodSlug: food.slug,
      state,
      food,
      extra,
      comboNotes,
      seoTitle,
      seoDescription,
      h1,
      sampleLabelBlock,
      studioHref,
      checklist,
      faqs,
    };
  });
});

export const COMBO_BY_SLUG: Record<string, StateFoodCombo> = Object.fromEntries(
  STATE_FOOD_COMBOS.map((c) => [c.slug, c])
);
