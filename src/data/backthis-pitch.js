// Generic, brand-agnostic public pitch for the NZ documentary trip — written
// for a Kickstarter-style audience (individual backers) rather than a single
// brand sponsor. Shape matches surfrider-pitch.js, minus anything specific to
// a named sponsor.
const backThisPitch = {
  projectName: "The Defenders",
  dates: "February 2027 | 8–12 weeks",
  maroonBellesSourceUrl: "https://www.aspenpublicradio.org/2014-07-17/50-years-of-wilderness-the-maroon-belles",
  // Creator section's second bio paragraph (BackThisPitch.js), after the
  // shared aboutMe bio.
  grandmother: "My grandmother was one of the \"Maroon Belles,\" three women who fought to expand the Maroon Bells–Snowmass Wilderness Area in Aspen, Colorado, and won. A few years ago, a friend asked me what I'd do if I could do anything I wanted, and the answer was immediate: fight to give the wilderness a voice. This year, I left my job, invested in film equipment, and started working toward that dream.",
  // Mission section (BackThisPitch.js) is split into three labeled
  // subsections — Location, Vision, Goal — each pairing a short
  // "subtext" line (rendered in the title font) with a body paragraph.
  mission: {
    location: {
      subtext: "New Zealand",
      body: "Beginning in Auckland, I'll travel by van the length of New Zealand. Down the West Coast of the North Island and on through the South Island surfing, hiking, climbing, and playing outside while connecting with and volunteering for grassroots nonprofits fighting to protect the wilderness. I'll interview the people involved and film the surf, the nature, and the quiet work it takes to give those places a voice.",
    },
    vision: {
      subtext: "Recreation Driving Conservation",
      body: "The vision is bigger than one coastline: using outdoor recreation to highlight the people who fight to give wild places a voice, and the reasons they're doing it. Not another depressing conservation story, but one that leaves someone watching thinking: There are people out there doing it. I want to get involved. I want to do my part.",
    },
    motivation: {
      subtext: "To Inspire",
      body: "The messages around sustainability can leave us feeling helpless in the face of the environmental devastation happening across our planet. I want to highlight the people who are doing something about it and inspire others to realize they can make a difference too. Rather than focusing on depressing statistics and catastrophe, I want to spread hope and inspire action.",
    },
  },
  // Color Palette & Tone section's intro paragraph — moved out of the
  // Mission section since it's about visual style, not the trip itself.
  tone: {
    visualApproach: "The visual approach will be quiet and meditative: slow-motion surf and nature footage paired with honest, sit-down interviews with the people on the front lines of conservation.",
  },
  heroImage: require('../images/IMG_9535.JPG'),
  audience: {
    followers: "26K",
    platform: "Instagram",
    reach: "75K/mo",
  },
}

export default backThisPitch;
