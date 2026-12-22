import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Equivalent of the former jest "-w 1": the native addon is not designed
    // for concurrent access from multiple workers.
    fileParallelism: false,
    include: ["test/**/*.spec.ts"],
    reporters: ["verbose"],
  },
});
