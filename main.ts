import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return resolve(ROOT, env);
}

const RECIPE = `SOTO AYAM — Golden Javanese Chicken Soup (serves 4)

The broth smells of turmeric, galangal and lime leaf; the chicken falls apart in silk, and sambal wakes the whole bowl up.

BROTH
1.2 kg bone-in chicken thighs, 2 litres water, 3 lemongrass stalks (bruised), 4 cm galangal, 4 kaffir lime leaves, 2 bay leaves, 1 tbsp salt, 1 tsp sugar.

SPICE PASTE (blend smooth)
8 shallots, 5 garlic cloves, 3 cm turmeric, 2 cm ginger, 3 candlenuts, 1 tsp coriander seeds, 1/2 tsp white pepper.

1. Simmer chicken in the water 30 min on medium-low, skimming foam, until the meat pulls easily from the bone. Lift out and shred; keep the broth.
2. Fry the paste in 3 tbsp oil over medium heat 5-7 min, until fragrant and the oil separates.
3. Stir the paste into the broth with the lemongrass, galangal and leaves. Simmer 15 min on low; add salt and sugar.
4. Serve over rice noodles or steamed rice with the chicken, bean sprouts, spring onion, a lime wedge and fried shallots. Add sambal and sweet soy to taste.`;

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} chars) to ${dir}`);
