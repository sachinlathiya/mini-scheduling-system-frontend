module.exports = {
  parserOptions: {
    project: "./tsconfig.json",
  },
  plugins: ["react", "import", "promise", "n"],
  extends: ["eslint:recommended", "plugin:react/recommended", "plugin:react/jsx-runtime"],
  env: {
    browser: true,
    es2021: true,
  },
  rules: {
    "react/prop-types": "off",
  },
};


