import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, MapPin, Menu, MessageCircle, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import campPhoto from "@/assets/safarama-camp.webp.asset.json";
import friendsPhoto from "@/assets/safarama-friends.webp.asset.json";
import heroPhoto from "@/assets/safarama-hero.webp.asset.json";
import trekPhoto from "@/assets/safarama-trek.webp.asset.json";
import wordmark from "@/assets/safarama-wordmark.webp.asset.json";

type ExperienceFilter = "All" | "Adventure" | "Nature" | "Culture" | "Community";

const filters: ExperienceFilter[] = ["All", "Adventure", "Nature", "Culture", "Community"];

const experiences: Array<{
  title: string;
  summary: string;
  category: Exclude<ExperienceFilter, "All">;
  image: string;
  alt: string;
  number: string;
}> = [
  {
    title: "Adventure & trekking",
    summary: "Find your feet on a trail that takes you somewhere new.",
    category: "Adventure",
    image: trekPhoto.url,
    alt: "Two trekkers making their way toward a dramatic mountain range.",
    number: "01",
  },
  {
    title: "Camping & outdoors",
    summary: "Trade the group chat for a campfire and a sky full of stars.",
    category: "Nature",
    image: campPhoto.url,
    alt: "A tent and a campfire beneath a star-filled night sky.",
    number: "02",
  },
  {
    title: "Sports & a little thrill",
    summary: "Try the thing that makes your heart beat a little faster.",
    category: "Adventure",
    image: heroPhoto.url,
    alt: "Sunlit mountain peaks and a green valley waiting to be explored.",
    number: "03",
  },
  {
    title: "Local culture & discovery",
    summary: "Go beyond the checklist. Follow the food, places and people.",
    category: "Culture",
    image: friendsPhoto.url,
    alt: "Friends laughing together outside on a bright afternoon.",
    number: "04",
  },
  {
    title: "Offbeat exploration",
    summary: "Take the quieter road and see where it leads.",
    category: "Nature",
    image: heroPhoto.url,
    alt: "A wide, forested mountain valley framed by snow-capped peaks.",
    number: "05",
  },
  {
    title: "Community & group travel",
    summary: "Show up on your own. Leave with stories you share.",
    category: "Community",
    image: friendsPhoto.url,
    alt: "A group of friends sharing a carefree moment outdoors.",
    number: "06",
  },
];

const travelStyles = [
  {
    id: "adventure",
    name: "The Adventure Seeker",
    line: "Give me mountains, trekking trails, challenges and adrenaline!",
    match: "Start with a mountain trail or a weekend trek. The good stories are usually uphill.",
    icon: "01",
  },
  {
    id: "nature",
    name: "The Nature Lover",
    line: "Take me somewhere peaceful, surrounded by beautiful landscapes.",
    match: "A night outdoors is your kind of reset: fresh air, slow mornings and room to breathe.",
    icon: "02",
  },
  {
    id: "culture",
    name: "The Culture Explorer",
    line: "I want to discover local places, food, traditions and communities.",
    match: "Follow the local way of life. Look for an offbeat stay with food, stories and new perspectives.",
    icon: "03",
  },
  {
    id: "social",
    name: "The Social Traveller",
    line: "New people, shared adventures and friendships along the way.",
    match: "A small-group departure is a good place to begin. Come solo; find your people as you go.",
    icon: "04",
  },
  {
    id: "spontaneous",
    name: "The Spontaneous Explorer",
    line: "Surprise me! I'm always ready to try something different.",
    match: "Choose an offbeat weekend and leave a little room for the unexpected.",
    icon: "05",
  },
];

const values = [
  ["01", "Experiences come first", "The best part is what happens along the way."],
  ["02", "Travel brings people together", "You can start with strangers and leave with your people."],
  ["03", "Discover beyond the usual", "Find the stories beyond the familiar tourist checklist."],
  ["04", "There’s a trip for your kind of curious", "From first trek to slow weekend, every pace belongs."],
  ["05", "Thoughtfully planned journeys", "Good details make more room for the moments that matter."],
];

const safaramaWhatsAppNumber = "917240270252";
const makeWhatsAppUrl = (message: string) =>
  `https://wa.me/${safaramaWhatsAppNumber}?text=${encodeURIComponent(message)}`;
const whatsappUrl = makeWhatsAppUrl("Hi Safarama, I have a question about your trips.");

const floatingWhatsAppActions = [
  {
    label: "Explore available trips",
    source: "floating_contact_explore_trips",
    message:
      "Hey Safarama! I'm interested in exploring your upcoming trips. Could you share the details?",
  },
  {
    label: "Ask about a booking",
    source: "floating_contact_booking_question",
    message:
      "Hey Safarama! I'm interested in booking a trip. Could you help me with the available options and next steps?",
  },
  {
    label: "Talk to our team",
    source: "floating_contact_talk_to_team",
    message:
      "Hey Safarama! I'd like to speak with your team about planning my next adventure. Could someone help me?",
  },
];

function recordWhatsAppEnquiry(source: string) {
  if (typeof window === "undefined") return;

  const analyticsWindow = window as Window & {
    Cookiebot?: { consent?: { statistics?: boolean } };
    __safaramaAnalyticsConsent?: boolean;
    dataLayer?: Array<Record<string, string>>;
  };
  const analyticsConsentGranted =
    analyticsWindow.Cookiebot?.consent?.statistics === true ||
    analyticsWindow.__safaramaAnalyticsConsent === true;

  if (!analyticsConsentGranted || !analyticsWindow.dataLayer) return;

  analyticsWindow.dataLayer.push({
    event: "safarama_whatsapp_click",
    enquiry_source: source,
  });
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path d="M20.52 3.48A11.91 11.91 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L.05 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.57 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.16-3.44-8.42ZM12.06 21.76c-1.78 0-3.52-.48-5.03-1.4l-.36-.21-3.74.98 1-3.65-.24-.37a9.82 9.82 0 0 1-1.51-5.2c0-5.43 4.43-9.86 9.88-9.86 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.44-4.43 9.87-9.88 9.87Zm5.42-7.38c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.48-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.24-.59-.49-.51-.68-.52-.17-.01-.37-.01-.57-.01s-.52.08-.8.37c-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.78-.73 2.03-1.44.25-.71.25-1.32.17-1.44-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const faqItems = [
  {
    question: "Can I join a trip on my own?",
    answer:
      "Yes. Come independently and meet like-minded travellers through shared group experiences.",
  },
  {
    question: "What kind of experiences can I explore?",
    answer:
      "From Himalayan treks and camping to outdoor adventures, local culture, offbeat places and group travel, there are different ways to get out there.",
  },
  {
    question: "How do I find the right trip?",
    answer:
      "Start with the travel-style quiz or message our team on WhatsApp. We’ll help you find an experience that fits what excites you.",
  },
];

export const Route = createFileRoute("/")({
  component: SafaramaHomePage,
  head: () => ({
    meta: [
      { title: "Safarama | Adventure Trips, Group Travel & Unique Experiences in India" },
      {
        name: "description",
        content:
          "Explore India with Safarama. Discover adventure trips, trekking, camping, offbeat destinations, local culture and group travel experiences. Explore, connect and create memories.",
      },
      {
        property: "og:title",
        content: "Safarama | Adventure Trips, Group Travel & Unique Experiences in India",
      },
      {
        property: "og:description",
        content:
          "Explore India with Safarama. Discover adventure trips, trekking, camping, offbeat destinations, local culture and group travel experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: heroPhoto.url, fetchpriority: "high" }],
  }),
});

function SafaramaHomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>("All");
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [whatsappPanelOpen, setWhatsappPanelOpen] = useState(false);
  const [whatsappPanelPinned, setWhatsappPanelPinned] = useState(false);
  const whatsappDockRef = useRef<HTMLDivElement>(null);
  const whatsappToggleRef = useRef<HTMLButtonElement>(null);
  const visibleExperiences = experiences.filter(
    (experience) => activeFilter === "All" || experience.category === activeFilter,
  );
  const recommendation = travelStyles.find((style) => style.id === selectedStyle);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const revealItems = document.querySelectorAll<HTMLElement>(".reveal-up:not(.is-visible)");
    if (revealItems.length === 0) return;

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [activeFilter]);

  useEffect(() => {
    if (!whatsappPanelOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setWhatsappPanelOpen(false);
      setWhatsappPanelPinned(false);
      whatsappToggleRef.current?.focus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !whatsappDockRef.current?.contains(event.target)) {
        setWhatsappPanelOpen(false);
        setWhatsappPanelPinned(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [whatsappPanelOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div id="top" className="safarama-page">
      <header className="site-header sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="site-container header-inner grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
          <a href="#top" className="brand-lockup min-w-0" aria-label="Safarama home">
            <img className="brand-logo" src={wordmark.url} alt="Safarama" width="166" height="56" />
          </a>

          <nav className="desktop-nav hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            <a href="#top" className="nav-link">Home</a>
            <a href="#story" className="nav-link">Our story</a>
            <a href="#destinations" className="nav-link">Destinations</a>
            <a href="#experiences" className="nav-link">Experiences</a>
            <a href="#faq" className="nav-link">FAQs</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="header-actions flex items-center justify-self-end gap-2 sm:gap-3">
            <Button asChild className="header-cta hidden min-h-11 rounded-full bg-brand-orange px-5 font-bold text-brand-navy shadow-none hover:bg-brand-orange/90 sm:inline-flex">
              <a href="#trips">Book a trip <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="mobile-menu-toggle min-h-11 min-w-11 rounded-full border-border bg-background lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          className={`mobile-nav site-container lg:hidden${mobileMenuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!mobileMenuOpen}
        >
          <a href="#top" onClick={closeMenu}>Home <ArrowUpRight aria-hidden="true" /></a>
          <a href="#story" onClick={closeMenu}>Our story <ArrowUpRight aria-hidden="true" /></a>
          <a href="#destinations" onClick={closeMenu}>Destinations <ArrowUpRight aria-hidden="true" /></a>
          <a href="#experiences" onClick={closeMenu}>Experiences <ArrowUpRight aria-hidden="true" /></a>
          <a href="#faq" onClick={closeMenu}>FAQs <ArrowUpRight aria-hidden="true" /></a>
          <a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight aria-hidden="true" /></a>
          <Button asChild className="mobile-book-cta min-h-11 rounded-full bg-brand-orange font-bold text-brand-navy shadow-none hover:bg-brand-orange/90">
            <a href="#trips" onClick={closeMenu}>Book a trip <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero-section relative isolate overflow-hidden" aria-labelledby="hero-title">
          <img
            className="hero-photo absolute inset-0 size-full object-cover"
            src={heroPhoto.url}
            alt=""
            aria-hidden="true"
            width="1800"
            height="1200"
            fetchPriority="high"
          />
          <div className="hero-shade absolute inset-0" aria-hidden="true" />
          <div className="site-container hero-inner relative z-10 flex min-h-full flex-col justify-between">
            <div className="hero-kicker flex items-center gap-3">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span>Experience-led travel</span>
              <span className="hero-kicker-divider" aria-hidden="true">/</span>
              <span>Made for the curious</span>
            </div>
            <div className="hero-copy reveal-up">
              <p className="hero-overline">More than a holiday. More life.</p>
              <h1 id="hero-title" className="hero-title font-display font-bold">
                Life is happening <span className="hero-italic">out there.</span>
                <br />Let’s go find it.
              </h1>
              <div className="hero-bottom grid grid-cols-[minmax(0,1fr)_auto] items-end gap-5 md:flex md:items-center md:justify-between">
                <p className="hero-description">
                  Himalayan trails, nights under the stars, new places and people who start as strangers.
                  Come curious. Leave with stories.
                </p>
                <div className="hero-actions flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <Button asChild className="primary-cta min-h-12 rounded-full bg-brand-orange px-6 font-bold text-brand-navy shadow-none hover:bg-brand-orange/90">
                    <a href="#trips">Explore our trips <ArrowRight aria-hidden="true" /></a>
                  </Button>
                  <a className="hero-story-link" href="#story">Our story <ArrowDownRight aria-hidden="true" /></a>
                </div>
              </div>
            </div>
            <div className="hero-foot flex items-center justify-between gap-4">
              <span className="hero-location"><MapPin aria-hidden="true" /> India, open-ended</span>
              <a href="#story" className="hero-scroll-link"><span>Scroll to get out there</span><ArrowDown aria-hidden="true" /></a>
              <span className="hero-index">01 — 06</span>
            </div>
          </div>
          <div className="hero-stamp" aria-hidden="true"><span>Come curious</span><span>Explore freely</span><span>Leave with stories</span></div>
        </section>

        <div className="brand-ticker" aria-label="We build through travel">
          <div className="brand-ticker-track" aria-hidden="true">
            <span>WE BUILD THROUGH TRAVEL</span><span className="ticker-star">✳</span><span>EXPLORE · EXPERIENCE · BELONG</span><span className="ticker-star">✳</span>
            <span>WE BUILD THROUGH TRAVEL</span><span className="ticker-star">✳</span><span>EXPLORE · EXPERIENCE · BELONG</span><span className="ticker-star">✳</span>
          </div>
        </div>

        <section id="story" className="philosophy-section section-pad" aria-labelledby="philosophy-title">
          <div className="site-container philosophy-layout">
            <div className="philosophy-heading reveal-up">
              <p className="eyebrow"><span>01</span> A little less routine. A lot more life.</p>
              <h2 id="philosophy-title" className="display-heading font-display font-bold">
                When was the last time you did something <em>for the first time?</em>
              </h2>
            </div>
            <div className="philosophy-copy reveal-up">
              <p className="philosophy-lead">Life can become a familiar loop. Travel gives us a reason to step outside it.</p>
              <p>It’s more than visiting a place or taking a photo. It’s trying something new, meeting people you might never have met and finding a moment you couldn’t have planned.</p>
              <p>Wake up to mountain views. Find a hidden village. Share the road with people who showed up curious, just like you.</p>
              <a className="text-link" href="#about">Meet the idea behind Safarama <ArrowUpRight aria-hidden="true" /></a>
            </div>
            <div className="philosophy-stamp" aria-hidden="true"><Sparkles /><span>Make room<br />for more life</span></div>
          </div>
        </section>

        <section className="difference-section section-pad" aria-labelledby="difference-title">
          <div className="site-container difference-layout">
            <div className="difference-intro reveal-up">
              <p className="eyebrow eyebrow-on-dark"><span>02</span> Not just another travel company</p>
              <h2 id="difference-title" className="display-heading font-display font-bold">We focus on what happens <em>during the journey.</em></h2>
              <p>Not only where it takes you.</p>
            </div>
            <div className="values-list">
              {values.map(([number, title, copy]) => (
                <article className="value-row reveal-up" key={number}>
                  <span className="value-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <ArrowUpRight className="value-arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
          <span className="difference-aside" aria-hidden="true">Not just a pin on a map</span>
        </section>

        <section id="experiences" className="experiences-section section-pad" aria-labelledby="experiences-title">
          <div className="site-container">
            <div className="section-heading-row reveal-up">
              <div>
                <p className="eyebrow"><span>03</span> Adventure · nature · culture · community</p>
                <h2 id="experiences-title" className="display-heading font-display font-bold">There’s more than one way <em>to explore.</em></h2>
              </div>
              <p className="section-intro">Choose the feeling. We’ll find the kind of journey that fits it.</p>
            </div>

            <div className="experience-controls reveal-up">
              <div className="filter-list" role="group" aria-label="Filter experiences">
                {filters.map((filter) => (
                  <Button
                    key={filter}
                    type="button"
                    variant={activeFilter === filter ? "default" : "outline"}
                    className={`filter-button min-h-11 rounded-full px-5 shadow-none ${activeFilter === filter ? "bg-brand-navy text-background hover:bg-brand-navy/90" : "bg-background text-foreground hover:bg-brand-lilac/40"}`}
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </Button>
                ))}
              </div>
              <p className="filter-count" aria-live="polite">{visibleExperiences.length} ways to get out there</p>
            </div>

            <div className="experience-grid" aria-live="polite">
              {visibleExperiences.map((experience) => (
                <article className="experience-card reveal-up" key={experience.number}>
                  <a href="#trips" className="experience-image-link" aria-label={`Explore ${experience.title}`}>
                    <img src={experience.image} alt={experience.alt} width="1200" height="800" loading="lazy" decoding="async" />
                    <span className="experience-index">{experience.number}</span>
                    <span className="experience-arrow"><ArrowUpRight aria-hidden="true" /></span>
                    <span className="experience-image-copy"><span>{experience.category}</span><strong>{experience.title}</strong></span>
                  </a>
                  <p className="experience-summary">{experience.summary}</p>
                </article>
              ))}
            </div>
            <div className="experience-footer reveal-up">
              <p>Because the best journeys aren’t measured only in kilometres. They’re measured in experiences.</p>
              <a className="text-link" href="#destinations">Find your kind of somewhere <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="destinations" className="destinations-section section-pad" aria-labelledby="destinations-title">
          <div className="site-container">
            <div className="destination-heading reveal-up">
              <p className="eyebrow"><span>04</span> Discover India · explore more · travel differently</p>
              <div className="destination-heading-row">
                <h2 id="destinations-title" className="display-heading font-display font-bold">Somewhere new is <em>calling.</em></h2>
                <p>From the mighty Himalayas to quiet valleys, riverside escapes and places just off the usual route.</p>
              </div>
            </div>

            <div className="destination-collage">
              <a href="#trips" className="destination-image destination-main reveal-up">
                <img src={heroPhoto.url} alt="An open Himalayan valley surrounded by forested slopes and high peaks." width="1800" height="1200" loading="lazy" decoding="async" />
                <span className="destination-caption"><span>Find a new north</span><strong>Mountain days</strong><ArrowUpRight aria-hidden="true" /></span>
              </a>
              <a href="#trips" className="destination-image destination-camp reveal-up">
                <img src={campPhoto.url} alt="A campsite and warm fire under the stars." width="1200" height="1600" loading="lazy" decoding="async" />
                <span className="destination-caption"><span>Slow the scroll</span><strong>Nights outside</strong><ArrowUpRight aria-hidden="true" /></span>
              </a>
              <div className="destination-note reveal-up">
                <span className="destination-spark" aria-hidden="true">✳</span>
                <p>Discover a place.<br />Experience its stories.<br /><em>Make it yours.</em></p>
                <a className="text-link" href="#trips">See what could be next <ArrowRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="trips" className="trips-section section-pad" aria-labelledby="trips-title">
          <div className="site-container trips-layout">
            <div className="trips-copy reveal-up">
              <p className="eyebrow"><span>05</span> Curated travel · group trips · adventure getaways</p>
              <h2 id="trips-title" className="display-heading font-display font-bold">Your next story starts <em>with a trip.</em></h2>
              <p className="trips-lead">Weekend getaways, mountain adventures, nights under canvas and group trips where new faces become familiar.</p>
              <p>Explore journeys built around discovery, good company and the little details that make the whole thing feel easy. Find the experience that sounds like you.</p>
              <div className="trip-tags" aria-label="Kinds of trips"><span>Weekend getaways</span><span>Mountain adventures</span><span>Group departures</span></div>
              <a className="trip-cta" href="#quiz">Find your next experience <ArrowRight aria-hidden="true" /></a>
            </div>
            <div className="trips-photo-wrap reveal-up">
              <img src={trekPhoto.url} alt="Travellers setting off on a mountain trail together." width="1200" height="800" loading="lazy" decoding="async" />
              <span className="photo-index">Your next adventure is waiting <ArrowUpRight aria-hidden="true" /></span>
            </div>
          </div>
        </section>

        <section className="community-section section-pad" aria-labelledby="community-title">
          <div className="site-container community-layout">
            <div className="community-photo-wrap reveal-up">
              <img src={friendsPhoto.url} alt="Friends laughing together on a trip in the afternoon sun." width="1800" height="1200" loading="lazy" decoding="async" />
              <span className="community-photo-sticker" aria-hidden="true">Good people<br />good stories</span>
            </div>
            <div className="community-copy reveal-up">
              <p className="eyebrow"><span>06</span> Travel together · connect naturally</p>
              <h2 id="community-title" className="display-heading font-display font-bold">Strangers today.<br /><em>Stories together tomorrow.</em></h2>
              <p>It’s the shared snacks on a trek, the bonfire conversation and the unexpected friend on a long road. You don’t need a group of friends to start exploring.</p>
              <p>Come on your own. Join a shared experience. Meet people who are just as excited to discover something new.</p>
              <a className="text-link" href="#quiz">Find your travel style <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="about-section section-pad" aria-labelledby="about-title">
          <div className="site-container about-layout">
            <div className="about-label reveal-up"><span>Why Safarama exists</span><span>Our story / 2026</span></div>
            <div className="about-copy reveal-up">
              <p className="eyebrow"><span>07</span> A different thought about travel. A bigger vision.</p>
              <h2 id="about-title" className="display-heading font-display font-bold">There’s more to life than <em>the usual.</em></h2>
              <p>Safarama began with a simple belief: travel should be about experiencing life, not simply visiting places. We want to bring adventure, local discovery and community into journeys that feel accessible, thoughtful and full of possibility.</p>
              <p>A first trek. A quiet offbeat escape. A night outdoors. New travel companions. Every journey can make space for something new.</p>
              <p className="about-signoff">WE BUILD THROUGH TRAVEL<span aria-hidden="true">✳</span></p>
            </div>
          </div>
        </section>

        <section id="quiz" className="quiz-section section-pad" aria-labelledby="quiz-title">
          <div className="site-container quiz-layout">
            <div className="quiz-intro reveal-up">
              <p className="eyebrow"><span>08</span> Your travel style · your kind of adventure</p>
              <h2 id="quiz-title" className="display-heading font-display font-bold">So, what kind of traveller <em>are you?</em></h2>
              <p>Everyone has a different idea of the perfect trip. Pick what sounds most like you; we’ll point you toward a place to start.</p>
              <span className="quiz-footnote">Your travel style is unique. Your next experience should be too.</span>
            </div>
            <div className="quiz-panel reveal-up">
              <p className="quiz-prompt">Choose your travel personality</p>
              <div className="quiz-options" role="group" aria-label="Choose your travel personality">
                {travelStyles.map((style) => (
                  <Button
                    key={style.id}
                    type="button"
                    variant="outline"
                    className={`quiz-choice min-h-14 rounded-md px-4 text-left shadow-none ${selectedStyle === style.id ? "is-selected border-brand-navy bg-brand-navy text-background hover:bg-brand-navy" : "border-border bg-background text-foreground hover:border-brand-navy hover:bg-background"}`}
                    aria-pressed={selectedStyle === style.id}
                    onClick={() => setSelectedStyle(style.id)}
                  >
                    <span className="quiz-choice-copy"><span className="quiz-number">{style.icon}</span><span><strong>{style.name}</strong><small>{style.line}</small></span></span>
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                ))}
              </div>
              <div className="quiz-result" aria-live="polite" aria-atomic="true">
                {recommendation ? (
                  <>
                    <span className="result-label">Your first nudge</span>
                    <p>{recommendation.match}</p>
                    <Button asChild className="result-cta min-h-11 rounded-full bg-brand-orange px-5 font-bold text-brand-navy shadow-none hover:bg-brand-orange/90">
                      <a href="#trips">Discover my next trip <ArrowRight aria-hidden="true" /></a>
                    </Button>
                  </>
                ) : (
                  <p className="quiz-empty">Choose a travel style to reveal your first nudge.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section-pad" aria-labelledby="faq-title">
          <div className="site-container faq-layout">
            <div className="faq-intro reveal-up">
              <p className="eyebrow"><span>09</span> The little things worth knowing</p>
              <h2 id="faq-title" className="display-heading font-display font-bold">Good questions. <em>Great trips.</em></h2>
              <p>Still deciding where to begin? Find a quick answer, or talk it through with the Safarama team.</p>
              <div className="faq-chat-cta">
                <p>We’re one message away.</p>
                <Button asChild className="faq-whatsapp min-h-12 rounded-full bg-brand-navy px-5 font-bold text-background shadow-none hover:bg-brand-navy/90">
                  <a
                    href={whatsappUrl}
                    onClick={() => recordWhatsAppEnquiry("faq_contact")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden="true" /> Ask Safarama on WhatsApp <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="faq-list">
              {faqItems.map((item, index) => (
                <details className="faq-item reveal-up" key={item.question}>
                  <summary>
                    <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.question}</span>
                    <ChevronDown aria-hidden="true" />
                  </summary>
                  <div className="faq-answer"><p>{item.answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta-section section-pad" aria-labelledby="final-cta-title">
          <div className="site-container final-cta-layout">
            <div className="final-cta-copy reveal-up">
              <p className="eyebrow"><span>One last thing</span> Your routine will be waiting. The adventure won’t.</p>
              <h2 id="final-cta-title" className="display-heading font-display font-bold">So, when are <em>we going?</em></h2>
            </div>
            <div className="final-cta-action reveal-up">
              <p>There are trails to explore, people to meet and stories waiting beyond the everyday. Bring your curiosity. We’ll help you find the experience.</p>
              <Button asChild className="final-button min-h-12 rounded-full bg-brand-navy px-6 font-bold text-background shadow-none hover:bg-brand-navy/90">
                <a href="#trips">Let’s build some stories <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
            <span className="final-cta-spark" aria-hidden="true">✳</span>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand">
            <a href="#top" className="footer-logo-plate" aria-label="Safarama home"><img src={wordmark.url} alt="Safarama" width="166" height="56" loading="lazy" /></a>
            <p className="footer-tagline">WE BUILD THROUGH TRAVEL.</p>
            <p>Experiences worth remembering. Places to discover. Good people to meet along the way.</p>
            <p className="footer-mantra">Explore. Experience. Belong.</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <a href="#top">Home</a><a href="#story">Our story</a><a href="#destinations">Destinations</a><a href="#experiences">Experiences</a><a href="#trips">Safarama trips</a>
          </div>
          <div className="footer-column">
            <h2>Travel with us</h2>
            <a href="#experiences">Adventure & trekking</a><a href="#experiences">Camping & outdoors</a><a href="#experiences">Local culture</a><a href="#experiences">Group travel</a><a href="#quiz">Find your travel style</a>
          </div>
          <div className="footer-column footer-connect">
            <h2>Follow our journey</h2>
            <p>Have a question or planning your next adventure? Find Safarama on Instagram, YouTube, WhatsApp and LinkedIn.</p>
            <a
              className="footer-contact-link"
              href={whatsappUrl}
              onClick={() => recordWhatsAppEnquiry("footer_contact")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat with us on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <p>© 2026 Safarama. All rights reserved.</p>
          <p>More than a trip. A way to experience life.</p>
          <a href="#top">Back to the top <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>

      <div
        ref={whatsappDockRef}
        className={`whatsapp-dock${whatsappPanelOpen ? " is-open" : ""}`}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget) && !whatsappPanelPinned) {
            setWhatsappPanelOpen(false);
          }
        }}
        onFocusCapture={() => setWhatsappPanelOpen(true)}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setWhatsappPanelOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !whatsappPanelPinned) {
            setWhatsappPanelOpen(false);
          }
        }}
      >
        <section
          id="whatsapp-contact-panel"
          className="whatsapp-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="whatsapp-panel-title"
          aria-describedby="whatsapp-panel-copy"
          aria-hidden={!whatsappPanelOpen}
          inert={!whatsappPanelOpen}
        >
          <div className="whatsapp-panel-heading">
            <div className="whatsapp-panel-copy">
              <span className="whatsapp-panel-kicker">A little help goes a long way</span>
              <h2 id="whatsapp-panel-title">Planning your next adventure?</h2>
              <p id="whatsapp-panel-copy">
                We're just one message away. Let's find your kind of somewhere.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="whatsapp-close min-h-10 min-w-10 rounded-full border-border bg-background text-foreground hover:bg-muted"
              aria-label="Close WhatsApp contact panel"
              onClick={() => {
                setWhatsappPanelOpen(false);
                setWhatsappPanelPinned(false);
                whatsappToggleRef.current?.focus();
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <div className="whatsapp-actions" aria-label="WhatsApp enquiry options">
            {floatingWhatsAppActions.map((action) => (
              <Button
                key={action.source}
                asChild
                variant="outline"
                className="whatsapp-action min-h-12 w-full justify-between rounded-md border-border bg-background px-3 text-left text-foreground shadow-none hover:border-brand-whatsapp hover:bg-brand-whatsapp/20"
              >
                <a
                  href={makeWhatsAppUrl(action.message)}
                  onClick={() => recordWhatsAppEnquiry(action.source)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{action.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
          <p className="whatsapp-panel-footnote">
            <WhatsAppIcon /> Opens WhatsApp with a ready-to-send message
          </p>
        </section>
        <Button
          ref={whatsappToggleRef}
          type="button"
          className="whatsapp-toggle size-14 min-h-14 min-w-14 rounded-full border-0 bg-brand-whatsapp p-0 text-brand-navy shadow-none hover:bg-brand-whatsapp/90"
          aria-label={whatsappPanelOpen ? "Close WhatsApp contact panel" : "Open WhatsApp contact panel"}
          aria-haspopup="dialog"
          aria-expanded={whatsappPanelOpen}
          aria-controls="whatsapp-contact-panel"
          onClick={() => {
            const shouldPinOpen = !whatsappPanelPinned;
            setWhatsappPanelPinned(shouldPinOpen);
            setWhatsappPanelOpen(shouldPinOpen);
          }}
        >
          <WhatsAppIcon className="whatsapp-toggle-icon" />
        </Button>
      </div>
    </div>
  );
}
