import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// export default [
//   ...compat.extends("next/core-web-vitals", "next/typescript"),
//   {
//     files: ["**/*.{js,ts,jsx,tsx}"],
//     rules: {
//       // Disable unused var/import rules
//       "no-unused-vars": "off",
//       "no-unused-imports": "off",
//       "no-console": "warn",
//       "@typescript-eslint/no-unused-vars": "off",
//     },
//   },
// ];

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Warning: This allows production builds to successfully complete
    // even if your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
