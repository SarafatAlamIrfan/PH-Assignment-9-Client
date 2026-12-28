import { notFound } from "next/navigation";
import { MdEventSeat, MdLocationOn, MdPerson } from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import BookCar from "@/components/BookCar";

// get one car from the server
async function getCar(id) {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/cars/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    return null;
  }
}

export default async function CarDetails({ params }) {
  const { id } = await params;
  const car = await getCar(id);

  if (!car) {
    notFound();
  }

  const isAvailable = car.availability === "Available";

  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="grid gap-10 lg:grid-cols-2 bg-base-100 p-6 md:p-8 rounded-box shadow-sm">
        <img
          src={car.image_url}
          alt={car.car_name}
          className="w-full h-72 md:h-[420px] object-cover rounded-box"
        />

        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2">
            <span className="badge badge-outline">{car.car_type}</span>
            <span
              className={`badge border-none text-white ${
                isAvailable ? "badge-success" : "badge-error"
              }`}
            >
              {car.availability}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mt-4">{car.car_name}</h1>

          <p className="text-3xl font-bold text-primary mt-3">
            ${car.daily_price}
            <span className="text-base font-normal text-gray-500"> /day</span>
          </p>

          <p className="text-gray-600 mt-5 leading-relaxed">{car.description}</p>

          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            <p className="flex items-center gap-2">
              <MdEventSeat className="text-primary text-lg" /> {car.seat_capacity} Seats
            </p>
            <p className="flex items-center gap-2">
              <MdLocationOn className="text-primary text-lg" /> {car.pickup_location}
            </p>
            <p className="flex items-center gap-2">
              <FaCarSide className="text-primary text-lg" /> Booked {car.booking_count} times
            </p>
            <p className="flex items-center gap-2">
              <MdPerson className="text-primary text-lg" /> Owner: {car.owner_name}
            </p>
          </div>

          <div className="mt-auto pt-8">
            <BookCar car={car} />
          </div>
        </div>
      </div>
    </div>
  );
}
