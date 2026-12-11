// Slot mapping and alt text for the brand photos. Sources: Google Drive, ROSHAI >
// ROSHAI Visual Resources > 04 Express edits. Crops made by scripts/crop-photos.mjs
// (crop and resize only). Landing photos sit inside the box they illustrate;
// documentary field photos (gap band) belong on deep pages such as /about.
import type { ImageMetadata } from 'astro';
import heroDesktop from '../assets/photos/hero-desktop_2400x1350.jpg';
import heroMobile from '../assets/photos/hero-mobile_800x1000.jpg';
import bandGap from '../assets/photos/band-gap_2400x600.jpg';
import offerVolunteers from '../assets/photos/offer-volunteers_1200x675.jpg';
import offerVidigal from '../assets/photos/offer-vidigal_1200x675.jpg';
import cardRecords from '../assets/photos/card-records_1200x800.jpg';
import topo from '../assets/photos/topo_1600x1600.jpg';

type Img = { src: ImageMetadata; alt: string };

export const photos = {
  hero: {
    src: heroDesktop,
    mobile: heroMobile,
    alt: 'Night view of an apartment tower facade, a grid of balconies with some windows lit.',
  },
  gap: { src: bandGap, alt: 'A dense hillside neighborhood of brick and concrete houses, seen past overhead wires.' } as Img,
  offers: {
    'organizations-a': {
      src: offerVolunteers,
      alt: 'Volunteers in reflective vests hand out water and blankets to people resting on cots in a shelter room.',
    },
    'organizations-b': {
      src: offerVidigal,
      alt: 'A hillside neighborhood of densely built brick houses rising above a row of apartment buildings.',
    },
    'leaders-a': { src: cardRecords, alt: 'Rows of archive folders with handwritten tabs, seen close up.' },
  } as Record<string, Img>,
  // Background wash only (10% opacity), never framed. alt is empty on purpose.
  topo: { src: topo, alt: '' } as Img,
};
