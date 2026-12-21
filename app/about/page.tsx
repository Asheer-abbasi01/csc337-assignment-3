// Server Component: reads an environment variable on the server.
export default function AboutPage() {
  const campusName = process.env.CAMPUS_NAME ?? "Not configured";

  return (
    <section>
      <h1>About</h1>
      <p>
        Campus Events is a small Next.js application that lists upcoming events. It was built
        with the App Router and TypeScript and is deployed on Vercel.
      </p>
      <p className="env">
        Campus (from environment variable CAMPUS_NAME): <strong>{campusName}</strong>
      </p>
    </section>
  );
}
