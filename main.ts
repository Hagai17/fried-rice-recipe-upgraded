// Golden Yolk Rice, Miso Butter, Lap Cheong — fried rice recipe entry.
// The program writes the recipe text to /output/entry.txt and nothing else.
// Deterministic: no clock, no randomness, no network. Two runs are byte-identical.
// The gate allows 1–1000 characters, so the text is checked before it is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN YOLK RICE, MISO BUTTER, LAP CHEONG — Serves 2. Base: 2 cups cold day-old jasmine rice.
Sauce: 1 tbsp white miso, 1 tbsp light soy, 1 tsp Shaoxing, 1/2 tsp sugar, 1/2 tsp white pepper, whisked.
Also: 2 lap cheong sausages, sliced thin; 2 eggs, yolks and whites separated; 4 spring onions; 1/2 cup peas; 3 garlic cloves, sliced; 1 tbsp ginger; 1 tbsp butter.
Toss cold rice with 2 yolks until every grain is gold and sealed. Wok on high, smoking; 1 tbsp oil; fry sausage 2 min to caramelise. Melt butter nutty, 45 sec; garlic, ginger, white spring onions, 30 sec. Add golden rice, press flat, 90 sec to crust, toss 1 min. Sauce around the edges, toss 1 min. Push aside, scramble whites 30 sec, fold in with peas. Spring greens.
Variations: ham or smoked tofu for the sausage; or a fried egg with chilli oil on top.
Tips: 1) Yolk-coated rice is the secret: it seals each grain. 2) Cold rice only; warm rice turns to porridge. 3) Leave rice untouched for its crust: wok smoke is the flavour.`;

// Fail loudly instead of writing an entry the gate would refuse.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 characters, got ${RECIPE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
