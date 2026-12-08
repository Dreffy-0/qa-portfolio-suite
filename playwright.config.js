const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    headless: true,
  },
  webServer: {
    command: "node api/server.js",
    url: "http://localhost:3000/status",
    reuseExistingServer: !process.env.CI,
  },
});
