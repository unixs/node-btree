import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Эквивалент прежнего jest "-w 1": нативный аддон не рассчитан
    // на конкурентный доступ из нескольких воркеров.
    fileParallelism: false,
    include: ["test/**/*.spec.ts"],
    reporters: ["verbose"],
    coverage: {
      reportsDirectory: "coverage",
    },
  },
});
