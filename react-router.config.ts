import type { Config } from "@react-router/dev/config";

export default {
  ssr: true,
  async prerender() {
    return [
      "/",
      "/about",
      "/projects",
      "/contact",
      "/projects/smart-finance-management",
      "/projects/flashcard-maker",
      "/projects/project-management-system",
    ];
  },
} satisfies Config;