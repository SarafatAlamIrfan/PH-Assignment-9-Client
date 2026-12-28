import Link from "next/link";
import { IoCarSportSharp } from "react-icons/io5";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-28">
      <IoCarSportSharp className="text-primary text-7xl" />
      <h1 className="text-7xl font-bold mt-4">404</h1>
      <h2 className="text-2xl font-semibold mt-2">Oops! Wrong turn.</h2>
      <p className="text-gray-500 mt-3 max-w-md">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}
