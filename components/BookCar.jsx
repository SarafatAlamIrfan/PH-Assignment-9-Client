"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { secureFetch } from "@/lib/api";

const DRIVER_COST = 1500;

export default function BookCar({ car }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [driverNeeded, setDriverNeeded] = useState("No");
  const [specialNote, setSpecialNote] = useState("");
  const [loading, setLoading] = useState(false);

  const isAvailable = car.availability === "Available";
  const totalPrice = car.daily_price + (driverNeeded === "Yes" ? DRIVER_COST : 0);

  const handleOpen = () => {
    if (!session?.user) {
      toast.error("Please login to book a car");
      router.push(`/login?redirect=/cars/${car._id}`);
      return;
    }
    setOpen(true);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await secureFetch("/bookings", {
        method: "POST",
        body: JSON.stringify({ carId: car._id, driverNeeded, specialNote }),
      });
      toast.success("Car booked successfully!");
      setOpen(false);
      router.push("/my-bookings");
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={handleOpen}
        disabled={!isAvailable}
        className="btn btn-primary btn-lg w-full"
      >
        {isAvailable ? "Book Now" : "Not Available"}
      </button>

      {open && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-2xl font-bold">Book {car.car_name}</h3>
            <p className="text-gray-500 text-sm mt-1">
              Pickup from {car.pickup_location}
            </p>

            <form onSubmit={handleBooking} className="mt-5 space-y-4">
              <div>
                <label className="label mb-1">Driver Needed</label>
                <select
                  className="select select-bordered w-full"
                  value={driverNeeded}
                  onChange={(e) => setDriverNeeded(e.target.value)}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes (+৳{DRIVER_COST}/day)</option>
                </select>
              </div>

              <div>
                <label className="label mb-1">Special Note</label>
                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  placeholder="Anything the owner should know?"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                ></textarea>
              </div>

              <div className="flex justify-between bg-base-200 p-4 rounded-box">
                <span>Total Price</span>
                <span className="font-bold text-lg">৳{totalPrice}</span>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Booking..." : "Book Now"}
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop" onClick={() => setOpen(false)}></div>
        </div>
      )}
    </>
  );
}
