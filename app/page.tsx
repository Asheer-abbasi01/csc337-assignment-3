import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <h1>Welcome to Campus Events 2027</h1>
      <p>Find workshops, seminars, competitions and sports events happening on campus.</p>
      <Link href="/events" className="button">
        Browse Events
      </Link>
    </section>
  );
}
