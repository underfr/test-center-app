import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,
  redirectionLimit: 500,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
