module.exports = [
  {
    ignores: [
      "dist/**",
      "scripts/**",
      "tests/**",
      ".expo/**",
      "node_modules/**",
    ],
  },
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "no-dupe-args": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      "valid-typeof": "error",
      "no-constant-condition": "error",
    },
  },
];
