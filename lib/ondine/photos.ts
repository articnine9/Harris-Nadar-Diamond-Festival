import type { PhotoSet } from "./types";

/**
 * The four Diamond Festival photos in /public/photos (WebP, from the shoot's DSC JPEGs).
 *   opening shot: banner-wide-3840.webp, 3840 × 1600 (the navy-saree banner, Topaz 2× upscale
 *     of the 1920 × 800 original; full-quality copies in /images/banner-upscaled)
 *   close-ups, 3840 × 1600 (2.4:1) from the festival shoots, used by the scroll story and the drawers:
 *     03 earring (Minimals garden shoot 7.jpeg), 02 choker (DSC05348), 04 ring (DSC06863)
 *     (7.jpeg and DSC06863 are 2632 px wide, so their close-ups are enlarged to 3840)
 *   collection cards, 1000 × 1250 (4:5): card-03 (7.jpeg), card-02 (DSC05348), card-04 (DSC06863)
 *   Keep each jewel left of centre in the close-ups: on desktop the product drawer covers the right ~46%.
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
    // Minimals: pink drop earring
    { src: "/photos/festival-03.webp", card: "/photos/card-03.webp", focus: { x: 0.613, y: 0.54 }, glint: { x: 0.613, y: 0.51 } },
    // Bridal: gold-and-diamond floral choker, emerald centre stone
    { src: "/photos/festival-02.webp", card: "/photos/card-02.webp", focus: { x: 0.505, y: 0.53 }, glint: { x: 0.505, y: 0.47 } },
    // Customization: pink-and-diamond ring
    { src: "/photos/festival-04.webp", card: "/photos/card-04.webp", focus: { x: 0.53, y: 0.47 }, glint: { x: 0.53, y: 0.43 } },
  ],
};

export const photoUrls = (set: PhotoSet) => [set.wide.src, ...set.closeups.map((c) => c.src)];
