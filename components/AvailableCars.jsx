import Link from "next/link";
import CarCard from "./CarCard";
import SectionTitle from "./SectionTitle";

// get available cars from the server
async function getAvailableCars() {
  try {
    const res = await fetch(
      `${process.env.SERVER_URL}/cars?availability=Available&limit=8`,
      { cache: "no-store" }
    );
    return await res.json();
  } catch (error) {
    return [];
  }
}

export default async function AvailableCars() {
  const cars = await getAvailableCars();

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle
        title="Available Cars"
        subtitle="These cars are ready to book right now. Check the details and pick the one you like."
      />

      {cars.length === 0 ? (
        <p className="text-center text-gray-500">No cars are available right now.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}

      <div className="text-center mt-10">
        <Link href="/cars" className="btn btn-outline btn-secondary">
          See All Cars
        </Link>
      </div>
    </section>
  );
}
