"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { IoCarSportSharp } from "react-icons/io5";
import { signOut, useSession } from "@/lib/auth-client";
import { removeToken } from "@/lib/api";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await removeToken();
    await signOut();
    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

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
          {isPending ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
                title={user.name}
              >
                <div className="w-10 rounded-full ring-2 ring-primary">
                  <img
                    src={user.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu dropdown-content bg-base-100 text-base-content rounded-box z-50 mt-3 w-56 p-2 shadow"
              >
                <li className="menu-title">
                  <span className="text-base-content">{user.name}</span>
                  <span className="text-xs font-normal">{user.email}</span>
                </li>
                <li>
                  <Link href="/profile">My Profile</Link>
                </li>
                <li>
                  <Link href="/add-car">Add Car</Link>
                </li>
                <li>
                  <Link href="/my-bookings">My Bookings</Link>
                </li>
                <li>
                  <Link href="/my-added-cars">My Added Cars</Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="text-error">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-sm btn-ghost text-white hover:text-secondary">
                Login
              </Link>
              <Link href="/register" className="btn btn-sm btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
