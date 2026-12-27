"use client";

import { useEffect, useState } from "react";
import CarCard from "@/components/CarCard";
import Spinner from "@/components/Spinner";
import SectionTitle from "@/components/SectionTitle";

export default function ExploreCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/server/cars")
      .then((res) => res.json())
      .then((data) => {
        setCars(data);
        setLoading(false);
      })
      .catch(() => {
        setCars([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <SectionTitle
        title="Explore Cars"
        subtitle="Browse all cars on DriveFleet and pick the one you like."
      />

      {loading ? (
        <Spinner />
      ) : cars.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No cars found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
