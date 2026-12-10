import { existsSync, writeFileSync } from "node:fs";
const text = `
BROWN-BUTTER VANILLA BEAN DONUTS WITH SALTED CARAMEL GLAZE
Makes 12 ring donuts. Pillowy, golden, with a pale fry-line around the middle — the sign they proofed right and floated high in the oil. Start to first bite: about 2 hours, mostly waiting.

INGREDIENTS — DOUGH
- 500 g (4 cups) bread flour, plus extra for dusting (all-purpose works; bread flour gives a chewier, taller ring)
- 60 g (1/4 cup + 1 tbsp) granulated sugar
- 7 g (2 1/4 tsp, 1 packet) instant yeast
- 8 g (1 1/2 tsp) fine salt
- 240 ml (1 cup) whole milk, warm to the touch, 38-40°C / 100-105°F — bathwater, never hot; hotter than 45°C kills yeast
- 2 large eggs, room temperature
- 60 g (4 tbsp) unsalted butter, melted and cooled until just warm
- 1 tsp vanilla extract or the seeds of 1/2 vanilla bean
- 1.5 litres (about 6 cups) neutral oil for frying: canola, sunflower, or peanut

INGREDIENTS — SALTED CARAMEL GLAZE
- 200 g (1 cup) granulated sugar
- 60 ml (1/4 cup) water
- 120 ml (1/2 cup) heavy cream, warmed 30 seconds in the microwave
- 40 g (3 tbsp) unsalted butter
- 1 tsp flaky sea salt, plus extra pinches to finish
- 120 g (1 cup) powdered sugar, sifted

METHOD
1. Wake the yeast (5 min): Whisk milk, sugar, and yeast in a large bowl; rest 5 minutes until foamy like cappuccino froth. No foam means dead yeast — start over now, not after frying.
2. Mix (10 min): Add eggs, melted butter, and vanilla; whisk smooth. Add flour and salt; stir to a shaggy mass, then knead 8-10 minutes by hand (6-7 in a mixer, medium-low) until smooth, elastic, and slightly tacky — it should stretch thin enough to see light through without tearing (the windowpane test). Sticky is right; soupy is not. Add flour 1 tbsp at a time only if it smears and never pulls from the bowl.
3. First proof (60-75 min): Place in a lightly oiled bowl, cover, and leave somewhere warm and draft-free until doubled and a fingertip pressed in springs back slowly, leaving a shallow dent. Cold kitchen? Put the bowl in an off oven with the light on.
4. Shape (15 min): Roll on a floured surface to 1.2 cm (1/2 inch) thick — thinner fries up bready, thicker stays raw inside. Cut 8 cm (3 inch) rounds with a floured cutter, then punch 2.5 cm (1 inch) holes; reroll scraps once only (more makes them tough). Set each donut on its own square of parchment so you can lower it into oil without deflating it. Fry the holes too — cook's tax.
5. Second proof (30-40 min): Cover loosely; they should puff to about 1.5x, look marshmallow-soft, and jiggle when the tray is nudged. Under-proofed donuts fry dense; over-proofed collapse and drink oil.
6. Heat oil (while they proof): Pour oil into a heavy pot to 5 cm (2 inches) deep; heat to 175°C / 350°F on a thermometer. This number is the whole recipe: below 165°C they absorb grease, above 185°C they brown before cooking through. No thermometer? A donut hole should sizzle immediately, bubble steadily, and turn golden in about 60 seconds.
7. Fry (about 1 minute per side): Lower 3-4 donuts in on their parchment; peel the paper off with tongs after 10 seconds. Fry 55-65 seconds until deep golden, flip once, fry 55-65 seconds more. That pale band around the equator is your trophy. Drain on a wire rack, not paper towels, so the crust stays crisp. Let the oil return to 175°C / 350°F between batches — check every time; crowded, cooling oil is why donuts turn greasy.
8. Glaze (10 min): Boil sugar and water in a light-coloured pan, swirling (never stirring) until amber like dark honey, 6-8 minutes. Off the heat, whisk in warm cream slowly — it will bubble furiously — then butter and salt. Cool 5 minutes, whisk in powdered sugar until it ribbons off the spoon and coats a fingertip opaquely. Too thick: 1 tsp warm milk. Too thin: 1 tbsp powdered sugar.
9. Dip while warm: Dunk each donut top-down, twist, lift, let the excess drip 3 seconds, set glaze-up on the rack, and finish with three flakes of sea salt. Wait 10 minutes for the glaze to set to a soft shell. Eat within 4 hours; tomorrow they are still good for 10 seconds in the microwave.

TROUBLESHOOTING, BEFORE YOU BLAME THE RECIPE
Dense rings = yeast was cold, old, or proofed too briefly. Greasy = oil under temperature or too many donuts at once. Dark outside, raw middle = oil too hot or dough rolled too thick. Flat and wrinkled = over-proofed; next time fry at the first jiggle. Glaze sliding off = donuts were steaming hot or glaze too thin; wait 2 minutes and thicken it.
One batch tonight teaches your hands everything: warm milk, patient proof, 175°C oil, one flip. The salted caramel does the showing off.`;
const out = existsSync("/output") ? "/output/entry.txt" : "./entry.txt";
writeFileSync(out, text + "\n");
console.log(text);
