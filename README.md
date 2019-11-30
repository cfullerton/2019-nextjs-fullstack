# Full-Stack Status

A small Next.js 9 application with a React page, built-in TypeScript support, and an API route.

## Requirements

- Node.js 12.13
- npm 6

## Development

```sh
npm install
npm run dev
```

Visit `http://localhost:3000` for the application and `http://localhost:3000/api/status` for the JSON status endpoint.

## Production build

```sh
npm run build
npm start
```

## Project layout

- `pages/index.tsx` is the browser page and uses a React Hook for local state.
- `pages/api/status.ts` exports the server-side API handler.
- `tsconfig.json` contains the TypeScript settings recognized by Next.js.

Both browser and server code are compiled by the same Next.js build.
