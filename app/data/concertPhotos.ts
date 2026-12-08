export type ConcertPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const wide = { width: 2400, height: 1350 };

export const enlightenmentGalleryPhotos: ConcertPhoto[] = [
  {
    src: "/images/enlightenment-2026/final-bow.jpg",
    alt: "Chromas Ensemble standing for applause at the end of the concert",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/hall-from-audience.jpg",
    alt: "The audience watching Chromas Ensemble open In Search of Enlightenment in Cary Hall",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/full-hall.jpg",
    alt: "Chromas Ensemble performing In Search of Enlightenment to a full audience in Cary Hall",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/conductor-cellos.jpg",
    alt: "Lucas Amory conducting the Chromas cello section",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/backstage-candid.jpg",
    alt: "Lucas Amory sharing a laugh with a cellist between pieces",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/sinfonia-concertante.jpg",
    alt: "Christina Nam, violin, and Andy Park, viola, performing Mozart's Sinfonia Concertante",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/conductor-soloists.jpg",
    alt: "Lucas Amory conducting as Christina Nam and Andy Park play the Sinfonia Concertante",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/hall-wide.jpg",
    alt: "Wide view of the orchestra, soloists, and audience during the Sinfonia Concertante",
    ...wide,
  },
  {
    src: "/images/enlightenment-2026/soloists-portrait.jpg",
    alt: "Soloists and orchestra sharing a moment on stage during the Sinfonia Concertante",
    width: 1500,
    height: 2000,
  },
  {
    src: "/images/enlightenment-2026/soloists-from-audience.jpg",
    alt: "Christina Nam and Andy Park performing, seen from the audience",
    ...wide,
  },
];

export const enlightenmentCarouselPhotos: ConcertPhoto[] = [
  {
    src: "/images/enlightenment-2026/full-hall.jpg",
    alt: "Chromas Ensemble performing In Search of Enlightenment to a full audience in Cary Hall",
    width: 2400,
    height: 1350,
  },
  {
    src: "/images/enlightenment-2026/sinfonia-concertante.jpg",
    alt: "Christina Nam, violin, and Andy Park, viola, performing Mozart's Sinfonia Concertante",
    width: 2400,
    height: 1350,
  },
  {
    src: "/images/enlightenment-2026/conductor-cellos.jpg",
    alt: "Lucas Amory conducting the Chromas cello section",
    width: 2400,
    height: 1350,
  },
  {
    src: "/images/enlightenment-2026/soloists-portrait.jpg",
    alt: "Soloists and orchestra sharing a moment on stage during the Sinfonia Concertante",
    width: 1500,
    height: 2000,
  },
];
