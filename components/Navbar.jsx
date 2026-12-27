"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoCarSportSharp } from "react-icons/io5";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Explore Cars", href: "/cars" },
    { name: "Add Car", href: "/add-car" },
    { name: "My Bookings", href: "/my-bookings" },
  ];

  const navLinks = links.map((link) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className={
          pathname === link.href ? "text-primary font-semibold" : "font-medium"
        }
      >
        {link.name}
      </Link>
    </li>
  ));

  return (
    <div className="bg-secondary text-secondary-content sticky top-0 z-40 shadow">
      <div className="navbar max-w-7xl mx-auto px-4">
        <div className="navbar-start">
          {/* mobile menu */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden px-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 text-base-content rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              {navLinks}
            </ul>
          </div>

          <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
            <IoCarSportSharp className="text-primary text-3xl" />
            <span className="font-heading">
              Drive<span className="text-primary">Fleet</span>
            </span>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">{navLinks}</ul>
        </div>

        <div className="navbar-end gap-2">
          <Link href="/login" className="btn btn-sm btn-ghost text-white hover:text-secondary">
            Login
          </Link>
          <Link href="/register" className="btn btn-sm btn-primary">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
