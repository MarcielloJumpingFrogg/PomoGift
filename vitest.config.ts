import { defineConfig } from "vitest/config";
import { defineVitestProject } from "@nuxt/test-utils/config";

export default defineConfig({
  test: {
    projects: [
      await defineVitestProject({
        test: {
          name: "unit",
          include: ["test/unit/*.{test,spec}.ts", "test/unit/**/*.{test,spec}.ts"],
          environment: "node",
        },
      }),
      {
        test: {
          name: "e2e",
          include: ["test/e2e/*.{test,spect}.ts"],
          environment: "node",
        },
      },
      await defineVitestProject({
        test: {
          name: "nuxt",
          include: ["test/nuxt/*.{test,spec}.ts"],
					environmentOptions: {
						nuxt: {
							mock: {
								intersectionObserver: true,
								indexedDb: true
							}
						}
					}
        },
      }),
    ],
  },
});
