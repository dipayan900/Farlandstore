import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"], theme: { extend: { colors: { farland: { ink: "#080b12", panel: "#101722", line: "#253244", green: "#5ee0ad", cyan: "#6bd9e8", violet: "#9b82ff" } } } }, plugins: [] };
export default config;