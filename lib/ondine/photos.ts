import type { PhotoSet } from "./types";

/**
 * The four Diamond Festival photos in /public/photos (WebP, from the shoot's DSC JPEGs).
 *   opening shot: banner-wide-3840.webp, 3840 × 1600 (the navy-saree banner, Topaz 2× upscale
 *     of the 1920 × 800 original; full-quality copies in /images/banner-upscaled)
 *   03 earring, 02 pendant, 04 ring: 2632 × 3504 portrait (DSC05158, DSC05209, DSC05318)
 * Coordinates are 0–1 fractions of each image, measured from the photos themselves.
 * If you swap in new photos, update these points so the camera lands on the jewel.
 */
export const PHOTOS: PhotoSet = {
  wide: {
    src: "/photos/banner-wide-3840.webp",
    subject: { x: 0.8, y: 0.4 },
    // Fill the whole screen height; the crop comes off the left (open sky), keeping the model whole.
    fit: "cover",
    frameX: 0.62,
    frameY: 0.5,
    points: [
      { x: 0.85, y: 0.34 }, // Minimals: drop earring & stud detail
      { x: 0.81, y: 0.49 }, // Bridal collection: layered diamond necklace
      { x: 0.69, y: 0.62 }, // Customization: bespoke haath phool & handcraft
    ],
  },
  closeups: [
    { src: "/photos/festival-03.webp", focus: { x: 0.567, y: 0.37 }, glint: { x: 0.565, y: 0.3 } },
    { src: "/photos/festival-02.webp", focus: { x: 0.52, y: 0.58 }, glint: { x: 0.54, y: 0.54 } },
    { src: "/photos/festival-04.webp", focus: { x: 0.382, y: 0.494 }, glint: { x: 0.37, y: 0.48 } },
  ],
};

export const photoUrls = (set: PhotoSet) => [set.wide.src, ...set.closeups.map((c) => c.src)];
