# Material hoist design and production plan

Dec 10, 2026 · @Collins Ademola Adeyemo

## Purpose and scope

This plan sets out how the group will design, build and test a low-cost mast type material hoist. The recommended build is a multi-storey prototype from salvaged parts, tied to the building at each floor, that lifts 100 kg to any of 4 landings (up to 9 m) for about ₦670,000 with smart controls; the full design for 200 kg to the third floor (about ₦1.13 to ₦1.52 million) is kept as the reference the results scale up to.

It covers the planning, design and production phase only: the brief, the sketch, the sizing sums, the materials and costs, the build sequence, the performance tests and the safety controls. The written project report comes later and will draw on the results recorded here.

Project: Design and Performance Evaluation of a Low-Cost Improvised Material Hoist for Multi-Storey Building Construction. Group: ADEYEMO Collins Ademola (U2022/3035085) and ALANA Micheal.

## Design brief and assumptions

The hoist is a single steel mast bolted to the building's slab edges, with a guided platform lifted by a bought-in mini electric wire rope hoist mounted on a head frame at the top. Every figure below is an assumption chosen by the planner; change any of them and the sizing in the calculations section changes with it.

| Item | Assumed value | Why this value |
| --- | --- | --- |
| Rated payload | 200 kg | About 8 sandcrete blocks (225 mm) or 4 bags of cement per lift |
| Platform self weight | 60 kg | Steel frame, plywood floor, mesh sides and rollers |
| Total lifted load | 260 kg (2.55 kN) | Payload plus platform |
| Building served | Ground plus 3 floors, 3.0 m floor to floor | Typical Nigerian residential and school blocks |
| Lift height | 9.0 m (landings at 3, 6 and 9 m) | Top landing is the third floor slab |
| Mast height | 12.0 m, four 3.0 m sections | Standard 6 m steel lengths cut in half with no waste |
| Lifting speed | 8 to 10 m/min | Range of common mini electric hoists |
| Cycle time target | Under 3 min per round trip to 9 m | Includes loading and unloading |
| Power | 230 V single phase, 1.2 to 1.6 kW | Runs on PHCN supply or a 3.5 kVA petrol generator |
| Factor of safety | 1.5 on structural steel, 5 on wire rope, 1.25 dynamic factor | Usual practice for light hoists |
| Target cost | Under ₦1,600,000 for the whole hoist, contingency included | Far below a commercial builder's hoist |
| Steel grade | Mild steel, yield about 250 MPa | What local steel markets sell |

First build and testing happen in the school workshop with two mast sections (6 m). The full 12 m mast is erected only against a real building, with the supervisor's approval.

## Student budget build (recommended)

The recommended build is a multi-storey hoist that serves ground plus 3 floors (landings at 0, 3, 6 and 9 m), lifts 100 kg per trip, and uses the building itself as its base: it bolts to the structure and has no foundation of its own. It costs about ₦560,000 mechanical, or about ₦670,000 with the smart controls, and it grows with the building one bolt-on 3 m mast section at a time.

### Using the building as the support

A tall thin mast cannot stand on its own, so it borrows its strength from the structure it serves. Two ways to do that:

|  | Option A: mast tied to the building (recommended) | Option B: slab-edge jib, no mast |
| --- | --- | --- |
| How it works | The ladder mast has no foundation: it sits on a seat bracket bolted to the ground floor slab or a column, and a wall tie at every floor slab holds it upright. The building is the base | A short steel arm is anchored to the top slab and sticks out past the edge. The winch sits on that floor and lifts a basket straight up the face of the building |
| Ground space needed | No foundation; about 1 m x 1.5 m of ground floor for the winch and loading | None at the base |
| Load guidance | Platform runs on rollers up the mast, no swinging | Basket runs up two taut guide wires from the jib to ground anchors, so it cannot swing into the wall |
| Floors served | Every floor, with auto-stop at each landing | Unloads only at the floor where the jib sits; jib moves up as the building rises |
| Capacity and speed | 100 kg at about 12 m/min | 100 kg at about 12 m/min |
| Cost, mechanical | About ₦563,000 | About ₦383,000 |
| Best for | Testing at 3 to 4 floors and the project's performance evaluation | Sites with no space at the base, or as the cheapest fallback |

Option A is the main design because it serves every floor, keeps the load guided, and gives cleaner performance data. Option B is kept as the low-cost alternative and can share the same winch and control box.

### Clamp-on fixing where bolting is not allowed

Where the owner will not allow drilling, or the concrete is too weak for anchors, every wall tie can clamp on instead of bolting in. Nothing is drilled, and the clamps come off clean when the hoist moves to the next site.

| Clamp | Where it goes | How it holds | Est. cost each (₦) |
| --- | --- | --- | --- |
| Column collar clamp | Around a concrete column at each floor | Two steel angle halves with rubber strips, pulled tight by four M16 threaded rods; the tie arm welds to one half | 18,000 |
| Slab-edge screw clamp | Over the slab edge at each floor | C-frame from channel with a screw jack that grips the slab top and underside | 15,000 |

Clamps hold by friction, so they only carry the sideways tie load (under 1 kN), never the mast's weight. The weight always bears straight down on the ground floor slab through the seat bracket, so a slipping clamp cannot let the mast drop. Check each clamp's bolts with a spanner before each day's use, and mark the bolt and nut with paint so loosening shows. Three clamp ties add about ₦20,000 over bolted ties.

### Option A: what changes from the full design

| Item | Full design | Budget multi-storey prototype |
| --- | --- | --- |
| Payload | 200 kg | 100 kg |
| Floors served | Ground plus 3 (9 m) | Ground plus 3 (9 m), first tested to 6 m |
| Mast | 50 x 50 SHS square mast, 4 x 3 m sections | Ladder mast of two 50 x 50 x 5 angle rails, 400 mm apart, in 3 m bolt-on sections to 10.5 m |
| Stability | Wall tie every 3 m | No ground pad: a seat bracket bolted to the building carries the weight, and a wall tie at every floor slab (every 3 m) holds it upright, two M12 anchors each |
| Lifting unit | Bought mini electric hoist at the top | Home-made winch bolted to the ground floor slab: used 1 hp motor, used worm gearbox, pipe drum |
| Rope path | Hoist directly above platform | Drum at base, rope up over two top pulleys and down to the platform |
| Brake | Built into the hoist | Self-locking worm gearbox plus a ratchet and pawl on the drum |
| Platform | 1.0 x 0.8 m, mesh sides | 0.8 x 0.6 m, angle frame, plywood floor, flat bar rails |
| Controls | RCBO, pendant, two limit switches | ESP32 with auto-stop at all 4 landings (next section) |

### Option A cost

Estimates for used and scrap parts bought in person at markets such as Owode Onirin and Ladipo (Lagos) or the nearest scrap market. New motors cost far more: a new 0.5 hp motor is listed at [₦120,000](https://jiji.ng/ojo/301-motors/hp), so buying used, or borrowing one from the department, is what makes this budget work.

| Item | Specification | Est. cost (₦) |
| --- | --- | --- |
| Electric motor (used) | 1 hp (0.75 kW), single phase, about 1,400 rpm | 60,000 |
| Worm gearbox (used) | Ratio 40:1, output rated at least 100 Nm | 45,000 |
| Winch drum and shaft | 100 mm pipe, 300 mm long, scrap plate flanges, 25 mm shaft, turning | 28,000 |
| Pillow block bearings | 2 x UCP205 | 12,000 |
| Coupling or belt drive (used) | Pulleys and V-belt, or a jaw coupling | 10,000 |
| Ratchet and pawl | Cut from scrap plate | 5,000 |
| Top pulleys (2) | Used 100 mm grooved pulleys with bearings | 10,000 |
| Wire rope | 6 mm, 25 m | 25,000 |
| Mast rails | 50 x 50 x 5 mm angle iron, 6 m lengths (4) | 112,000 |
| Mast rungs and diagonals | 25 x 25 x 3 mm angle iron, 6 m lengths (4) | 40,000 |
| Section joints | 6 mm splice plates and M12 bolts for 3 joints | 25,000 |
| Wall ties | 3 brackets from angle offcuts, 6 M12 expansion anchors | 33,000 |
| Seat bracket, winch frame and head beam | Angle and channel offcuts, bought by weight | 25,000 |
| Platform | Angle offcuts, plywood, flat bar | 15,000 |
| Rollers | 4 used 6204 bearings, bolts | 8,000 |
| Electricals | Drum switch, 20 A breaker, limit switch, 25 m cable | 38,000 |
| Consumables and paint | Electrodes, discs, red oxide primer | 30,000 |
| Transport | One shared trip | 15,000 |
| Subtotal |  | 536,000 |
| Contingency (5%) |  | 27,000 |
| Total |  | 563,000 |

The mast grows with the building: start with two sections (6 m, ground plus 1 floor) and add each further 3 m section and tie for about ₦50,000. If the budget is tighter still, Option B (below) or a hand-crank winch (saves about ₦120,000 on motor, gearbox, coupling and electricals) are the fallbacks.

### Option B cost (slab-edge jib)

| Item | Est. cost (₦) |
| --- | --- |
| Winch: used motor, worm gearbox, drum, bearings, coupling, ratchet | 160,000 |
| Jib arm and pulley, from 75 mm channel offcuts | 50,000 |
| Slab anchors and back-stay to a column | 15,000 |
| Two guide wires (10 m each), turnbuckles, ground anchors | 35,000 |
| Steel mesh basket with lid strap | 25,000 |
| Wire rope, 6 mm, 15 m | 15,000 |
| Electricals | 30,000 |
| Consumables, transport | 35,000 |
| Contingency (5%) | 18,000 |
| Total | 383,000 |

### Quick checks for Option A

- Load: (100 + 25 kg platform) x 9.81 = 1.23 kN.
- Lift speed: motor 1,400 rpm / 40 = 35 rpm at the drum. With a 106 mm effective drum diameter, v = π x 0.106 x 35 / 60 = 0.19 m/s, about 12 m/min, so ground to the 9 m floor takes about 45 s.
- Power: 1,230 x 0.19 / 0.45 (worm gear efficiency is low) = about 520 W, so a 0.75 kW motor is enough.
- Drum torque: 1.23 kN x 0.06 m (second rope layer) = 74 Nm, under the gearbox's 100 Nm rating.
- Rope: needs a breaking load of at least 5 x 1.23 = 6.2 kN; a 6 mm rope (about 18 kN) is ample. Length = 10.5 m up + 1.3 m across + 9.3 m down + 3 dead wraps = about 24 m; the 300 mm drum holds it in two layers.
- Mast: the ladder buckles out of its plane first. Two 50 x 50 x 5 angles (I about 110,000 mm⁴ each) between ties 3 m apart give an Euler load of π² x 200,000 x 220,000 / 3,000² = 48 kN, against about 3 kN of load and self weight. In its plane, the rungs every 0.5 m make buckling impossible at this load.
- Ties: each slab tie carries under 1 kN sideways; two M12 anchors are ample. Seat bracket: it carries the mast's weight (about 1.3 kN) plus the downward pull of both rope runs at the head (about 2.5 kN), so about 3.8 kN on four M12 anchors, under 1 kN each.
- A worm gearbox at 40:1 normally will not back-drive, so the load stays put when power is cut. Confirm this on the actual gearbox with the static test before any lift, and keep the ratchet and pawl engaged as backup.

The production steps, test plan and safety rules below still apply, scaled to the prototype's 100 kg load, with tests run at each of the 4 landings.

## Mechatronic control system

A ₦104,000 microcontroller package turns the winch into a smart hoist: the operator presses a floor number, the hoist goes there and stops level on its own, refuses to move if overloaded, and records its own performance data to a phone. That self-measuring feature is what makes the project new: the hoist runs its own performance evaluation on every lift.

&#91;embedded content: mechatronic control system · sensors, controller, outputs\]

### Smart features

1. **Floor select and auto levelling.** An encoder on the drum counts turns to track platform height. The ESP32 slows the motor near the chosen floor and stops it within a set tolerance (target ±20 mm), confirmed by an IR sensor at each landing.
2. **Overload lockout.** A load cell under the platform floor weighs every load. Above 100 kg the controller will not start the motor and sounds a buzzer.
3. **Built-in performance logger.** Every lift records load, height, time, speed, current, voltage and energy used. The phone dashboard shows it live and exports a CSV file straight into the report's tables and graphs.
4. **Layered safety.** The slack-rope switch and emergency stop are wired to cut motor power directly, not through the software, so a code fault can never override them. The software adds a top limit check and a stall alarm if current rises too high.
5. **Remote operation.** The hoist can be run from a phone over Wi-Fi from the landing, so the operator can see the load arrive.
6. **Power-cut friendly.** The worm gearbox holds the load when NEPA power fails, and the controller remembers the platform's height so it resumes without re-homing.

### Mechatronic parts and cost

Estimated prices for parts sold by electronics shops and hobby suppliers in Nigeria, to confirm before buying.

| Part | Use | Est. cost (₦) |
| --- | --- | --- |
| ESP32 development board | Controller, Wi-Fi | 9,000 |
| Load cell set (4 x 50 kg) with HX711 | Weighing the platform load | 12,000 |
| Hall sensor and magnets on drum, or rotary encoder | Height and speed | 6,000 |
| IR obstacle sensors (4, one per landing) | Landing confirmation | 8,000 |
| ACS712 30 A current sensor and ZMPT101B voltage sensor | Power and energy | 9,000 |
| Two contactors (or 30 A relays), interlocked | Up and down switching | 25,000 |
| 16 x 2 LCD with I2C and 5 push buttons (4 floors, stop) | Floor select and status | 7,000 |
| Slack-rope limit switch, emergency stop button | Hard-wired safety | 10,000 |
| 5 V power supply, buzzer, beacon light | Power and warnings | 6,000 |
| Enclosure, terminal blocks, wiring | Control box | 12,000 |
| Total |  | 104,000 |

With these parts the smart multi-storey prototype comes to about ₦670,000 (₦563,000 mechanical plus ₦104,000 control), or about ₦490,000 on the Option B jib. The group can build the mechanical hoist first and add the control box once it lifts safely by hand switch.

### Extra tests for the smart features

| Test | Method | Pass mark |
| --- | --- | --- |
| Levelling accuracy | 20 trips to each floor, measure step between platform and landing | Within ±20 mm |
| Overload lockout | Add load in 10 kg steps past 100 kg | Motor will not start above 100 kg |
| Weighing accuracy | Compare load cell reading with known weights | Within 2% |
| Logger accuracy | Compare logged speed and current with stopwatch and clamp meter | Within 5% |
| Hard stop response | Trip E-stop and slack-rope switch while moving | Motor stops instantly with controller unplugged too |

## Concept and labelled sketch

The chosen concept is a single guided mast: a bought-in hoist does the lifting, and the group builds everything around it from local mild steel. This keeps the hard-to-make part (motor, gearbox, brake, drum) factory made and puts the group's design work into the structure, guidance and safety.

&#91;embedded content: labelled sketch of the mast hoist · side elevation\]

The platform runs on rollers up the face of the mast, so the rope only lifts and never has to steady the load. The mast is tied to each floor slab, which is what lets a light 50 mm section stand 12 m tall.

A rotatable 3D model of the multi-storey budget prototype (Option A), tied to a 3-floor building, with its smart controls working, is here: [Smart material hoist 3D model](https://claude.ai/artifact/9hHJkyoFCJb7HD8D5MtWy6).

Two other concepts were set aside: a gin pole with a hand winch (cheapest, but slow and the load swings) and a roof-mounted jib with a free-hanging load (no mast to build, but no guidance and a real risk of the load hitting the wall).

## Design calculations

Every member checks out with a wide margin at the assumed 260 kg load; the hoist unit and the wire rope are the parts that set the limit. These are first pass hand checks to be repeated in the report with the final dimensions.

### 1. Design load at the hook

```latex
W = (200 + 60)\,\text{kg} \times 9.81 = 2.55\ \text{kN}, \qquad W_d = 1.25\,W = 3.19\ \text{kN}
```

The hoist unit must lift 260 kg on a single line with margin, so choose a unit rated at least 400 kg single line (an "800 kg" mini hoist, which is rated 400 kg single line and 800 kg double line). A 250 kg single line unit (PA500 class) is too small.

### 2. Motor power

```latex
P = \frac{W\,v}{\eta} = \frac{2550 \times 0.167}{0.75} \approx 570\ \text{W}
```

With v = 10 m/min (0.167 m/s) and a drive efficiency of 0.75, the lift needs about 0.6 kW. A 1.2 to 1.6 kW hoist motor covers this with room for starting current and voltage drop on generator power.

### 3. Wire rope

```latex
\text{MBL} \geq 5 \times W = 5 \times 2.55 = 12.8\ \text{kN}
```

A 6 mm 6x19 steel core rope (minimum breaking load roughly 18 to 20 kN, to confirm on the supplier's certificate) passes. Rope length = 9 m lift + 2.5 m headroom + 3 dead wraps on the drum, about 12.5 m, so buy the 20 m rope version of the hoist.

### 4. Head frame beam (carries the hoist)

The hoist hangs 0.6 m out from the mast face. Load = 3.19 kN + 0.25 kN hoist weight = 3.44 kN.

```latex
M = 3.44 \times 0.6 = 2.06\ \text{kNm}, \qquad \sigma = \frac{M}{Z} = \frac{2.06\times10^6}{22\,400} = 92\ \text{MPa} < \frac{250}{1.5} = 167\ \text{MPa}
```

Use 100 x 50 x 3 mm rectangular hollow section (Z about 22,400 mm³). Passes.

### 5. Mast guide rails

The platform's centre of load sits 0.6 m from the rails, and its rollers are 1.0 m apart vertically, so the rollers push on the rails with

```latex
H = \frac{W_d \times e}{h} = \frac{3.19 \times 0.6}{1.0} = 1.9\ \text{kN} \ (\text{0.96 kN per rail})
```

- Rail section: 50 x 50 x 2.5 mm square hollow section, I about 179,000 mm⁴, Z about 7,200 mm³.
- Local bending between braces 0.5 m apart: M = 0.96 x 0.5 / 4 = 0.12 kNm, stress = 17 MPa. Passes.
- Buckling of one rail between ties 3 m apart: Euler load = π²EI / L² = 39 kN, against about 2.5 kN axial load per rail. Factor of safety over 15.

### 6. Wall ties and base

- Each tie carries about 2 kN horizontally. Fix each tie bracket to the slab edge with two M12 expansion anchors.
- Total load on the base is about 5 kN (load, hoist, mast and bracing). A 600 x 600 x 150 mm concrete pad gives a bearing pressure of about 14 kPa, far below what compacted soil carries.

## Materials and cost estimate

The whole hoist comes to about ₦1.52 million, and the bought-in hoist unit is close to a third of it. Only the hoist price range is taken from live listings ([Jiji electric hoists](https://jiji.ng/lagos/301-chain-hoists/electric) show a 250 kg PA500 at ₦255,000 to ₦350,000 and a 400 kg portable hoist at [₦200,000](https://jiji.ng/ojo/manufacturing-equipments/electric-hoist-400kg-uD7bqMhiQnGHAg471SP6fWoW.html)); every steel and sundry price is an approximate figure to confirm at the steel market before buying.

| Item | Specification | Qty | Est. cost (₦) |
| --- | --- | --- | --- |
| Mini electric wire rope hoist | 400 kg single line (800 kg class), 230 V, 20 m rope, with upper limit switch and pendant | 1 | 450,000 |
| Mast guide rails | 50 x 50 x 2.5 mm square hollow section, 6 m lengths | 4 | 140,000 |
| Mast bracing (rungs and diagonals) | 25 x 25 x 2 mm square hollow section, 6 m lengths | 7 | 105,000 |
| Head frame beam | 100 x 50 x 3 mm rectangular hollow section, 6 m length | 1 | 55,000 |
| Base frame and wall ties | 50 x 50 x 5 mm angle iron, 6 m lengths | 2 | 60,000 |
| Platform frame | 40 x 40 x 4 mm angle iron, 6 m lengths | 3 | 66,000 |
| Platform floor | 18 mm marine plywood sheet | 1 | 28,000 |
| Platform side guards | Welded wire mesh sheet | 1 | 25,000 |
| Guide rollers | Turned steel rollers on 6204 bearings | 8 | 48,000 |
| Rope failure safety catch | Spring, pins, 10 mm plate for the toothed dogs | 1 set | 20,000 |
| Section joint bolts | M12 grade 8.8 bolts, nuts, washers | 40 | 40,000 |
| Slab anchors | M12 expansion anchors | 8 | 12,000 |
| Electrical protection | 16 A RCBO in enclosure, emergency stop, lower limit switch, 30 m of 2.5 mm² cable | 1 set | 90,000 |
| Paint | Red oxide primer and yellow gloss | 1 set | 35,000 |
| Workshop consumables | E6013 electrodes, cutting and grinding discs | 1 set | 50,000 |
| Base pad | 2 bags cement, sand and granite | 1 | 41,000 |
| Machining | Turning rollers and pins at a lathe shop | 1 job | 60,000 |
| Transport | Steel and hoist delivery to the workshop and site | 1 | 60,000 |
| Subtotal |  |  | 1,385,000 |
| Contingency (10%) |  |  | 138,500 |
| Total |  |  | 1,523,500 |

### Keeping it affordable

With steel and imported parts priced high, a lean build cuts the total to about ₦1.13 million (around ₦400,000 less) without weakening any load-carrying part.

| Saving | How | Saves (₦) |
| --- | --- | --- |
| Smaller hoist unit on a double line | Use a 250 kg single line hoist (PA500 class, about ₦300,000) with a pulley block on the platform. It lifts 500 kg on two lines at half the speed (about 5 m/min) | 150,000 |
| Sliding gate wheels instead of turned rollers | Ready-made gate wheels with sealed bearings, sold at hardware and gate fabricator shops, replace the lathe job | 80,000 |
| Bracing from offcuts | Buy 25 x 25 offcuts by weight at the steel market (for example Owode Onirin in Lagos) instead of full lengths | 40,000 |
| Reused site materials | Formwork plywood for the floor and leftover BRC mesh for the guards | 53,000 |
| Primer only, no top coat | One coat of red oxide, with yellow paint only on the gate and warning sign | 15,000 |
| One combined delivery | Buy steel, hoist and sundries on one trip and share a pickup | 20,000 |

Parts that must stay new and full spec: the hoist unit, the wire rope, the main rails, the head frame beam, the section joint bolts and the RCBO. Using scrap or second-hand items there trades safety for a small saving. Power can come from the site's existing generator, so no generator is costed.

## Tools and workshop needs

The build needs an ordinary fabrication workshop plus one lathe job and a few borrowed test instruments.

| Need | Use | Source |
| --- | --- | --- |
| Arc welding machine (200 A) | All welded joints | Department workshop |
| Angle grinder, 9 inch and 4.5 inch | Cutting and dressing welds | Department workshop |
| Pillar drill and 13 mm bits | Bolt holes in joint plates | Department workshop |
| Lathe | Rollers, axles and safety catch pins | Lathe shop if the department's is busy |
| Steel tape, try square, spirit level, plumb bob | Marking out and checking the mast is straight | Group |
| Spanners and torque wrench (M12) | Section joints and ties | Department workshop |
| Clamp ammeter and multimeter | Current and voltage during tests | Electrical lab |
| Stopwatch and measuring tape on the mast | Speed and cycle time | Group (phone stopwatch is fine) |
| Hanging scale or calibrated test weights | Test loads up to 325 kg | Cement bags weighed on a platform scale |
| PPE | Helmets, gloves, welding shields, safety boots | Group |

## Production sequence

The build runs in nine steps, and nothing is lifted until the no-load and static tests in the next section pass.

1. **Final drawings.** Draw each part to scale (mast section, joint plate, head frame, platform, carriage, base, wall tie) with a cutting list. Get the supervisor to sign them off.
2. **Buy and inspect materials.** Check wall thickness with a vernier on every length, since thin steel is common. Reject bent or rusted lengths.
3. **Cut and prepare.** Cut all members to the cutting list, label them, and drill the bolt holes in the end plates before welding, using one section as the jig for the rest.
4. **Fabricate four mast sections.** Lay the two 3 m rails on a flat bed, 700 mm apart, and tack the rungs every 500 mm and the diagonals between them. Check the diagonals are equal so the section is square, then weld fully. Weld a 10 mm end plate with four M12 holes on each rail end.
5. **Fabricate the head frame and base.** Weld the 100 x 50 beam to a short mast stub so it sticks out 0.6 m, with a lug to hang the hoist. Weld the seat bracket that bolts to the building, with levelling shims, and a buffer spring under the platform's landing spot.
6. **Fabricate the platform and carriage.** Weld the 1.0 x 0.8 m angle frame, the vertical carriage with four roller pairs 1.0 m apart, the mesh guards (1.0 m high) and a drop gate on the loading side. Fit the plywood floor with countersunk bolts.
7. **Fit the safety catch.** Mount two spring-loaded toothed dogs on the carriage, held off the rails by rope tension. If the rope goes slack or breaks, the springs throw the dogs against the rails and wedge the platform.
8. **Paint.** Wire brush, prime with red oxide and top coat in yellow so the hoist is easy to see on site.
9. **Assemble and wire up.** Bolt the seat bracket and the winch frame to the building with M12 anchors (there is no pad to cast). Bolt on two mast sections, check plumb in both directions, fit the head frame and hoist, run the rope to the platform, and wire the hoist through the RCBO, emergency stop and lower limit switch. Add sections and wall ties one floor at a time for the full height.

## Performance evaluation tests

The hoist passes if it lifts 200 kg to the top landing at 8 m/min or faster, holds 125% of that load without permanent bending, and its safety catch stops a falling platform within 150 mm. Each test is run 3 times and the average recorded.

| Test | Load | Method | Measure | Pass mark |
| --- | --- | --- | --- | --- |
| 1. No-load run | Empty platform | Run full height up and down 5 times | Smooth travel, limit switches stop it | No jamming, both limits work |
| 2. Static load | 250 kg (125%) | Hold 10 min at 1 m height | Mast and beam deflection with a dial gauge or plumb line | Under 5 mm, none left after unloading |
| 3. Lifting speed | 0, 50, 100, 150, 200 kg | Time a 6 m lift | Speed in m/min | At least 8 m/min at 200 kg |
| 4. Power and efficiency | 0 to 200 kg | Clamp ammeter and voltmeter during each lift | Input power, then efficiency = m g v / (V I) | Efficiency trend recorded, current within hoist rating |
| 5. Cycle time and output | 200 kg of blocks | Load, lift to top landing, unload, return | Minutes per cycle, kg moved per hour | Under 3 min per cycle, at least 4 tonnes per hour |
| 6. Overload | 265 kg payload (325 kg total, 125% of 260 kg) | Short lift of 1 m | Any slipping, motor stall, deformation | Hoist brake holds, no damage |
| 7. Safety catch drop test | Empty platform plus 100 kg | Lift 0.5 m, release the rope at a slack-rope link, platform over sand bags | Stopping distance | Under 150 mm |
| 8. Cost comparison | Not applicable | Compare actual cost with quoted prices of a commercial builder's hoist and with head-pan labour for the same output | Naira per tonne lifted | Lower than both |

Results go in a log sheet with date, operator, load, time, voltage, current and remarks. Plot speed against load and efficiency against load for the report.

## Safety features and risk controls

Materials only, never people: the hoist carries a painted sign saying so, and the platform has no controls on it.

| Hazard | Control built into the hoist | Rule for operation |
| --- | --- | --- |
| Rope breaks or slips off the drum | Spring-loaded safety catch on the carriage, 3 dead wraps on the drum, rope factor of safety 5 | Inspect rope before each day's use, replace if kinked or more than 6 broken wires in one lay |
| Platform over-travels at top | Hoist's built-in upper limit switch | Test the limit at the start of each day |
| Platform hits the ground hard | Lower limit switch and buffer spring on the base | Clear the landing area before lowering |
| Overloading | Rated load plate on the platform, load table for blocks and cement bags | No more than 200 kg per lift |
| Mast tips or bends | Seat bracket and a wall tie at every slab, plumb checked at each new section | Never run above the highest tie |
| Load falls off platform | 1.0 m mesh guards and a drop gate | Gate shut before every lift, nothing stacked above guard height |
| Electric shock | 16 A RCBO, earthed frame, emergency stop at ground level | Cable kept off wet ground |
| People under the load | Barrier tape 2 m around the base | One trained operator, signals by whistle or radio with the landing |
| Welding and grinding injuries | Not applicable | Helmets, shields, gloves and boots in the workshop |

## Timeline and task split

The build takes 19 weeks from final drawings in early January 2027 to test results in mid May, assuming work starts after the holiday break.

&#91;embedded content: build and test schedule · 7 stages, 2 milestones\]

Fabrication is the longest stretch at 7 weeks; if it slips, workshop tests can start on the mast while the platform is finished.

| Area | Lead | Support |
| --- | --- | --- |
| Drawings, calculations, cutting list | ADEYEMO Collins | ALANA Micheal |
| Buying materials and the hoist unit | ALANA Micheal | ADEYEMO Collins |
| Mast, head frame and base fabrication | ALANA Micheal | ADEYEMO Collins |
| Platform, carriage and safety catch | ADEYEMO Collins | ALANA Micheal |
| Wiring and electrical protection | ADEYEMO Collins | ALANA Micheal |
| Running tests and keeping the log sheet | Both | Workshop technician |
| Photos and records for the report | ALANA Micheal | ADEYEMO Collins |

## Open questions to confirm

- [ ] Is 200 kg payload and 9 m lift height right, or does the supervisor expect a different capacity or number of floors?
- [ ] Is there a real building site available for the full height test, or will testing stop at 6 m in the workshop?
- [ ] What is the group's actual budget, and should the plan use the standard build (about ₦1.52 million) or the lean build (about ₦1.13 million)?
- [ ] Does the department want the hoist unit bought in, or does it expect the group to build its own winch from a motor and gearbox?
- [ ] Which workshop and lathe will the group use, and when are they free?
- [ ] Do the January to May 2027 dates fit the school calendar and submission deadline?
- [ ] Steel and hoist prices need confirming at the market before the budget is final.
