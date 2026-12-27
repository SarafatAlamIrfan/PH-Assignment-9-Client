import Link from "next/link";
import { MdEventSeat, MdLocationOn } from "react-icons/md";

export default function CarCard({ car }) {
  const isAvailable = car.availability === "Available";

  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-lg transition h-full">
      <figure className="relative h-52">
        <img
          src={car.image_url}
          alt={car.car_name}
          className="w-full h-full object-cover"
        />
        <span
          className={`badge absolute top-3 left-3 border-none ${
            isAvailable ? "badge-success text-white" : "badge-error text-white"
          }`}
        >
          {car.availability}
        </span>
      </figure>

      <div className="card-body p-5">
        <div className="flex justify-between items-start gap-2">
          <h3 className="card-title text-lg">{car.car_name}</h3>
          <span className="badge badge-outline">{car.car_type}</span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <MdEventSeat className="text-primary" /> {car.seat_capacity} Seats
          </span>
          <span className="flex items-center gap-1">
            <MdLocationOn className="text-primary" /> {car.pickup_location}
          </span>
        </div>

        <div className="flex justify-between items-center mt-auto pt-3">
          <p className="text-xl font-bold">
            ${car.daily_price}
            <span className="text-sm font-normal text-gray-500"> /day</span>
          </p>
          <Link href={`/cars/${car._id}`} className="btn btn-sm btn-secondary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
