import type { Project } from "./types";
import moreThanHumanSequence from "./images/a-more-than-human-opera/sequence.jpg";
import pedagogyArch from "./images/pedagogy-of-the-affect/pedagogy-6.jpg";
import pedagogySculpture from "./images/pedagogy-of-the-affect/pedagogy-3.jpg";
import pedagogyHallway from "./images/pedagogy-of-the-affect/pedagogy-hallway.jpg";
import pedagogyColumns from "./images/pedagogy-of-the-affect/pedagogy-columns.jpg";
import actionLead from "./images/action-is-overtaken/escena-11-a-17-14.jpg";
import actionLake from "./images/action-is-overtaken/escena-11-a-17-9.jpg";
import actionHouse from "./images/action-is-overtaken/escena-2-a-10-2.jpg";
import divasStage from "./images/divas/pict1186.jpg";
import divasFabric from "./images/divas/pict1159.jpg";
import elektraLead from "./images/elektra/elektra-3.jpg";
import elektraDoorway from "./images/elektra/elektra-5.jpg";
import elektraStage from "./images/elektra/elektra-1.jpg";
import misterLead from "./images/mister-the-earrings/1g4a7052.jpg";
import misterLipstick from "./images/mister-the-earrings/img-1268.jpg";
import misterAudience from "./images/mister-the-earrings/1g4a7117.jpg";
import pamBerryLead from "./images/pam-berry/pam-berry-25.jpg";
import pamBerryDuo from "./images/pam-berry/cv-pbe-052.jpg";
import pamBerryBall from "./images/pam-berry/cv-pbe-107.jpg";
import pamBerrySphere from "./images/pam-berry/cv-pbe-041.jpg";

// Texts validated by Nícola (7 Nov); roles and credits updated with her answers (11 Nov).
// Images added on 13 Nov (Action is Overtaken, Pam Berry, Mister, Divas), 23 Nov (Elektra) and 30 Nov (Pedagogy of the Affect).
// Mister description by Nícola (17 Nov).
// 18 Nov: work titles in _italics_; enumerations moved to lists (same wording, newest first).
// 27 Nov: Pam Berry credits, Pedagogy years and the Action is Overtaken teaser from Nícola.
// 2 Dec: A More-than-Human Opera lead image replaced by the sequence Nícola chose (wide layout);
// Action is Overtaken videos moved to her Vimeo account, Prelude added. Listening Southward stays without image.
// 11 Dec (Nícola's WhatsApp notes of 7 Dec): Kone Foundation grant on Listening Southward; Mister seated photo
// replaced by her new one; Divas lead photo removed at her request (two replacements to come); red-sphere
// photo moved from About to the Pam Berry gallery.
// 11 Dec: two new Pedagogy photos; Divas lead = stage photo (Gabriel's choice).
export const projects: Project[] = [
  {
    slug: "a-more-than-human-opera",
    title: "A More-than-Human Opera",
    years: "2025",
    role: "Director, Performer, Playwright",
    description:
      "_A More-than-Human Opera_ is an immersive, practice-as-research project that reconceives opera as a more-than-human assemblage in which voice, audience, technology, and environment are co-constitutive agents. Through AI-mediated vocal processing, immersive staging, and participatory dramaturgies, the work interrogates how binary operatic norms are materially produced and how they might be destabilised through trans* vocal embodiment and technological non-recognition.",
    // Sequence chosen by Nícola (2 Dec): her handwritten title above three rehearsal stills.
    // Panoramic (about 3.6:1), so it uses the wide layout instead of the 3:2 frame that would crop it.
    leadImage: {
      src: moreThanHumanSequence,
      alt: "The title “A More-than-Human Opera” handwritten in white on black, above three black-and-white stills of a performer moving around a piano bench in a mirrored rehearsal studio",
    },
    leadLayout: "wide",
    gallery: [],
    videos: [],
    // Stills from a rehearsal video Nícola filmed herself (confirmed 2 Dec).
    credits: "Rehearsal stills: Nícola Vilander-Gajardo",
    // black-and-white stills
    accent: null,
  },
  {
    slug: "listening-southward",
    title: "Listening Southward / Kaksi etelää",
    years: "2026 – ongoing",
    role: "Performer, Creative Director, Author",
    description:
      "_Listening Southward / Kaksi etelää_ opens a line of enquiry grounded in more-than-human thinking and biosociocultural justice: opera as a sensory method for listening to human–microbial relations between Patagonia and Finland. Its first paper, co-authored with Claudia Matus, was presented at the CSSM 2026 Conference (University of Helsinki).",
    // Kone Foundation grant 2026 (one year), Nícola main applicant:
    // https://koneensaatio.fi/en/grants-and-residencies/listening-southward-holobiont-opera-and-wounded-water-2/
    lists: [
      {
        label: "Supported by",
        items: ["Kone Foundation, Finland (2026)"],
      },
    ],
    leadImage: null,
    gallery: [],
    videos: [],
    // Published without images (30 Nov): the photo by Adriana García Picasso never arrived.
    // Credit to restore with it: "Photos: Adriana García Picasso".
    credits: null,
    // no photo yet
    accent: null,
  },
  {
    slug: "mister-the-earrings",
    title: "Mister, the earrings look too good on you",
    years: "2023 – ongoing",
    role: "Performer, Creative Director, Author",
    description:
      "A hybrid lecture-performance on the social gender transition of a Drama teacher in an elite Chilean-British school – the first publicly transgender teacher to undergo a transition within Chile’s school system – as a site to examine how the Binary Gender Norm materialises and circulates in educational spaces. Through scenic realisation, spatial reconfigurations and audience participation that evoke the dynamics of the classroom, it stages a collective inquiry into transition as a shared, affective process of becoming.",
    lists: [
      {
        label: "Presented at",
        items: [
          "Performance Studies Network Conference (Guildhall School, London, 2025)",
          "6th Interdisciplinary Research in Education Congress (PUC Chile, Santiago, 2024)",
          "SIEF Congress (Brno, 2023)",
        ],
      },
    ],
    leadImage: {
      src: misterLead,
      alt: "Black-and-white photo of a performer raising both hands above the head beside a grand piano",
    },
    gallery: [
      {
        // New photo from Nícola (7 Dec), replaces the seated one she asked to remove.
        src: misterLipstick,
        alt: "Seated on a chair, a performer in black puts on red lipstick, holding up a phone as a mirror, under a projected stage direction in Spanish",
        // Portrait photo in a 4:3 frame: keep the face and hands.
        position: "50% 45%",
      },
      {
        src: misterAudience,
        alt: "A performer in a long black dress addresses an audience seated in the foreground, with a piano and a screen behind",
      },
    ],
    videos: [],
    credits: "Photos: Guildhall School",
    // black-and-white photos
    accent: null,
  },
  {
    slug: "action-is-overtaken",
    title: "Action is Overtaken",
    years: "2020 – ongoing",
    role: "Director & Playwright",
    description:
      "A performative film and site-specific project set in the director’s homeland in southern Chile, a territory marked by the entangled histories of the Mapuche people, German colonisation, and ecological collapse. After a devastating fire engulfs the hills of Santiago, a group of artists seeks refuge in an ancestral wooden house built in 1917. The architecture begins to act: objects, wind, and rain take over the dramaturgy, leading the ensemble into the surrounding forests where new, more-than-human bodies emerge.",
    leadImage: {
      src: actionLead,
      alt: "Three performers in white and black lie entangled on the forest floor",
    },
    gallery: [
      {
        src: actionLake,
        alt: "Three figures stand facing a lake, with forested mountains and low clouds beyond",
      },
      {
        src: actionHouse,
        alt: "A figure at the foot of a wooden staircase, backlit by a tall window",
      },
    ],
    // Both from Nícola's Vimeo account (2 Dec), which she keeps up to date.
    videos: [
      { title: "Action is Overtaken – Teaser (2024)", provider: "vimeo", id: "1044711204" },
      {
        title: "Action is Overtaken – Prelude, work sample (2021). Music: Wagner, Tristan und Isolde, Act I",
        provider: "vimeo",
        id: "1251780576",
      },
    ],
    credits: "Still frames from ‘Action is Overtaken’, dir. Nícola Vilander-Gajardo (2021)",
    // forest green of the lead still (#4b5f28)
    accent: "#81a63f",
  },
  {
    slug: "pam-berry",
    title: "Pam Berry",
    years: "2022 – 2025",
    role: "Performer",
    description:
      "A musical-theatrical piece written by Rae del Cerro on lesbian love and solitude in Chile. Directed by Ana Luz Ormazábal, the work fuses opera, metal, and reggaeton in a soundscape of passion, liberation, and rage. Nícola performs a lesbian nun trapped in a convent and a wounded circus lion, embodying queer persistence through song and complex vocal constructions. Winner of the XX Muestra Nacional de Dramaturgia (2022).",
    leadImage: {
      src: pamBerryLead,
      alt: "Two performers on a dark stage: one crouches in a cold spotlight, the other, veiled and in a long coat, raises both arms in red light",
    },
    gallery: [
      {
        src: pamBerryDuo,
        alt: "Two performers sit on the stage floor, one in a nun’s habit, under warm light",
      },
      {
        src: pamBerryBall,
        alt: "A performer leans against a large red ball on stage, lit in red and blue",
      },
      {
        // Moved here from About (Operatic & Vocal Practice) at Nícola's request (7 Dec).
        src: pamBerrySphere,
        alt: "A performer in a dark coat sits on a red ball, one hand raised, in front of a giant red circle on stage",
      },
    ],
    videos: [],
    // Nícola (27 Nov): Pam Berry photographer is Cristián Villanueva. Assumed: the CV_PBe files are his
    // and pam_berry-25/45 come from the 2022 Muestra (to confirm with her).
    credits: "Photos: Muestra Nacional de Dramaturgia (2022), Cristián Villanueva (@agradablesujeto, 2024)",
    // red of the stage light (#800512)
    accent: "#f96c7b",
  },
  {
    slug: "pedagogy-of-the-affect",
    title: "Pedagogy of the Affect",
    years: "2021 – 2025",
    role: "Theatre Education & Creativity",
    description:
      "As Senior School Drama Teacher at The Grange School Chile (Cambridge IGCSE & A-Level Drama), Nícola led bilingual performance education grounded in embodiment and affect theory. Her _Pedagogy of the Affect_ reconsiders more-than-human encounters within the classroom: how atmosphere, emotion, and voice co-shape collective learning.",
    lists: [
      {
        label: "Student productions directed and mentored",
        items: [
          "_A Midsummer Night’s Dream_ (2025)",
          "_The Bald Soprano_ (2024)",
          "_The Just Assassins_ (2024)",
          "_Angels in America_ (2024)",
          "_Tragic_ (2023)",
        ],
      },
    ],
    leadImage: {
      src: pedagogyArch,
      alt: "Two performers in the arch of a school cloister: one stretches an arm up along the arch, the other lies back on the ledge with legs raised against the wall",
    },
    gallery: [
      {
        src: pedagogySculpture,
        alt: "A young performer looks up through a bronze sculpture of standing figures, in a sunlit courtyard",
      },
      // Two of the three photos Nícola added on 7 Dec (the third, a blurred figure by a pond, left out).
      {
        src: pedagogyHallway,
        alt: "Two students in a long tiled school corridor: one crouches and looks back, the other runs away towards the light",
      },
      {
        src: pedagogyColumns,
        alt: "A student leans sideways against a white column, one arm stretched up along it, while another arm reaches round the next column",
      },
    ],
    videos: [],
    credits: "Photos: Vicente Fernández & The Grange School",
    // warm ochre of the sunlit courtyard (#7d5a40)
    accent: "#c59067",
  },
  {
    slug: "divas",
    title: "Divas",
    years: "2018 – 2019",
    role: "Director, Performer, Playwright",
    description:
      "_Divas_ was a 50-minute, 360° immersive, experimental theatre work critically examining representations of women and gender within the operatic canon. Structured as a fictional television interview with three retired opera divas from the 1980s, the piece generated _Dead Divas_, a speculative “new opera” that dismantled and recomposed _La Traviata_, _Carmen_, and _Madama Butterfly_. Vocal excess, instability, repetition, and breakdown were treated as material forces rather than expressive effects.",
    // Former lead photo removed at Nícola's request (7 Dec); she let Gabriel pick the new lead
    // among the two remaining photos (11 Dec): the stage photo, readable at large size.
    leadImage: {
      src: divasStage,
      alt: "Black-and-white photo of performers in light clothing reaching out on a dark stage",
      // Portrait photo in a 3:2 frame: keep the two performers at the back and the head of the one in front.
      position: "50% 40%",
    },
    gallery: [
      {
        src: divasFabric,
        alt: "Black-and-white photo of a figure lying on creased fabric, partly in shadow",
      },
    ],
    videos: [],
    credits: "Photos: Eduardo Vial Paúl (2019)",
    // black-and-white photos
    accent: null,
  },
  {
    slug: "elektra",
    title: "Elektra",
    years: "2017",
    role: "Director & Playwright",
    description:
      "_Elektra_ was a bilingual (German–Spanish), immersive reworking of Hugo von Hofmannsthal’s text created with an all-women cast in resonance with the Chilean feminist uprising. All performers were trained to embody the same roles—often simultaneously—merging contemporary dance practices with the foundations of lyric voice. The work incorporated live sound mixing and video projection as active dramaturgical agents.",
    leadImage: {
      src: elektraLead,
      alt: "A barefoot performer in a long black dress stands at centre stage with both hands over the face, between two metal scaffold towers, as blurred figures move around",
    },
    gallery: [
      {
        src: elektraDoorway,
        alt: "A performer in a dark blue dress steps out of a lit doorway, one hand at the chin, watched by performers standing in the shadows",
      },
      {
        src: elektraStage,
        alt: "Wide view of a dark stage: two metal scaffold towers frame a lit doorway where a group of performers is gathered on a staircase",
      },
    ],
    videos: [],
    credits: "Photos: Juan Ramírez Jardua",
    // cold blue of the stage light and the dress in the doorway photo (#394f5d)
    accent: "#6ba2c7",
  },
];