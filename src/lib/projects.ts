export type Category = "apps" | "academic";

export interface Project {
  name: string;
  descriptionKey: string;
  /** Sem ele (repositório privado), o card mostra só o site. */
  githubUrl?: string;
  websiteUrl?: string;
  tech: string[];
  category: Category;
  featured?: boolean;
  highlight?: boolean;
}

export const projects: Project[] = [
  {
    name: "Kapa Formaturas",
    descriptionKey: "projects.kapa.description",
    websiteUrl: "https://kapaformaturas.com.br",
    tech: ["C#", ".NET", "PostgreSQL", "React", "TypeScript"],
    category: "apps",
    featured: true,
    highlight: true,
  },
  {
    name: "Morar onde, uai?",
    descriptionKey: "projects.morar-onde-uai.description",
    githubUrl: "https://github.com/iagoalvess/morar-onde-uai",
    websiteUrl: "https://morar-onde-uai.pages.dev",
    tech: ["TypeScript", "React", "Cloudflare Workers"],
    category: "apps",
    featured: true,
  },
  {
    name: "Uai, cadê o busão?",
    descriptionKey: "projects.cade-o-busao.description",
    githubUrl: "https://github.com/iagoalvess/cade-o-busao",
    websiteUrl: "https://cadeobusao.pages.dev",
    tech: ["TypeScript", "React"],
    category: "apps",
    featured: true,
  },
  {
    name: "BH em Foco",
    descriptionKey: "projects.bh-em-foco.description",
    githubUrl: "https://github.com/iagoalvess/bh-em-foco",
    websiteUrl: "https://bh-em-foco.pages.dev",
    tech: ["TypeScript", "JavaScript"],
    category: "apps",
    featured: true,
  },
  {
    name: "Leon",
    descriptionKey: "projects.leon.description",
    githubUrl: "https://github.com/iagoalvess/leon",
    websiteUrl: "https://leon-english.pages.dev",
    tech: ["TypeScript", "Cloudflare Workers", "React"],
    category: "apps",
    featured: true,
  },
  {
    name: "user-service/email-service",
    descriptionKey: "projects.user-service.description",
    githubUrl: "https://github.com/iagoalvess/user-service",
    tech: ["Java", "Spring Boot", "RabbitMQ"],
    category: "apps",
    featured: true,
  },
  {
    name: "Vida em BH",
    descriptionKey: "projects.vida-em-bh.description",
    githubUrl: "https://github.com/iagoalvess/vida-em-bh",
    websiteUrl: "https://vida-em-bh.pages.dev",
    tech: ["JavaScript"],
    category: "apps",
  },
  {
    name: "wifi-bh",
    descriptionKey: "projects.wifi-bh.description",
    githubUrl: "https://github.com/iagoalvess/wifibh",
    tech: ["C#", ".NET", "PostgreSQL", "PostGIS"],
    category: "apps",
  },
  {
    name: "picodohorizonte",
    descriptionKey: "projects.picodohorizonte.description",
    githubUrl: "https://github.com/iagoalvess/picodohorizonte-backend",
    websiteUrl: "https://picodohorizonte.com.br",
    tech: ["C#", ".NET", "PostgreSQL"],
    category: "apps",
  },
  {
    name: "investimentos",
    descriptionKey: "projects.investimentos.description",
    githubUrl: "https://github.com/iagoalvess/investimentos",
    tech: ["C#", ".NET", "PostgreSQL"],
    category: "apps",
  },
  {
    name: "our-places",
    descriptionKey: "projects.our-places.description",
    githubUrl: "https://github.com/iagoalvess/our-places-api",
    tech: ["Java", "Spring Boot"],
    category: "apps",
  },
  {
    name: "race-manager-api",
    descriptionKey: "projects.race-manager-api.description",
    githubUrl: "https://github.com/iagoalvess/race-manager-api",
    tech: ["Java", "Spring Boot"],
    category: "apps",
  },
  {
    name: "huffman",
    descriptionKey: "projects.huffman.description",
    githubUrl: "https://github.com/iagoalvess/huffman",
    tech: ["C++"],
    category: "academic",
  },
  {
    name: "convex hull",
    descriptionKey: "projects.convex-hull.description",
    githubUrl: "https://github.com/iagoalvess/fechoConvexo",
    tech: ["C++"],
    category: "academic",
  },
  {
    name: "math expressions",
    descriptionKey: "projects.math-expressions.description",
    githubUrl: "https://github.com/iagoalvess/expressoesMatematicas",
    tech: ["C++"],
    category: "academic",
  },
  {
    name: "P2P chat blockchain",
    descriptionKey: "projects.p2p-chat.description",
    githubUrl: "https://github.com/iagoalvess/DCC-Internet-P2P-Blockchain-Chat",
    tech: ["Python"],
    category: "academic",
  },
  {
    name: "RIP over UDP",
    descriptionKey: "projects.rip-over-udp.description",
    githubUrl: "https://github.com/iagoalvess/UDPRIP",
    tech: ["Python"],
    category: "academic",
  },
];

export const techColors: Record<string, string> = {
  "C#": "bg-[#512BD4] text-zinc-100",
  ".NET": "bg-[#512BD4] text-zinc-100",
  PostgreSQL: "bg-[#336791] text-zinc-100",
  PostGIS: "bg-[#336791] text-zinc-100",
  Java: "bg-[#E89F3E] text-zinc-950",
  "Spring Boot": "bg-[#6DB33F] text-zinc-950",
  RabbitMQ: "bg-[#FF6600] text-zinc-100",
  "C++": "bg-[#00D8FE] text-zinc-950",
  Python: "bg-[#3776AB] text-zinc-100",
  React: "bg-[#61DAFB] text-zinc-950",
  TypeScript: "bg-[#3178C6] text-zinc-100",
  JavaScript: "bg-[#F7DF1E] text-zinc-950",
  "Cloudflare Workers": "bg-[#F38020] text-zinc-950",
};

// ordem de exibição dos filtros: as que mais aparecem primeiro
export const allTech = Array.from(
  new Set(projects.flatMap((project) => project.tech)),
).sort(
  (a, b) =>
    projects.filter((p) => p.tech.includes(b)).length -
    projects.filter((p) => p.tech.includes(a)).length,
);
