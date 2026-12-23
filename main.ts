// Kitchen Perfumery: an original DIY formula *inspired by* Santal 33.
// Not a clone claim: no proprietary formula is reproduced. The target is
// the public scent impression -- dry sandalwood, leather, iris/violet
// powder, cardamom spice, and warm ambroxan-like diffusion.
//
// --- Candidate variants compared before choosing the final blend ---
//
// Variant A, "woody-heavy": Sandalore 2.60g + Ebanol 1.80g + cedar 1.00g,
// ionones only 0.60g total, no cypriol. Creamy and long-lasting, but flat:
// the iris/violet heart that makes the reference recognisable disappears
// and the leather reads as generic wood. Rejected: balanced on paper,
// boring on skin.
//
// Variant B, "iris-forward": methyl ionone 1.60g + alpha ionone 1.10g +
// orris butter 0.40g, sandalwood materials cut to ~2.20g. Pretty and
// powdery for the first hour, then cosmetic/lipstick-like; the dry woody
// backbone and leather edge never arrive. Rejected: top/heart win,
// base loses, poor drydown.
//
// Variant C, "balanced dry wood" (CHOSEN): sandalwood trio
// (Sandalore/Ebanol/Javanol) 3.40g for cream + radiance, Iso E Super and
// ambroxan 2.60g for the warm, skin-like aura, ionones + orris 1.65g for
// the violet-iris powder, cypriol 0.40g for dry papyrus-like wood,
// Safraleine 0.25g plus a 0.05g isobutyl quinoline trace for leather,
// cardamom/pink pepper/violet leaf 0.70g for the green-spicy opening.
// Risks managed by caps: isobutyl quinoline turns harsh and bitter above
// ~0.5% of concentrate, Javanol is potent so held at 0.40g, cypriol turns
// earthy/muddy above ~0.50g, violet leaf is intensely green so 0.05g max.
// All materials are standard perfumery supplies sold to hobbyists; every
// amount is weighable on a 0.01g scale, traces included.
// Concentrate totals exactly 10.00g (verified by script in chunk 2).

// --- Final formula (grams of concentrate) ---
type Ingredient = { section: "TOP" | "HEART" | "BASE"; name: string; grams: number };

const FORMULA: Ingredient[] = [
  { section: "TOP", name: "cardamom oil", grams: 0.40 },
  { section: "TOP", name: "pink pepper oil", grams: 0.25 },
  { section: "TOP", name: "violet leaf absolute", grams: 0.05 },
  { section: "HEART", name: "methyl ionone gamma", grams: 0.90 },
  { section: "HEART", name: "alpha ionone", grams: 0.60 },
  { section: "HEART", name: "orris butter", grams: 0.15 },
  { section: "HEART", name: "cypriol oil", grams: 0.40 },
  { section: "HEART", name: "Safraleine", grams: 0.25 },
  { section: "BASE", name: "Sandalore", grams: 1.80 },
  { section: "BASE", name: "Ebanol", grams: 1.20 },
  { section: "BASE", name: "Javanol", grams: 0.40 },
  { section: "BASE", name: "Iso E Super", grams: 1.60 },
  { section: "BASE", name: "ambroxan", grams: 1.00 },
  { section: "BASE", name: "Virginia cedarwood", grams: 0.70 },
  { section: "BASE", name: "ethylene brassylate", grams: 0.25 },
  { section: "BASE", name: "isobutyl quinoline", grams: 0.05 },
];

// Proportion math, checked at runtime (and by running this file):
// TOP 0.70 + HEART 2.30 + BASE 7.00 = 10.00g concentrate.
// Dilution 18%: 1.80g concentrate + 8.20g ethanol = 10.00g finished.
const round2 = (n: number) => Math.round(n * 100) / 100;
const sectionTotal = (s: Ingredient["section"]) =>
  round2(FORMULA.filter((i) => i.section === s).reduce((a, i) => a + i.grams, 0));
const concentrateTotal = round2(FORMULA.reduce((a, i) => a + i.grams, 0));
const dilution = { concentrate: 1.80, ethanol: 8.20 };
const dilutionPct = round2((dilution.concentrate / (dilution.concentrate + dilution.ethanol)) * 100);

function assertEqual(label: string, actual: number, expected: number): void {
  if (actual !== expected) throw new Error(`${label}: expected ${expected}, got ${actual}`);
}
assertEqual("TOP total", sectionTotal("TOP"), 0.70);
assertEqual("HEART total", sectionTotal("HEART"), 2.30);
assertEqual("BASE total", sectionTotal("BASE"), 7.00);
assertEqual("concentrate total", concentrateTotal, 10.00);
assertEqual("dilution %", dilutionPct, 18);
for (const i of FORMULA) {
  if (!(i.grams > 0) || round2(i.grams) !== i.grams) {
    throw new Error(`bad amount for ${i.name}: ${i.grams}`);
  }
}

const ENTRY = `Kitchen Perfumery — inspired by Santal 33 (not a clone)
10.00g concentrate. Use a 0.01g scale.
TOP 0.70g: cardamom oil 0.40, pink pepper oil 0.25, violet leaf absolute 0.05.
HEART 2.30g: methyl ionone gamma 0.90, alpha ionone 0.60, orris butter 0.15, cypriol oil 0.40, Safraleine 0.25.
BASE 7.00g: Sandalore 1.80, Ebanol 1.20, Javanol 0.40, Iso E Super 1.60, ambroxan 1.00, Virginia cedarwood 0.70, ethylene brassylate 0.25, isobutyl quinoline 0.05.
Blend base, then heart, then top in glass; swirl until clear (warm gently if ambroxan is slow, never microwave). Rest sealed and dark 48h.
Dilute 18%: 1.80g concentrate + 8.20g perfumer's ethanol (95%). Macerate sealed/dark 3-4 weeks, shake weekly; chill 24h, filter if hazy, bottle.
Safety: flammable. Patch-test inner elbow, wait 24h, stop if irritated. Avoid eyes, broken skin, children. Check each supplier's IFRA limits (esp. isobutyl quinoline, violet leaf, cardamom) before scaling or selling; personal use only.`;

// --- Validator + writer ---
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function validate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 1000) throw new Error(`entry must be 1-1000 chars, got ${chars}`);
  for (const required of ["inspired by", "not a clone", "10.00g", "TOP", "HEART", "BASE",
    "18%", "Macerate", "Patch-test", "IFRA"]) {
    if (!entry.includes(required)) throw new Error(`entry missing: ${required}`);
  }
  // Every formula ingredient and amount must appear in the entry text.
  for (const i of FORMULA) {
    if (!entry.toLowerCase().includes(i.name.toLowerCase())) {
      throw new Error(`entry missing ingredient: ${i.name}`);
    }
    if (!entry.includes(i.grams.toFixed(2))) {
      throw new Error(`entry missing amount ${i.grams.toFixed(2)} for ${i.name}`);
    }
  }
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath}: ${[...ENTRY].length} chars, concentrate ${concentrateTotal.toFixed(2)}g, dilution ${dilutionPct}%`);
