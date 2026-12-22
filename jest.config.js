process.env.TZ = "America/Toronto";

module.exports = {
  testEnvironment: "jsdom",
  moduleFileExtensions: ["js", "json", "vue"],
  transform: {
    "^.+\\.vue$": "@vue/vue3-jest",
    "^.+\\.js$": "babel-jest"
  },
  transformIgnorePatterns: [
    "node_modules/(?!(@chantouchsek/validatorjs)/)"
  ],
  moduleNameMapper: {
    "\\.(css|scss|sass)$": "<rootDir>/tests/styleMock.js"
  },
  setupFiles: ["<rootDir>/tests/setup.js"],
  testEnvironmentOptions: {
    customExportConditions: ["node", "node-addons"]
  }
};
