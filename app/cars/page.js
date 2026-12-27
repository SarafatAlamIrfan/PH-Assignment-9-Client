"use client";

import { useEffect, useState } from "react";
import CarCard from "@/components/CarCard";
import Spinner from "@/components/Spinner";
import SectionTitle from "@/components/SectionTitle";
import { carTypes } from "@/lib/carTypes";

export default function ExploreCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    // wait a little after typing, then search
    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/server/cars?search=${search}&type=${type}`)
        .then((res) => res.json())
        .then((data) => {
          setCars(data);
          setLoading(false);
        })
        .catch(() => {
          setCars([]);
          setLoading(false);
        });
    }, 400);

    return () => clearTimeout(timer);
  }, [search, type]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <SectionTitle
        title="Explore Cars"
        subtitle="Browse all cars on DriveFleet. Search by name or filter by car type."
      />

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
        <input
          type="text"
          placeholder="Search by car name..."
          className="input input-bordered w-full md:max-w-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="select select-bordered w-full md:max-w-xs"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="All">All Types</option>
          {carTypes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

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
