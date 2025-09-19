import tailwindConfig from 'tailwind.config.js';
import resolveConfig from 'tailwindcss/resolveConfig';

const TailwindTheme = resolveConfig(tailwindConfig).theme;

export default TailwindTheme;
