"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { secureFetch } from "@/lib/api";
import { carTypes } from "@/lib/carTypes";

export default function AddCarPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleAddCar = async (e) => {
    e.preventDefault();
    const form = e.target;

    const newCar = {
      car_name: form.car_name.value,
      daily_price: form.daily_price.value,
      car_type: form.car_type.value,
      image_url: form.image_url.value,
      seat_capacity: form.seat_capacity.value,
      pickup_location: form.pickup_location.value,
      description: form.description.value,
      availability: form.availability.value,
    };

    setLoading(true);
    try {
      await secureFetch("/cars", {
        method: "POST",
        body: JSON.stringify(newCar),
      });
      toast.success("Car added successfully!");
      form.reset();
      router.push("/my-added-cars");
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-14">
      <div className="bg-base-100 p-6 md:p-10 rounded-box shadow-sm">
        <h1 className="text-3xl font-bold text-center">Add a Car</h1>
        <p className="text-center text-gray-500 mt-2">
          List your car on DriveFleet so others can book it.
        </p>

        <form onSubmit={handleAddCar} className="grid gap-4 md:grid-cols-2 mt-8">
          <div>
            <label className="label mb-1">Car Name</label>
            <input type="text" name="car_name" placeholder="e.g. Toyota Corolla" className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Daily Rent Price (৳)</label>
            <input type="number" name="daily_price" min="1" placeholder="e.g. 5000" className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Car Type</label>
            <select name="car_type" className="select select-bordered w-full" required defaultValue="">
              <option value="" disabled>Select car type</option>
              {carTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label mb-1">Seat Capacity</label>
            <input type="number" name="seat_capacity" min="1" placeholder="e.g. 5" className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Image URL</label>
            <input type="url" name="image_url" placeholder="Car photo URL" className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Pickup Location</label>
            <input type="text" name="pickup_location" placeholder="e.g. Gulshan, Dhaka" className="input input-bordered w-full" required />
          </div>
          <div className="md:col-span-2">
            <label className="label mb-1">Availability Status</label>
            <select name="availability" className="select select-bordered w-full" defaultValue="Available">
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label mb-1">Description</label>
            <textarea name="description" rows={4} placeholder="Write about the car" className="textarea textarea-bordered w-full" required></textarea>
          </div>

          <button type="submit" className="btn btn-primary md:col-span-2" disabled={loading}>
            {loading ? "Adding..." : "Add Car"}
          </button>
        </form>
      </div>
    </div>
  );
}
