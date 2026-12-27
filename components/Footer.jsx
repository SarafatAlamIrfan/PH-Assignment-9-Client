import Link from "next/link";
import { IoCarSportSharp } from "react-icons/io5";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-secondary text-neutral-content">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white">
            <IoCarSportSharp className="text-primary text-3xl" />
            <span className="font-heading">
              Drive<span className="text-primary">Fleet</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Rent clean and reliable cars from trusted owners. Pick a car, book it in
            a minute and start your trip.
          </p>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-primary">Home</Link>
            </li>
            <li>
              <Link href="/cars" className="hover:text-primary">Explore Cars</Link>
            </li>
            <li>
              <Link href="/add-car" className="hover:text-primary">Add Car</Link>
            </li>
            <li>
              <Link href="/my-bookings" className="hover:text-primary">My Bookings</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MdLocationOn className="text-primary text-lg" /> House 12, Road 5, Dhanmondi, Dhaka
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-primary text-lg" /> +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="text-primary text-lg" /> support@drivefleet.com
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-lg mb-4">Follow Us</h4>
          <div className="flex gap-3">
            <a href="https://www.facebook.com" target="_blank" className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-primary hover:text-secondary">
              <FaFacebookF />
            </a>
            <a href="https://x.com" target="_blank" className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-primary hover:text-secondary">
              <FaXTwitter />
            </a>
            <a href="https://www.instagram.com" target="_blank" className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-primary hover:text-secondary">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com" target="_blank" className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-primary hover:text-secondary">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm">
        © {new Date().getFullYear()} DriveFleet. All rights reserved.
      </div>
    </footer>
  );
}
