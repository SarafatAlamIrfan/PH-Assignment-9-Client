"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";
import GoogleLogin from "@/components/GoogleLogin";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const image = form.photo.value;
    const password = form.password.value;

    // password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must have at least one uppercase letter");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must have at least one lowercase letter");
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({ name, email, password, image });
    setLoading(false);

    if (error) {
      setError(error.message || "Registration failed");
      toast.error(error.message || "Registration failed");
      return;
    }

    toast.success("Registration successful! Please login.");
    router.push("/login");
  };

  return (
    <div className="flex justify-center px-4 py-16">
      <div className="card bg-base-100 w-full max-w-md shadow-sm">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center">Register</h1>
          <p className="text-center text-gray-500 text-sm">
            Create an account to book and list cars.
          </p>

          <form onSubmit={handleRegister} className="space-y-4 mt-4">
            <div>
              <label className="label mb-1">Name</label>
              <input type="text" name="name" placeholder="Your name" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="label mb-1">Email</label>
              <input type="email" name="email" placeholder="Your email" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="label mb-1">Photo URL</label>
              <input type="url" name="photo" placeholder="Your photo URL" className="input input-bordered w-full" required />
            </div>
            <div>
              <label className="label mb-1">Password</label>
              <input type="password" name="password" placeholder="Your password" className="input input-bordered w-full" required />
            </div>

            {error && <p className="text-error text-sm">{error}</p>}

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <div className="divider">OR</div>
          <GoogleLogin />

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-accent font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
