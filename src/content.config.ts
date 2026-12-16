
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const common = {
  title: z.string(),
  summary: z.string().optional(),
  image: z.string().optional(),
  updated: z.coerce.date().optional()
};

const people = defineCollection({
  loader: glob({ base: "./src/content/people", pattern: "**/*.md" }),
  schema: z.object({
    ...common,
    role: z.string().optional(),
    race: z.string().optional(),
    age: z.string().optional(),
    soundtrack: z.string().optional(),
    group: z.string().optional(),
    groupOrder: z.number().optional(),
    order: z.number().optional(),
    soundtrackLabel: z.string().optional(),
    location: z.string().optional()
  })
});

const characters = defineCollection({
  loader: glob({ base: "./src/content/characters", pattern: "**/*.md" }),
  schema: z.object({
    ...common,
    race: z.string().optional(),
    age: z.string().optional(),
    order: z.number().optional()
  })
});

const places = defineCollection({
  loader: glob({ base: "./src/content/places", pattern: "**/*.md" }),
  schema: z.object({
    ...common,
    category: z.string().optional(),
    region: z.string().optional()
  })
});

const businesses = defineCollection({
  loader: glob({ base: "./src/content/businesses", pattern: "**/*.md" }),
  schema: z.object({
    ...common,
    category: z.string().optional(),
    owner: z.string().optional(),
    location: z.string().optional(),
    soundtrack: z.string().optional(),
    order: z.number().optional()
  })
});

const quests = defineCollection({
  loader: glob({ base: "./src/content/quests", pattern: "**/*.md" }),
  schema: z.object({
    ...common,
    status: z.enum([
      "conosciuta",
      "accettata",
      "in corso",
      "completata"
    ]).default("conosciuta"),
    contractor: z.string().optional(),
    reward: z.string().optional()
  })
});

const atlas = defineCollection({
  loader: glob({ base: "./src/content/atlas", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().optional(),
    order: z.number().optional()
  })
});

const history = defineCollection({
  loader: glob({ base: "./src/content/history", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().optional(),
    order: z.number().optional()
  })
});


const society = defineCollection({
  loader: glob({ base: "./src/content/society", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().optional(),
    order: z.number().optional()
  })
});

const info = defineCollection({
  loader: glob({ base: "./src/content/info", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().optional()
  })
});

const home = defineCollection({
  loader: glob({ base: "./src/content", pattern: "home.md" }),
  schema: z.object({
    title: z.string().optional()
  })
});


export const collections = { people, characters, places, businesses, quests, atlas, history, society, info, home };
