import type { Site } from "./types";
import heroImage from "./images/mister-the-earrings/mister-1.jpg";

// Name confirmed by Nícola (11 Nov): "Vilander-Gajardo", with hyphen.
// Hero roles and their order confirmed by Nícola (17 Nov).
// Hero portrait "Mister 1" chosen by Nícola (27 Nov). It comes from the Mister photos (credited to
// Guildhall School in that project), so no separate caption in the hero.
export const site: Site = {
  // TODO: switch to the custom domain once it is bought and connected (2 Dec).
  url: "https://nicola-vilander-portfolio.vercel.app",
  name: "Nícola Vilander-Gajardo",
  fullName: "Nícola Iris Vilander-Gajardo",
  roles: [
    "Transdisciplinary Artist, Actress, Director & Researcher",
    "PhD student in Drama, Theatre and Production Arts",
  ],
  heroImage: {
    src: heroImage,
    alt: "Black-and-white portrait of Nícola Vilander-Gajardo seated in front of a grand piano, head tilted and resting on her hands",
    // Full-screen hero (direction B): the face is in the lower part of the photo and the name
    // sits over the dark curtain above it, so the crop favours the bottom of the photo.
    position: "55% 88%",
  },
  email: "nicola.vilander@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/nicolavilander",
};