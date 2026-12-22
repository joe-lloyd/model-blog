import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "next-env.d.ts", "scripts/**"] },
  ...nextVitals,
  ...nextTypescript,
];

export default eslintConfig;
