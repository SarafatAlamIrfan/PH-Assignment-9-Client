"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Spinner from "@/components/Spinner";
import SectionTitle from "@/components/SectionTitle";
import UpdateCarModal from "@/components/UpdateCarModal";
import { secureFetch } from "@/lib/api";

export default function MyAddedCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editCar, setEditCar] = useState(null);
  const [deleteCar, setDeleteCar] = useState(null);

  const loadCars = () => {
    secureFetch("/my-cars")
      .then((data) => setCars(data))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCars();
  }, []);

  const handleDelete = async () => {
    try {
      await secureFetch(`/cars/${deleteCar._id}`, { method: "DELETE" });
      toast.success("Car deleted successfully");
      setCars(cars.filter((car) => car._id !== deleteCar._id));
    } catch (error) {
      toast.error(error.message);
    }
    setDeleteCar(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <SectionTitle title="My Added Cars" subtitle="Update or delete the cars you have listed." />

      {loading ? (
        <Spinner />
      ) : cars.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">You have not added any car yet.</p>
          <Link href="/add-car" className="btn btn-primary mt-5">
            Add a Car
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <div key={car._id} className="card bg-base-100 shadow-sm h-full">
              <figure className="h-48">
                <img src={car.image_url} alt={car.car_name} className="w-full h-full object-cover" />
              </figure>
              <div className="card-body p-5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="card-title text-lg">{car.car_name}</h3>
                  <span className="badge badge-outline">{car.car_type}</span>
                </div>
                <p className="text-sm text-gray-500">
                  ৳{car.daily_price}/day · {car.pickup_location}
                </p>
                <p className="text-sm">
                  Status:{" "}
                  <span className={car.availability === "Available" ? "text-success" : "text-error"}>
                    {car.availability}
                  </span>{" "}
                  · Booked {car.booking_count} times
                </p>
                <div className="flex gap-2 mt-auto pt-3">
                  <button onClick={() => setEditCar(car)} className="btn btn-sm btn-secondary flex-1">
                    Update
                  </button>
                  <button onClick={() => setDeleteCar(car)} className="btn btn-sm btn-error text-white flex-1">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* update modal */}
      {editCar && (
        <UpdateCarModal
          car={editCar}
          onClose={() => setEditCar(null)}
          onUpdated={() => {
            setEditCar(null);
            loadCars();
          }}
        />
      )}

      {/* delete confirmation modal */}
      {deleteCar && (
        <div className="modal modal-open">
          <div className="modal-box text-center">
            <h3 className="text-2xl font-bold">Delete this car?</h3>
            <p className="mt-3 text-gray-500">
              Are you sure you want to delete <b>{deleteCar.car_name}</b>? This cannot be undone.
            </p>
            <div className="modal-action justify-center">
              <button onClick={() => setDeleteCar(null)} className="btn btn-ghost">
                Cancel
              </button>
              <button onClick={handleDelete} className="btn btn-error text-white">
                Yes, Delete
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setDeleteCar(null)}></div>
        </div>
      )}
    </div>
  );
}
