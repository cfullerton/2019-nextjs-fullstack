import * as React from 'react';

export default function Home() {
  const [checks, setChecks] = React.useState(0);

  return (
    <main>
      <h1>One framework, browser and server</h1>
      <p>Next.js 9 added API routes, dynamic routes, and built-in TypeScript.</p>
      <button onClick={() => setChecks(checks + 1)}>Health checks: {checks}</button>
    </main>
  );
}
