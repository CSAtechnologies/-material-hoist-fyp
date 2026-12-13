# Low-cost smart material hoist for multi-storey construction

Final year project: **Design and Performance Evaluation of a Low-Cost Improvised Material Hoist for Multi-Storey Building Construction**.
Group: ADEYEMO Collins Ademola (U2022/3035085) and ALANA Micheal.

This repository holds detailed 3D models of the two hoist designs, rendered pictures, model files you can open in any 3D viewer, an interactive viewer, and the design and production plan.

![Design A overview](renders/A-overview.png)

## Website

`index.html` at the top of the repository is the project website: the interactive 3D viewer of both designs, a comparison of the designs, the rendered pictures, the full plan and links to download the model files. With GitHub Pages turned on (Settings, Pages, deploy from the `main` branch, `/ (root)` folder) it is served at https://csatechnologies.github.io/-material-hoist-fyp/ .

## The two designs

| | Design A (recommended) | Design B (earlier prototype) |
| --- | --- | --- |
| Floors served | Ground + 3 floors, landings at 0, 3, 6 and 9 m | Ground + 1 floor, 3 m |
| Support | The building is the base: seat bracket bolted to the ground floor slab, wall tie at every floor (bolted to the edge beam, or clamped to a column where drilling is not allowed) | Own concrete pad and base frame with levelling screws, one tie to the 3 m slab |
| Mast | Ladder mast, two 50 x 50 x 5 mm angle rails 400 mm apart, 3 m bolt-on sections to 10.6 m | Square lattice mast, 40 x 40 x 4 mm angles, 4.5 m |
| Payload | 100 kg per trip (about 4 sandcrete blocks) | 100 kg |
| Winch | Used 1 hp (0.75 kW) motor, 40:1 self-locking worm gearbox, pipe drum with ratchet, pawl and encoder | Same |
| Speed | About 12 m/min | About 12 m/min |
| Controls | ESP32: floor select with auto levelling, overload lockout, performance logging to a phone | Same |
| Estimated cost | About ₦563,000 mechanical + ₦104,000 controls = **₦670,000** | About **₦450,000** |

Costs are estimates for used and scrap parts in Nigeria; confirm prices at the market before buying.

## Pictures

### Design A: building-mounted multi-storey hoist

| | |
| --- | --- |
| ![Overview](renders/A-overview-clean.png) | ![Winch](renders/A-winch.png) |
| Platform at floor 2 (6 m) with 100 kg of blocks | Winch: used 1 hp motor, 40:1 worm gearbox, drum with ratchet, pawl and encoder |
| ![Platform](renders/A-platform.png) | ![Joint and tie](renders/A-section-joint-and-wall-tie.png) |
| Platform at floor 1: guide rollers, mesh guards, gate, load cells | 3 m section joint with splice plates, and the wall tie bolted to the edge beam |
| ![Column clamp](renders/A-column-clamp.png) | ![Head](renders/A-head.png) |
| Clamp-on tie around a column where drilling is not allowed | Mast head: head beam, two grooved pulleys, top limit switch, beacon |
| ![Control box](renders/A-control-box.png) | |
| ESP32 control box: LCD, floor buttons, stop, E-stop, key switch | |

### Design B: earlier single-storey prototype

| | |
| --- | --- |
| ![Overview](renders/B-overview.png) | ![Overview without labels](renders/B-overview-clean.png) |
| ![Base and winch](renders/B-base-and-winch.png) | ![Platform](renders/B-platform.png) |
| ![Head](renders/B-head.png) | |

## Opening the 3D models

- `models/hoist-design-A.stl` and `models/hoist-design-B.stl`: click them on GitHub to turn them around in the browser, or open them in any CAD or 3D printing program.
- `models/hoist-design-A.glb` and `models/hoist-design-B.glb`: full-colour models. Open them in Windows 3D Viewer, Blender, or https://gltf-viewer.donmccurdy.com (drag the file in).
- `viewer/index.html`: the interactive viewer with both designs, floor buttons, load and overload test, readouts and a trip log. Serve the folder (for example `python -m http.server` in the repository root, then open http://localhost:8000/viewer/) because browsers block scripts opened straight from disk.

## Folder layout

| Path | What it holds |
| --- | --- |
| `viewer/hoist-models.js` | The single source of both 3D models (three.js r147). Every picture and model file is generated from it |
| `viewer/index.html` | Interactive viewer |
| `renders/` | Rendered pictures |
| `models/` | Exported GLB and STL model files |
| `tools/` | Render and export script (`npm install`, then `node render.mjs`; needs Google Chrome) |
| `docs/design-and-production-plan.md` | The design and production plan: brief, calculations, costs, build steps, tests, safety, timeline |

## Regenerating the pictures and model files

```bash
cd tools
npm install
node render.mjs            # all pictures, then GLB and STL export
node render.mjs A-winch    # one picture
```

Set `CHROME=/path/to/chrome` if Chrome is not at `/usr/bin/google-chrome`.

## Notes

- All dimensions, loads and prices are design assumptions from the plan and must be confirmed before fabrication.
- The hoist is for materials only. Nobody rides the platform.
