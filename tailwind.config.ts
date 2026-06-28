import type { Config } from 'tailwindcss';
const config: Config = {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{brand:'#0b63ce',skybrand:'#e9f6ff'}}},plugins:[]};
export default config;
