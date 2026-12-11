// One-off: crops the approved brand photos (Google Drive, ROSHAI > ROSHAI Visual
// Resources > 04 Express edits) to the layout slots of the landing page.
// Crop and resize only. No tint, color, tone or filter changes; the source ICC
// profile is kept. Run with:
//   node scripts/crop-photos.mjs /path/to/folder/with/04-express-edits
// Output: src/assets/photos/*.jpg (Astro then serves AVIF and WebP from these).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const srcDir = process.argv[2];
if (!srcDir) { console.error('usage: node scripts/crop-photos.mjs <source dir>'); process.exit(1); }
const out = 'src/assets/photos';
fs.mkdirSync(out, { recursive: true });

const F = {
  drawers: 'ROSHAI_express_wooden-archive-drawers_duotone-aqua_2400x1600_309744127.jpg',
  topo: 'ROSHAI_express_topographic-contours_duotone-aqua_2400x2400_120720658.jpg',
  door: 'ROSHAI_express_figure-at-open-door_duotone-aqua_2400x1600_320382017.jpg',
  tower: 'ROSHAI_express_apartment-tower-lit-windows_duotone-aqua_2400x1602_306480893.jpg',
  folders: 'ROSHAI_express_archive-folders_duotone-aqua_2400x1600_523657885.jpg',
  cables: 'ROSHAI_express_utility-pole-cable-tangle_duotone-aqua_2400x1600_1547120650.jpg',
  hillside: 'ROSHAI_express_hillside-settlement-overhead-wires_C-fieldtint-layer_2400x1800_2219174292.jpg',
  craftsman: 'ROSHAI_express_craftsman-tablet-basket-workshop_B-fieldtint_2400x1600_520957277.jpg',
  typing: 'ROSHAI_express_hands-typing-training-center_B-fieldtint_2400x1340_512969154.jpg',
  volunteers: 'ROSHAI_express_volunteers-crisis-aid_B-fieldtint_2400x1600_1347206379.jpg',
};

// [output name, source key, extract region in source pixels, output width, output height]
const jobs = [
  // One-pagers (print): header band, framed photos and the topographic wash.
  ['op-volunteers_1600x560.jpg','volunteers',{left:0,top:120,width:2400,height:840},1600,560],
  ['op-door_1200x900.jpg','door',{left:0,top:100,width:1600,height:1200},1200,900],
  ['op-cables_1200x900.jpg','cables',{left:133,top:0,width:2133,height:1600},1200,900],
  ['op-topo_1600x1200.jpg','topo',{left:0,top:600,width:2400,height:1800},1600,1200],
  ['hero-desktop_2400x1350.jpg', 'tower', { left: 0, top: 126, width: 2400, height: 1350 }, 2400, 1350],
  ['hero-mobile_800x1000.jpg', 'tower', { left: 559, top: 0, width: 1282, height: 1602 }, 800, 1000],
  ['band-offerings_2400x600.jpg', 'typing', { left: 0, top: 700, width: 2400, height: 600 }, 2400, 600],
  ['band-gap_2400x600.jpg', 'hillside', { left: 0, top: 500, width: 2400, height: 600 }, 2400, 600],
  ['band-field_2400x600.jpg', 'craftsman', { left: 0, top: 760, width: 2400, height: 600 }, 2400, 600],
  ['card-leaders_1200x900.jpg', 'door', { left: 0, top: 100, width: 1600, height: 1200 }, 1200, 900],
  ['card-organizations_1200x900.jpg', 'volunteers', { left: 133, top: 0, width: 2133, height: 1600 }, 1200, 900],
  ['card-firms_1200x900.jpg', 'topo', { left: 0, top: 300, width: 2400, height: 1800 }, 1200, 900],
  ['method-drawers_800x600.jpg', 'drawers', { left: 133, top: 0, width: 2133, height: 1600 }, 800, 600],
  ['method-cables_800x600.jpg', 'cables', { left: 133, top: 0, width: 2133, height: 1600 }, 800, 600],
  ['method-folders_800x600.jpg', 'folders', { left: 0, top: 700, width: 1200, height: 900 }, 800, 600],
];

for (const [name, key, region, w, h] of jobs) {
  await sharp(path.join(srcDir, F[key]))
    .extract(region)
    .resize(w, h, { fit: 'fill' })
    .keepIccProfile()
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(out, name));
  console.log(name);
}
