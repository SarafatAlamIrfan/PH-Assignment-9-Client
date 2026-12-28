"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { secureFetch } from "@/lib/api";
import { carTypes } from "@/lib/carTypes";

export default function UpdateCarModal({ car, onClose, onUpdated }) {
  const [loading, setLoading] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedCar = {
      daily_price: form.daily_price.value,
      description: form.description.value,
      availability: form.availability.value,
      image_url: form.image_url.value,
      car_type: form.car_type.value,
      pickup_location: form.pickup_location.value,
    };

    setLoading(true);
    try {
      await secureFetch(`/cars/${car._id}`, {
        method: "PATCH",
        body: JSON.stringify(updatedCar),
      });
      toast.success("Car updated successfully");
      onUpdated();
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <h3 className="text-2xl font-bold">Update {car.car_name}</h3>

        <form onSubmit={handleUpdate} className="grid gap-4 md:grid-cols-2 mt-6">
          <div>
            <label className="label mb-1">Daily Rent Price (৳)</label>
            <input type="number" name="daily_price" min="1" defaultValue={car.daily_price} className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Car Type</label>
            <select name="car_type" defaultValue={car.car_type} className="select select-bordered w-full">
              {carTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label mb-1">Pickup Location</label>
            <input type="text" name="pickup_location" defaultValue={car.pickup_location} className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="label mb-1">Availability Status</label>
            <select name="availability" defaultValue={car.availability} className="select select-bordered w-full">
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label mb-1">Image URL</label>
            <input type="url" name="image_url" defaultValue={car.image_url} className="input input-bordered w-full" required />
          </div>
          <div className="md:col-span-2">
            <label className="label mb-1">Description</label>
            <textarea name="description" rows={3} defaultValue={car.description} className="textarea textarea-bordered w-full" required></textarea>
          </div>

          <div className="modal-action md:col-span-2">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Updating..." : "Update Car"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}
