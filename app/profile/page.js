"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { MdEmail, MdCalendarMonth } from "react-icons/md";
import { FaCarSide, FaClipboardList } from "react-icons/fa";
import Spinner from "@/components/Spinner";
import { useSession, updateUser } from "@/lib/auth-client";
import { secureFetch } from "@/lib/api";

export default function ProfilePage() {
  const { data: session, isPending, refetch } = useSession();
  const user = session?.user;
  const [carCount, setCarCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    secureFetch("/my-cars")
      .then((data) => setCarCount(data.length))
      .catch(() => {});
    secureFetch("/my-bookings")
      .then((data) => setBookingCount(data.length))
      .catch(() => {});
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const image = e.target.photo.value;

    setSaving(true);
    const { error } = await updateUser({ name, image });
    setSaving(false);

    if (error) {
      toast.error(error.message || "Could not update profile");
      return;
    }
    toast.success("Profile updated");
    setEditing(false);
    refetch();
  };

  if (isPending || !user) {
    return <Spinner />;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-14">
      <div className="bg-base-100 rounded-box shadow-sm overflow-hidden">
        <div className="bg-secondary h-28"></div>

        <div className="px-6 md:px-10 pb-10 -mt-14">
          <div className="avatar">
            <div className="w-28 rounded-full ring-4 ring-base-100">
              <img
                src={user.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                alt={user.name}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <h1 className="text-3xl font-bold mt-4">{user.name}</h1>

          <div className="mt-3 space-y-2 text-gray-600">
            <p className="flex items-center gap-2">
              <MdEmail className="text-primary text-lg" /> {user.email}
            </p>
            <p className="flex items-center gap-2">
              <MdCalendarMonth className="text-primary text-lg" /> Joined{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <Link href="/my-added-cars" className="p-5 rounded-box bg-base-200 hover:bg-base-300 transition">
              <FaCarSide className="text-primary text-2xl" />
              <p className="text-3xl font-bold mt-2">{carCount}</p>
              <p className="text-sm text-gray-500">Cars Added</p>
            </Link>
            <Link href="/my-bookings" className="p-5 rounded-box bg-base-200 hover:bg-base-300 transition">
              <FaClipboardList className="text-primary text-2xl" />
              <p className="text-3xl font-bold mt-2">{bookingCount}</p>
              <p className="text-sm text-gray-500">Bookings</p>
            </Link>
          </div>

          {editing ? (
            <form onSubmit={handleUpdate} className="mt-8 space-y-4">
              <div>
                <label className="label mb-1">Name</label>
                <input type="text" name="name" defaultValue={user.name} className="input input-bordered w-full" required />
              </div>
              <div>
                <label className="label mb-1">Photo URL</label>
                <input type="url" name="photo" defaultValue={user.image || ""} className="input input-bordered w-full" required />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(false)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          ) : (
            <button onClick={() => setEditing(true)} className="btn btn-secondary mt-8">
              Update Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
