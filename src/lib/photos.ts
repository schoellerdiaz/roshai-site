// Approved brand photos, cropped from Google Drive: ROSHAI > ROSHAI Visual Resources >
// 04 Express edits. Crops are produced by scripts/crop-photos.mjs. Alt text describes
// only what each image shows.
import type { ImageMetadata } from 'astro';
import heroDesktop from '../assets/photos/hero-desktop_2400x1350.jpg';
import heroMobile from '../assets/photos/hero-mobile_800x1000.jpg';
import bandOfferings from '../assets/photos/band-offerings_2400x600.jpg';
import bandGap from '../assets/photos/band-gap_2400x600.jpg';
import bandField from '../assets/photos/band-field_2400x600.jpg';
import cardLeaders from '../assets/photos/card-leaders_1200x900.jpg';
import cardOrganizations from '../assets/photos/card-organizations_1200x900.jpg';
import cardFirms from '../assets/photos/card-firms_1200x900.jpg';
import methodDrawers from '../assets/photos/method-drawers_800x600.jpg';
import methodCables from '../assets/photos/method-cables_800x600.jpg';
import methodFolders from '../assets/photos/method-folders_800x600.jpg';

export const photos = {
  hero: {
    src: heroDesktop,
    mobile: heroMobile,
    alt: 'Night view of an apartment tower facade, a grid of balconies with some windows lit.',
  },
  gap: { src: bandGap, alt: 'A dense hillside neighborhood of brick and concrete houses, seen past overhead wires.' },
  offerings: { src: bandOfferings, alt: 'Close view of a hand typing on a computer keyboard.' },
  field: { src: bandField, alt: 'A person in a denim shirt holds a tablet with both hands in a workshop.' },
  paths: {
    organizations: {
      src: cardOrganizations,
      alt: 'Volunteers in reflective vests hand out water and blankets to people resting on cots in a shelter room.',
    },
    leaders: { src: cardLeaders, alt: 'An open door at the top of a short flight of steps, with bright light beyond it.' },
    firms: { src: cardFirms, alt: 'Topographic contour lines drawn on a plain ground.' },
  } as Record<string, { src: ImageMetadata; alt: string }>,
  method: [
    { src: methodDrawers, alt: 'A wall of wooden archive drawers, several pulled partly open.' },
    { src: methodCables, alt: 'A tangle of cables on a utility pole beneath a fluorescent light.' },
    { src: methodFolders, alt: 'Close view of archive folder tabs standing in a drawer.' },
  ],
};
