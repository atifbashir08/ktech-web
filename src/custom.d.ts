// filepath: src/custom.d.ts
// Type declarations for importing plain CSS files in TypeScript (side-effect imports)
// This tells the TypeScript compiler that importing CSS files is valid.

declare module '*.css';
declare module '*.module.css';

// Add other static assets if needed:
// declare module '*.png';
// declare module '*.svg';
// declare module '*.jpg';
