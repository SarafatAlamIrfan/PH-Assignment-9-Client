"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Spinner from "@/components/Spinner";
import SectionTitle from "@/components/SectionTitle";
import { secureFetch } from "@/lib/api";

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelBooking, setCancelBooking] = useState(null);

  useEffect(() => {
    secureFetch("/my-bookings")
      .then((data) => setBookings(data))
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async () => {
    try {
      await secureFetch(`/bookings/${cancelBooking._id}`, { method: "DELETE" });
      toast.success("Booking cancelled");
      setBookings(bookings.filter((item) => item._id !== cancelBooking._id));
    } catch (error) {
      toast.error(error.message);
    }
    setCancelBooking(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <SectionTitle title="My Bookings" subtitle="All the cars you have booked on DriveFleet." />

      {loading ? (
        <Spinner />
      ) : bookings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">You have not booked any car yet.</p>
          <Link href="/cars" className="btn btn-primary mt-5">
            Explore Cars
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-base-100 rounded-box shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Car</th>
                <th>Pickup Location</th>
                <th>Driver</th>
                <th>Total Price</th>
                <th>Booking Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr key={booking._id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={booking.car_image}
                        alt={booking.car_name}
                        className="w-16 h-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-semibold">{booking.car_name}</p>
                        <p className="text-xs text-gray-500">{booking.car_type}</p>
                      </div>
                    </div>
                  </td>
                  <td>{booking.pickup_location}</td>
                  <td>{booking.driver_needed}</td>
                  <td className="font-semibold">৳{booking.total_price}</td>
                  <td>{new Date(booking.booking_date).toLocaleDateString()}</td>
                  <td>
                    <span className="badge badge-success text-white border-none">
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => setCancelBooking(booking)}
                      className="btn btn-xs btn-error text-white"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* cancel confirmation modal */}
      {cancelBooking && (
        <div className="modal modal-open">
          <div className="modal-box text-center">
            <h3 className="text-2xl font-bold">Cancel this booking?</h3>
            <p className="mt-3 text-gray-500">
              Are you sure you want to cancel your booking for{" "}
              <b>{cancelBooking.car_name}</b>?
            </p>
            <div className="modal-action justify-center">
              <button onClick={() => setCancelBooking(null)} className="btn btn-ghost">
                No, Keep It
              </button>
              <button onClick={handleCancel} className="btn btn-error text-white">
                Yes, Cancel
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => setCancelBooking(null)}></div>
        </div>
      )}
    </div>
  );
}
