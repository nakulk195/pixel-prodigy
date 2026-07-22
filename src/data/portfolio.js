import Collage1 from "../assets/images/collage-1.png";
import Collage2 from "../assets/images/collage-2.png";
import Collage3 from "../assets/images/collage-3.png";
import InstagramPost from "../assets/images/Instagram-post1.png";
import HImg1 from "../assets/images/H-img1.png";
import HImg2 from "../assets/images/H-img2.png";
import HImg3 from "../assets/images/H-img3.png";
import HImg4 from "../assets/images/H-img4.png";
import HImg5 from "../assets/images/H-img5.png";
import HImg6 from "../assets/images/H-img6.png";

const portfolio = [
  {
    id: 1,
    title: "Luxury Restaurant Growth Campaign",
    category: "Food & Hospitality",
    image: Collage1,
    gallery: [Collage1, HImg6, InstagramPost],
    client: "Lumen Dining",
    industry: "Food & Hospitality",
    services: ["Instagram Marketing", "Local Ads", "Content Strategy"],
    description:
      "A premium hospitality campaign built to increase reservations, improve local awareness, and make the dining brand feel more aspirational online.",
    results: "+280% reach and 38% more reservations in 60 days",
    tags: ["Food", "Instagram", "Meta Ads", "Hospitality"],
    challenge:
      "The restaurant had strong offline guest experience but inconsistent content, unclear offers, and low local discovery across social channels.",
    solution:
      "We built a sharper content system around ambience, signature dishes, guest moments, and offer-led local campaigns.",
    execution:
      "The rollout included reels, static creatives, story sequences, Meta Ads targeting, weekly performance checks, and reservation-focused CTAs.",
    tools: ["Instagram", "Meta Ads", "Canva", "Google Business Profile"],
    timeline: "8 weeks",
    testimonial:
      "Pixel Prodigy helped us turn our restaurant experience into a digital story people actually wanted to follow and book.",
  },
  {
    id: 2,
    title: "Fashion Label Social Identity",
    category: "Fashion",
    image: Collage2,
    gallery: [Collage2, HImg2, HImg5],
    client: "Velora Studio",
    industry: "Fashion & Lifestyle",
    services: ["Brand Direction", "Social Media", "Launch Content"],
    description:
      "A fashion-forward identity and social rollout designed to make a growing label feel sharper, more premium, and ready for campaign launches.",
    results: "3.2x engagement growth across launch content",
    tags: ["Fashion", "Branding", "Social Media", "Launch"],
    challenge:
      "The brand had good products but lacked a cohesive visual language and content system that could support a premium launch.",
    solution:
      "We created a confident campaign direction with refined layouts, product storytelling, and audience-first social content.",
    execution:
      "The project covered mood direction, post templates, launch captions, reels concepts, and a content calendar for the first campaign cycle.",
    tools: ["Figma", "Canva", "Instagram", "Adobe Creative Suite"],
    timeline: "6 weeks",
    testimonial:
      "The launch finally felt like a brand, not just a collection of posts. The clarity made a huge difference.",
  },
  {
    id: 3,
    title: "Beauty Salon Content Engine",
    category: "Beauty",
    image: InstagramPost,
    gallery: [InstagramPost, Collage3, HImg1],
    client: "Aurea Salon",
    industry: "Beauty & Wellness",
    services: ["Content Creation", "Reels Strategy", "Social Media Marketing"],
    description:
      "A beauty-focused content system built to highlight transformations, services, team trust, and appointment-led growth.",
    results: "+320% profile visits and stronger booking inquiries",
    tags: ["Beauty", "Reels", "Content", "Instagram"],
    challenge:
      "The salon needed to move beyond occasional service posts and create content that built trust before a client booked.",
    solution:
      "We designed content pillars around transformations, education, stylist credibility, testimonials, and service-led offers.",
    execution:
      "The monthly system included reels ideas, carousel layouts, captions, story prompts, and performance reporting.",
    tools: ["Instagram", "Canva", "CapCut", "Meta Business Suite"],
    timeline: "Monthly retainer",
    testimonial:
      "Our page started looking more premium, and clients began mentioning the content when they booked.",
  },
  {
    id: 4,
    title: "Premium Website Experience",
    category: "Web Design",
    image: HImg3,
    gallery: [HImg3, HImg4, Collage1],
    client: "Northstar Studio",
    industry: "Professional Services",
    services: ["Website Strategy", "UI Design", "Frontend Development"],
    description:
      "A conversion-focused website experience created to make the brand easier to trust, understand, and contact.",
    results: "+67% increase in qualified inquiries",
    tags: ["Web Design", "React", "UX", "SEO"],
    challenge:
      "The existing site was visually dated and did not clearly explain the value, process, or next step for potential clients.",
    solution:
      "We restructured the experience around clear messaging, premium visual hierarchy, trust sections, and stronger conversion paths.",
    execution:
      "The build included responsive layouts, page architecture, service storytelling, CTA flows, and production deployment support.",
    tools: ["React", "Vite", "Figma", "Vercel"],
    timeline: "5 weeks",
    testimonial:
      "The website finally explains who we are and brings better quality inquiries into the business.",
  },
  {
    id: 5,
    title: "Brand Identity Launch System",
    category: "Branding",
    image: Collage3,
    gallery: [Collage3, HImg2, HImg5],
    client: "Maison Noir",
    industry: "Lifestyle",
    services: ["Brand Strategy", "Visual Identity", "Launch Assets"],
    description:
      "A refined identity system for a modern lifestyle concept entering the market with a stronger visual point of view.",
    results: "92% brand consistency across launch channels",
    tags: ["Branding", "Identity", "Launch", "Guidelines"],
    challenge:
      "The brand needed to feel premium from day one but lacked a clear visual system and repeatable design language.",
    solution:
      "We created a flexible identity direction with color, typography, visual treatments, and launch-ready content assets.",
    execution:
      "The identity rollout included social templates, presentation assets, campaign visuals, and usage guidance for the internal team.",
    tools: ["Figma", "Adobe Illustrator", "Canva", "Notion"],
    timeline: "4 weeks",
    testimonial:
      "The brand now feels cohesive everywhere. It gave the team confidence to launch properly.",
  },
  {
    id: 6,
    title: "Short-Form Video Growth Sprint",
    category: "Video",
    image: HImg5,
    gallery: [HImg5, HImg1, InstagramPost],
    client: "Sage House",
    industry: "Hospitality & Lifestyle",
    services: ["Reels Strategy", "Video Concepts", "Content Calendar"],
    description:
      "A short-form content sprint designed to create repeatable video formats and stronger organic reach.",
    results: "+120% organic reach in one content cycle",
    tags: ["Video", "Reels", "Content Strategy", "Organic Growth"],
    challenge:
      "The brand wanted more video content but did not have repeatable ideas, hooks, or a practical publishing rhythm.",
    solution:
      "We built a reels framework with content pillars, hook styles, shoot direction, and editing guidance.",
    execution:
      "The sprint produced video concepts, captions, post timing, creative references, and review cycles for optimization.",
    tools: ["Instagram Reels", "CapCut", "Canva", "Analytics"],
    timeline: "30 days",
    testimonial:
      "The content became easier to create and performed better because every reel had a clear purpose.",
  },
  {
    id: 7,
    title: "Social Launch for Founder Brand",
    category: "Social Media",
    image: HImg1,
    gallery: [HImg1, Collage2, HImg6],
    client: "Founder Studio",
    industry: "Personal Brand",
    services: ["Content Strategy", "Visual Direction", "Social Launch"],
    description:
      "A founder-led social launch that translated expertise into a premium content presence with stronger trust signals.",
    results: "+184% engagement and stronger audience trust",
    tags: ["Social Media", "Founder Brand", "Content", "Strategy"],
    challenge:
      "The founder had expertise but needed clearer content pillars, better creative direction, and a more consistent voice.",
    solution:
      "We shaped a content system that balanced thought leadership, proof, personality, and educational storytelling.",
    execution:
      "The launch covered bio positioning, post formats, content prompts, carousel direction, and monthly performance review.",
    tools: ["LinkedIn", "Instagram", "Canva", "Notion"],
    timeline: "6 weeks",
    testimonial:
      "The page started feeling aligned with the kind of clients I wanted to attract.",
  },
  {
    id: 8,
    title: "Paid Ads Conversion Sprint",
    category: "Social Media",
    image: HImg4,
    gallery: [HImg4, Collage1, HImg3],
    client: "Velora Growth",
    industry: "Ecommerce",
    services: ["Meta Ads", "Creative Testing", "Retargeting"],
    description:
      "A performance sprint combining creative testing, audience refinement, and retargeting to improve paid acquisition.",
    results: "2.8x ROAS improvement within 45 days",
    tags: ["Ads", "Meta Ads", "Performance", "Retargeting"],
    challenge:
      "The brand was spending on paid campaigns but lacked clear creative testing and audience learning loops.",
    solution:
      "We rebuilt the campaign structure around sharper creatives, segmented audiences, and practical weekly optimization.",
    execution:
      "The sprint included creative variations, ad setup, retargeting, tracking review, and weekly reporting.",
    tools: ["Meta Ads", "GA4", "Canva", "Looker Studio"],
    timeline: "45 days",
    testimonial:
      "The ads became easier to understand, and the numbers finally started moving in the right direction.",
  },
];

export default portfolio;
