// "Meet the Defenders" section (BackThisPitch.js) — the conservationists being
// featured in the documentary. Only Phil McCabe is confirmed so far; the rest
// are placeholder slots sharing a generic photo until each person is lined up.
import placeholderPhoto from '../images/defender-placeholder.png';
import philSurfing from '../images/defenders/phil/phil-surfing.jpeg';
import philPortrait from '../images/defenders/phil/phil-portrait.png';
import kaylaSnorkeling from '../images/defenders/kayla/kayla-snorkeling.jpeg';
import kaylaEducation from '../images/defenders/kayla/kayla-education.jpeg';

const defenders = [
  {
    name: "Phil McCabe",
    role: "Ocean activist & Advocate",
    bio: "An avid surfer, family man and defender of nature based in Raglan, Aotearoa New Zealand, Phil has been at the front lines in the fight against seabed mining at home and across the Pacific highlighting the threat it poses to the ocean we love and love to play in.",
    photo: philSurfing,
    hoverPhoto: philPortrait,
  },
  {
    name: "Kayla Keyes",
    role: "Lead Instructor, Wildlands Studies",
    bio: "Kayla is a marine ecologist, freediver, artist, and breathwork facilitator committed to helping our oceans through community service, education, creativity and mindfulness.",
    photo: kaylaSnorkeling,
    hoverPhoto: kaylaEducation,
  },
  { name: "Coming Soon!", photo: placeholderPhoto },
  { name: "Coming Soon!", photo: placeholderPhoto },
  { name: "Coming Soon!", photo: placeholderPhoto },
];

export default defenders;
