// BackThisPitch.js //
// Forked from SurfriderPitch.js — same NZ trip story, but written for the
// general public (a Kickstarter-style audience) rather than a single named
// brand sponsor. No sponsor history/logos tied to one partner; the funding
// ask is framed as where backer support goes, not brand deliverables.

import './BackThisPitch.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import pitch from '../../data/backthis-pitch';
import aboutMe from '../../data/about-me';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  { label: "Photographer", image: require('../../images/australia-trip/camera-in-hand.jpg') },
  { label: "Filmmaker", image: require('../../images/australia-trip/wave-crash-silhouette.jpg') },
  { label: "Adventurer", image: require('../../images/australia-trip/rock-climbing.jpg') },
  { label: "Outdoor Professional", image: require('../../images/australia-trip/powder-skiing.jpg') },
  { label: "Writer", image: require('../../images/australia-trip/writer-laptop.jpg') },
]

const tones = [
  { label: "Slow Mornings", image: require('../../images/australia-trip/journaling.jpg') },
  { label: "Surf", image: require('../../images/australia-trip/surf-carve.jpg') },
  { label: "Nature", image: require('../../images/DSC_0275.jpg') },
  { label: "Camp Life", image: require('../../images/australia-trip/campsite-setup.jpg') },
  { label: "Mindfulness", image: require('../../images/australia-trip/meditation.jpg') },
]

const palette = [
  { label: "Charcoal", hex: "#25272B" },
  { label: "Lagoon", hex: "#95C9BC" },
  { label: "Sky Blue", hex: "#B4CDDD" },
  { label: "Sandbar", hex: "#FEE0BA" },
  { label: "Sunset", hex: "#DB9967" },
  { label: "Coral", hex: "#CB603E" },
]

const fundingCategories = [
  {
    title: "Travel & Logistics",
    description: "Visas, airfare, gas, and permits for 8 to 12 weeks on the road.",
  },
  {
    title: "Gear & Production",
    description: "Camera and audio equipment, storage, and insurance for the shoot.",
  },
  {
    title: "Post-Production",
    description: "Editing, color, sound mixing, and festival submission fees.",
  },
]

const BackThisPitch = () => {

  useLayoutEffect(() => {
    gsap.fromTo(".backthis-pitch__hero-content", {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: .3,
      ease: "power2.out",
    })

    gsap.utils.toArray(".backthis-pitch__section").forEach((section) => {
      gsap.fromTo(section.querySelectorAll(".backthis-pitch__animate"), {
        y: 30,
        opacity: 0,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power1.out",
        stagger: {
          amount: 0.3,
        },
        scrollTrigger: {
          trigger: section,
          start: "top center",
        }
      })
    })
  }, [])

  return (
    <main className="backthis-pitch">
      <div className="backthis-pitch__hero" style={{ backgroundImage: `url(${pitch.heroImage})` }}>
        <div className="backthis-pitch__hero-overlay" />
        <div className="backthis-pitch__hero-content">
          <p className="backthis-pitch__hero-kicker">A Documentary In The Making</p>
          <p className="backthis-pitch__hero-project">{pitch.projectName}</p>
          <h1 className="backthis-pitch__hero-title">Connecting the Places We Play with the People Who Protect Them</h1>
          <p className="backthis-pitch__hero-subtitle">
            Landing in Auckland and working down the West Coast of New Zealand's North Island by van, {pitch.dates} — help me tell the story of the people fighting for our wilderness.
          </p>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__adventure backthis-pitch__section--light">
        <div className="backthis-pitch__adventure-container">
          <div className="backthis-pitch__adventure-text">
            <p className="backthis-pitch__kicker">The Mission</p>
            <h2 className="backthis-pitch__title">{pitch.destination}</h2>
            <p className="backthis-pitch__adventure-subtitle">{pitch.dates} — {pitch.storyAngle}</p>
            {pitch.story.map((paragraph, index) => {
              const marker = '"Maroon Belles"';
              const markerIndex = paragraph.indexOf(marker);
              if (markerIndex === -1) {
                return <p className="backthis-pitch__adventure-description" key={index}>{paragraph}</p>;
              }
              return (
                <p className="backthis-pitch__adventure-description" key={index}>
                  {paragraph.slice(0, markerIndex)}
                  <a href={pitch.maroonBellesSourceUrl} target="_blank" rel="noreferrer">{marker}</a>
                  {paragraph.slice(markerIndex + marker.length)}
                </p>
              );
            })}
            <ul className="backthis-pitch__adventure-list">
              {pitch.contentFormats.map((format) => (
                <li key={format}>{format}</li>
              ))}
            </ul>
          </div>
          <div className="backthis-pitch__animate backthis-pitch__adventure-image">
            <img src={require('../../images/IMG_9539.JPG')} alt="Surfer in the lineup" />
          </div>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__tone backthis-pitch__section--dark">
        <h2 className="backthis-pitch__title">Color Palette &amp; Tone</h2>

        <div className="backthis-pitch__tone-swatches">
          {palette.map((color) => (
            <div className="backthis-pitch__animate backthis-pitch__tone-swatch" key={color.label}>
              <span className="backthis-pitch__tone-swatch-color" style={{ backgroundColor: color.hex }} />
              <span className="backthis-pitch__tone-swatch-label">{color.label}</span>
            </div>
          ))}
        </div>

        <Swiper
          className="backthis-pitch__tone-tiles"
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={4}
          loop={true}
          navigation={true}
          autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            900: { slidesPerView: 4 },
          }}
        >
          {tones.map((tone) => (
            <SwiperSlide className="backthis-pitch__tone-tile" key={tone.label}>
              <img src={tone.image} alt={tone.label} />
              <span className="backthis-pitch__tone-tile-label">{tone.label}</span>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="backthis-pitch__section backthis-pitch__partnership backthis-pitch__section--light">
        <p className="backthis-pitch__kicker">Track Record</p>
        <h2 className="backthis-pitch__title">A Track Record Worth Building On</h2>
        <p className="backthis-pitch__partnership-text">
          I've already shown what honest, in-the-field storytelling can do with outdoor
          and conservation-minded partners — now I'm asking the people who've followed
          along to help take it further.
        </p>

        <div className="backthis-pitch__animate backthis-pitch__partnership-partners">
          <span className="backthis-pitch__partnership-partners-label">Past &amp; Current Collaborations</span>
          <div className="backthis-pitch__partnership-partners-logos">
            <img src={require('../../images/Outerknown-Logos-01.png')} alt="Outerknown" />
            <img src={require('../../images/SF-Horizontal-Logo_RGB_Black_crop_small.webp')} alt="Surfrider Foundation" />
            <img src={require('../../images/DSCC_20_logo_blue_SocMedia_website_circle-1.svg').default} alt="Deep Sea Conserve" />
          </div>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__about backthis-pitch__section--dark">
        <div className="backthis-pitch__about-container">
          <div className="backthis-pitch__animate backthis-pitch__about-photo">
            <img src={require('../../images/australia-trip/paddle-out-smile.jpg')} alt="Jamie Caudill" />
          </div>
          <div className="backthis-pitch__about-text">
            <p className="backthis-pitch__kicker">Creator</p>
            <h2 className="backthis-pitch__title">That's Me</h2>
            <p className="backthis-pitch__about-bio">{aboutMe}</p>
          </div>
        </div>

        <Swiper
          className="backthis-pitch__pillars"
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={4}
          loop={true}
          navigation={true}
          autoplay={{ delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            900: { slidesPerView: 4 },
          }}
        >
          {pillars.map((pillar) => (
            <SwiperSlide className="backthis-pitch__pillar" key={pillar.label}>
              <img src={pillar.image} alt={pillar.label} />
              <span className="backthis-pitch__pillar-label">{pillar.label}</span>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="backthis-pitch__section backthis-pitch__audience backthis-pitch__section--light">
        <p className="backthis-pitch__kicker">Audience</p>
        <h2 className="backthis-pitch__title">Who's Watching</h2>

        <div className="backthis-pitch__audience-stats">
          <div className="backthis-pitch__animate backthis-pitch__audience-stat">
            <span className="backthis-pitch__audience-stat-value">{pitch.audience.followers}</span>
            <span className="backthis-pitch__audience-stat-label">Followers</span>
          </div>
          <div className="backthis-pitch__animate backthis-pitch__audience-stat">
            <span className="backthis-pitch__audience-stat-value">{pitch.audience.platform}</span>
            <span className="backthis-pitch__audience-stat-label">Primary Platform</span>
          </div>
          <div className="backthis-pitch__animate backthis-pitch__audience-stat">
            <span className="backthis-pitch__audience-stat-value">{pitch.audience.reach}</span>
            <span className="backthis-pitch__audience-stat-label">Reach</span>
          </div>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__funding backthis-pitch__section--dark">
        <p className="backthis-pitch__kicker">The Ask</p>
        <h2 className="backthis-pitch__title">Where Your Support Goes</h2>
        <p className="backthis-pitch__partnership-text">
          This is a passion project, not a payday — every pledge goes directly toward
          making the trip and the film real, not toward profit.
        </p>

        <div className="backthis-pitch__partnership-asks">
          {fundingCategories.map((item) => (
            <div className="backthis-pitch__animate backthis-pitch__partnership-ask" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__cta backthis-pitch__section--light">
        <div className="backthis-pitch__animate backthis-pitch__cta-content">
          <p className="backthis-pitch__kicker">Let's Go</p>
          <h2 className="backthis-pitch__title">Help Make This Real</h2>
          <p className="backthis-pitch__cta-subtext">
            The campaign is launching soon — reach out and I'll make sure you're
            first to know, or back the project directly today.
          </p>
          <div className="backthis-pitch__cta-links">
            <a className="backthis-pitch__cta-link" href="mailto:j.caudill7177@gmail.com">Email</a>
            <a className="backthis-pitch__cta-link" href="https://www.instagram.com/jam.caudill/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default BackThisPitch;
