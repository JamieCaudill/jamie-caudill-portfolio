// BackThisPitch.js //
// Forked from SurfriderPitch.js — same NZ trip story, but written for the
// general public (a Kickstarter-style audience) rather than a single named
// brand sponsor. No sponsor history/logos tied to one partner; the funding
// ask is framed as where backer support goes, not brand deliverables.

import './BackThisPitch.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import pitch from '../../data/backthis-pitch';
import aboutMe from '../../data/about-me';
import defenders from '../../data/defenders-data';
import ReadMore from '../ReadMore/ReadMore';

gsap.registerPlugin(ScrollTrigger);

const maroonBellesMarker = "Maroon Belles";
const maroonBellesIndex = pitch.grandmother.indexOf(maroonBellesMarker);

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

const partnershipPhotos = [
  { image: require('../../images/surfrider-photoshoot/DSC09118.jpg'), alt: "Surfrider Foundation photoshoot" },
  { image: require('../../images/surfrider-photoshoot/DSC09145.jpg'), alt: "Surfrider Foundation photoshoot" },
  { image: require('../../images/IMG_9538.JPG'), alt: "Surfers watching the sunset in the lineup" },
  { image: require('../../images/b6163236-e21e-4f98-bcfd-e9ad699cdd5d.JPG'), alt: "Surfrider Foundation photoshoot" },
  { image: require('../../images/DSC08821.jpg'), alt: "Surfrider Foundation photoshoot" },
]

const navLinks = [
  { label: "Watch", href: "#backthis-pitch-video" },
  { label: "Mission", href: "#backthis-pitch-mission" },
  { label: "About Me", href: "#backthis-pitch-creator" },
  { label: "The Campaign", href: "#backthis-pitch-ask" },
  { label: "Contact", href: "#backthis-pitch-join" },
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

const rewardTiers = [
  {
    amount: "$25",
    tier: "Supporter",
    perks: "Name on the film's online Film Supporters Wall.",
    availability: "Unlimited",
  },
  {
    amount: "$100",
    tier: "Van Crew",
    perks: "Private streaming link after the festival premiere; signed postcard from Aotearoa New Zealand.",
    availability: "Unlimited",
  },
  {
    amount: "$500",
    tier: "Guardian",
    perks: "Everything above; personal video thank-you from Jamie; invitation to a private virtual screening and live Q&A with Jamie.",
    availability: "Unlimited",
  },
  {
    amount: "$1,000",
    tier: "Producer's Circle",
    perks: "Everything above; Special Thanks credit in the film; signed limited-edition 8x10 expedition photograph.",
    availability: "10 available",
  },
  {
    amount: "$2,500",
    tier: "Associate Producer",
    perks: "Everything above; Associate Producer credit in the film; personal 1:1 video call with Jamie; exclusive behind-the-scenes photo collection.",
    availability: "3 available",
  },
  {
    amount: "$5,000",
    tier: "Executive Producer",
    perks: "Everything above; Executive Producer credit in the film; framed, signed limited-edition expedition photograph; special acknowledgment on the film's website and campaign page.",
    availability: "1 available",
  },
]

const BackThisPitch = () => {
  const [isMuted, setIsMuted] = useState(true);
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(false);
  const heroVideoRef = useRef(null);
  const aboutVideoRef = useRef(null);
  const missionVideoRef = useRef(null);

  useLayoutEffect(() => {
    // Mobile Safari/Chrome only honor autoplay if a video is actually muted
    // (as a DOM property, not just the JSX attribute) before play() is
    // attempted, and some mobile browsers ignore the autoPlay attribute
    // entirely on a video inserted by React — so set muted and call play()
    // ourselves as a fallback. play() can still reject (e.g. iOS Low Power
    // Mode), which is fine to swallow since there's no further fallback for that.
    [heroVideoRef, aboutVideoRef, missionVideoRef].forEach((ref) => {
      const video = ref.current;
      if (!video) return;
      video.muted = true;
      video.play().catch(() => {});
    })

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
      <header className="backthis-pitch__header">
        <a className="backthis-pitch__header-brand" href="#backthis-pitch-top">The Defenders</a>
        <nav className="backthis-pitch__header-links">
          {navLinks.map((link) => (
            <a className="backthis-pitch__header-link" href={link.href} key={link.label}>{link.label}</a>
          ))}
        </nav>
        <div className="backthis-pitch__header-actions">
          <a className="backthis-pitch__header-cta" href="#backthis-pitch-join">Join the Email List</a>
          <a className="backthis-pitch__donate-btn backthis-pitch__donate-btn--header" href="#backthis-pitch-donate">Donate</a>
        </div>
      </header>

      <div className="backthis-pitch__hero" id="backthis-pitch-top">
        <video
          ref={heroVideoRef}
          className="backthis-pitch__hero-video"
          src="/videos/120626-highlight-2.mp4"
          poster="/videos/120626-highlight-2-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          onPlaying={() => setIsHeroVideoPlaying(true)}
        />
        {!isHeroVideoPlaying && <div className="backthis-pitch__hero-spinner" />}
        <div className="backthis-pitch__hero-overlay" />
        <div className="backthis-pitch__hero-content">
          <p className="backthis-pitch__hero-kicker">A Documentary In The Making</p>
          <p className="backthis-pitch__hero-project">{pitch.projectName}</p>
          <h1 className="backthis-pitch__hero-title">Connecting the Places We Play with the People Who Protect Them</h1>
          <p className="backthis-pitch__hero-subtitle">
            Landing in Auckland and traveling by van the length of Aotearoa New Zealand, from the West Coast of the North Island through the South Island, {pitch.dates} — help me tell the story of the people fighting for our wilderness.
          </p>
          <a className="backthis-pitch__donate-btn backthis-pitch__donate-btn--hero" href="#backthis-pitch-donate">Donate Now</a>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__video backthis-pitch__section--dark" id="backthis-pitch-video">
        <p className="backthis-pitch__kicker">Watch the Pitch</p>
        <h2 className="backthis-pitch__title">The Story, In Five Minutes</h2>
        <div className="backthis-pitch__animate backthis-pitch__video-embed">
          <iframe
            src="https://www.youtube.com/embed/wniUaJQOU3A"
            title="The Defenders — Documentary Pitch"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__adventure backthis-pitch__section--light" id="backthis-pitch-mission">
        <div className="backthis-pitch__adventure-container">
          <div className="backthis-pitch__adventure-text">
            <h2 className="backthis-pitch__title backthis-pitch__mission-title">The Mission</h2>

            <div className="backthis-pitch__adventure-subsection">
              <p className="backthis-pitch__kicker">The Location</p>
              <p className="backthis-pitch__title backthis-pitch__mission-subtext">{pitch.mission.location.subtext}</p>
              <ReadMore collapsedHeight={100}>
                <p className="backthis-pitch__adventure-description">{pitch.mission.location.body}</p>
              </ReadMore>
            </div>

            <div className="backthis-pitch__adventure-subsection">
              <p className="backthis-pitch__kicker">The Vision</p>
              <p className="backthis-pitch__title backthis-pitch__mission-subtext">{pitch.mission.vision.subtext}</p>
              <ReadMore collapsedHeight={100}>
                <p className="backthis-pitch__adventure-description">{pitch.mission.vision.body}</p>
              </ReadMore>
            </div>

            <div className="backthis-pitch__adventure-subsection">
              <p className="backthis-pitch__kicker">The Goal</p>
              <p className="backthis-pitch__title backthis-pitch__mission-subtext">{pitch.mission.motivation.subtext}</p>
              <ReadMore collapsedHeight={100}>
                <p className="backthis-pitch__adventure-description">{pitch.mission.motivation.body}</p>
              </ReadMore>
            </div>
          </div>
          <div className="backthis-pitch__animate backthis-pitch__adventure-image">
            <video
              ref={missionVideoRef}
              src="/videos/new-zealand-road-trip-1080x1920-24fps-classic-outdoor-wyWjpO2.mp4"
              poster={require('../../images/new-zealand-map-poster.jpg')}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__defenders backthis-pitch__section--light" id="backthis-pitch-defenders">
        <p className="backthis-pitch__kicker">Meet the Defenders</p>
        <h2 className="backthis-pitch__title">The People On The Front Lines</h2>
        <p className="backthis-pitch__partnership-text">
          The heart of this film is the people giving the wilderness a voice.
          Here's who I'll be featuring along the way.
        </p>

        <div className="backthis-pitch__defenders-grid">
          {defenders.map((defender, index) => (
            <div
              className={`backthis-pitch__animate backthis-pitch__defender-card${
                defender.name === 'Coming Soon!' ? ' backthis-pitch__defender-card--placeholder' : ''
              }`}
              key={index}
            >
              <div className="backthis-pitch__defender-photo-wrap">
                <img className="backthis-pitch__defender-photo" src={defender.photo} alt={defender.name} />
                {defender.hoverPhoto && (
                  <img className="backthis-pitch__defender-photo backthis-pitch__defender-photo--hover" src={defender.hoverPhoto} alt={defender.name} />
                )}
              </div>
              <h3 className="backthis-pitch__defender-name">{defender.name}</h3>
              {defender.role && <p className="backthis-pitch__defender-role">{defender.role}</p>}
              {defender.bio && <p className="backthis-pitch__defender-bio">{defender.bio}</p>}
            </div>
          ))}
        </div>

        <p className="backthis-pitch__defenders-more">More coming soon.</p>
      </div>

      <div className="backthis-pitch__section backthis-pitch__about backthis-pitch__section--dark" id="backthis-pitch-creator">
        <div className="backthis-pitch__about-container">
          <div className="backthis-pitch__animate backthis-pitch__about-photo">
            <video
              ref={aboutVideoRef}
              src="/videos/120626-highlight.mp4"
              poster={require('../../images/australia-trip/paddle-out-smile.jpg')}
              autoPlay
              muted={isMuted}
              loop
              playsInline
            />
            <button
              type="button"
              className="backthis-pitch__about-mute-toggle"
              onClick={() => setIsMuted((muted) => !muted)}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
          </div>
          <div className="backthis-pitch__about-text">
            <p className="backthis-pitch__kicker">Creator</p>
            <h2 className="backthis-pitch__title">That's Me</h2>
            <ReadMore collapsedHeight={115}>
              <p className="backthis-pitch__about-bio">{aboutMe}</p>
              <p className="backthis-pitch__about-bio">
                {pitch.grandmother.slice(0, maroonBellesIndex)}
                <a href={pitch.maroonBellesSourceUrl} target="_blank" rel="noreferrer">{maroonBellesMarker}</a>
                {pitch.grandmother.slice(maroonBellesIndex + maroonBellesMarker.length)}
              </p>
            </ReadMore>
          </div>
        </div>

        <div className="backthis-pitch__subsection-divider" id="backthis-pitch-audience">
          <p className="backthis-pitch__kicker">Audience</p>
          <h2 className="backthis-pitch__title backthis-pitch__mission-subtext">Who's Watching</h2>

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
      </div>

      <div className="backthis-pitch__section backthis-pitch__tone backthis-pitch__section--light" id="backthis-pitch-tone">
        <h2 className="backthis-pitch__title">Color Palette &amp; Tone</h2>

        <div className="backthis-pitch__animate backthis-pitch__tone-intro">
          <p className="backthis-pitch__tone-intro-text">{pitch.tone.visualApproach}</p>
        </div>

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

      <div className="backthis-pitch__section backthis-pitch__partnership backthis-pitch__section--dark" id="backthis-pitch-track-record">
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
          <Swiper
            className="backthis-pitch__partnership-photos"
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
            {partnershipPhotos.map((photo, index) => (
              <SwiperSlide className="backthis-pitch__partnership-photo" key={index}>
                <img src={photo.image} alt={photo.alt} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <div className="backthis-pitch__section backthis-pitch__section--light" id="backthis-pitch-ask">
        <h2 className="backthis-pitch__title">Turn Inspiration Into Action</h2>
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

        <div className="backthis-pitch__animate backthis-pitch__donate" id="backthis-pitch-donate">
          <p className="backthis-pitch__donate-label">Donate via PayPal</p>
          <iframe
            className="backthis-pitch__donate-card"
            src="https://www.paypal.com/giving/campaigns?campaign_id=9XZJPF6JWSVYS"
            title="PayPal donate campaign card"
            frameBorder="0"
            width="382"
            height="400"
            scrolling="auto"
          ></iframe>
        </div>

        <h3 className="backthis-pitch__animate backthis-pitch__title backthis-pitch__rewards-title">Reward Tiers</h3>

        <div className="backthis-pitch__rewards">
          {rewardTiers.map((reward) => (
            <div className="backthis-pitch__animate backthis-pitch__reward-card" key={reward.tier}>
              <div className="backthis-pitch__reward-card-header">
                <span className="backthis-pitch__reward-amount">{reward.amount}</span>
                <span className="backthis-pitch__reward-tier">{reward.tier}</span>
              </div>
              <p className="backthis-pitch__reward-perks">{reward.perks}</p>
              <span className="backthis-pitch__reward-availability">{reward.availability}</span>
            </div>
          ))}
        </div>

        <p className="backthis-pitch__animate backthis-pitch__rewards-disclaimer">
          All film-access rewards are delivered after the festival premiere. Production
          credits recognize financial support and do not confer creative control or ownership.
        </p>
      </div>

      <div className="backthis-pitch__section backthis-pitch__section--dark" id="backthis-pitch-join">
        <div className="backthis-pitch__animate backthis-pitch__cta-content">
          <p className="backthis-pitch__kicker">Contact</p>
          <h2 className="backthis-pitch__title">Get In Touch</h2>
          <p className="backthis-pitch__cta-subtext">
            The campaign is live. If you believe in protecting the wild places that
            bring us together, I'd love to have you involved. Join the email list below to
            follow along as it happens, reach out to learn more, or help bring this
            vision to life.
          </p>
          <div className="backthis-pitch__cta-embed">
            <p className="backthis-pitch__cta-embed-title">Join the Email List</p>
            <iframe src="https://jamcaudill.substack.com/embed" width="480" height="320" style={{ border: '1px solid #EEE', background: 'white' }} frameBorder="0" scrolling="no" title="Join the email list"></iframe>
          </div>
          <div className="backthis-pitch__cta-links">
            <a className="backthis-pitch__cta-link" href="mailto:j.caudill7177@gmail.com">Email</a>
            <a className="backthis-pitch__cta-link" href="https://www.instagram.com/jam.caudill/" target="_blank" rel="noreferrer">Instagram</a>
            <a className="backthis-pitch__cta-link" href="https://substack.com/@jamcaudill" target="_blank" rel="noreferrer">Substack</a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default BackThisPitch;
