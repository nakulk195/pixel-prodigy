const imageModules = import.meta.glob(
  [
    "../assets/images/Beauty & Wellness/*.png",
    "../assets/images/Education & Healthcare/*.png",
    "../assets/images/Fashion & Lifestyle/*.png",
    "../assets/images/Food & Hospitality/*.png",
    "../assets/images/Influencer Marketing/*.png",
    "../assets/images/Real_State/*.png",
  ],
  { eager: true, import: "default" },
);

const industryDefinitions = [
  {
    id: "food-hospitality",
    slug: "food-hospitality",
    title: "Food & Hospitality",
    folder: "Food & Hospitality",
  },
  {
    id: "fashion-lifestyle",
    slug: "fashion-lifestyle",
    title: "Fashion & Lifestyle",
    folder: "Fashion & Lifestyle",
  },
  {
    id: "real-estate",
    slug: "real-estate",
    title: "Real Estate",
    folder: "Real_State",
  },
  {
    id: "beauty-wellness",
    slug: "beauty-wellness",
    title: "Beauty & Wellness",
    folder: "Beauty & Wellness",
  },
  {
    id: "education-healthcare",
    slug: "education-healthcare",
    title: "Education & Healthcare",
    folder: "Education & Healthcare",
  },
  {
    id: "influencer-marketing",
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    folder: "Influencer Marketing",
  },
];

function imageNumber(path) {
  const match = path.match(/\/(\d+)\.png$/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

function getFolderImages(folder, title) {
  return Object.entries(imageModules)
    .filter(([path]) => path.includes(`/${folder}/`))
    .sort(([a], [b]) => imageNumber(a) - imageNumber(b))
    .map(([path, src], index) => ({
      id: `${folder}-${index + 1}`,
      src,
      alt: `${title} portfolio image ${index + 1}`,
      fileName: path.split("/").at(-1),
    }));
}

const portfolioIndustries = industryDefinitions.map((industry) => {
  const images = getFolderImages(industry.folder, industry.title);

  return {
    ...industry,
    coverImage: images[0]?.src,
    images,
  };
});

export function getPortfolioIndustry(slug) {
  return portfolioIndustries.find((industry) => industry.slug === slug);
}

export default portfolioIndustries;
