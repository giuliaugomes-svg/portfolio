export type Project = {
  number: string;
  year: string;
  keyword: string;
  title: string;
  discipline: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  cta?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    year: "2025",
    keyword: "Brand design",
    title: "Brand worlds",
    discipline: "Identity · Art direction",
    description:
      "Distinctive visual systems built to give brands a clear voice, a flexible toolkit and room to grow.",
    image:
      "https://images.unsplash.com/photo-1655156871717-ccda8ae8274c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600",
    alt: "Colorful graphic design and printed brand materials",
    href: "/projet-nouma",
    cta: "Lire l’étude de cas Nouma",
  },
  {
    number: "02",
    year: "2025",
    keyword: "App design",
    title: "Products with personality",
    discipline: "Product design · Experience",
    description:
      "Thoughtful digital products balancing useful interactions, strong ideas and an unmistakably human feel.",
    image:
      "https://images.unsplash.com/photo-1793693538739-523c0e01c8c1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600",
    alt: "Colorful product designs and packaging",
  },
  {
    number: "03",
    year: "2024",
    keyword: "Campaign design",
    title: "Editorial, extended",
    discipline: "Campaign · Storytelling",
    description:
      "Editorial concepts that move confidently across campaigns, content and culture without losing their point of view.",
    image:
      "https://images.unsplash.com/photo-1504465039710-0f49c0a47eb7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600",
    alt: "A person holding a printed editorial piece",
  },
  {
    number: "04",
    year: "2024",
    keyword: "Creative development",
    title: "Ideas, built fast",
    discipline: "Creative development · Vibe-coding",
    description:
      "Expressive digital builds where design instinct and rapid prototyping turn early ideas into tangible experiences.",
    image:
      "https://images.unsplash.com/photo-1605699717274-a41b200850af?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1600",
    alt: "Blue and yellow graphic card on a pink background",
  },
];
