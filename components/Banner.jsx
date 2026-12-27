import Link from "next/link";

export default function Banner() {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1767274592417-c986b7619c8c?w=1600&q=80&auto=format&fit=crop)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 py-28 md:py-40 text-white">
        <p className="text-primary font-semibold tracking-wide mb-3">
          Car rental made simple
        </p>
        <h1 className="text-4xl md:text-6xl font-bold max-w-2xl leading-tight">
          Drive the Right Car for Every Journey
        </h1>
        <p className="mt-5 max-w-xl text-gray-200 text-lg">
          From city hatchbacks to family SUVs and luxury rides, DriveFleet helps you
          find a car near you and book it in just a few clicks.
        </p>
        <Link href="/cars" className="btn btn-primary btn-lg mt-8">
          Explore Cars
        </Link>
      </div>
    </section>
  );
}
