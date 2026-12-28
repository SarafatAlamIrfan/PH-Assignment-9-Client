"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";
import { getToken } from "@/lib/api";
import GoogleLogin from "@/components/GoogleLogin";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const email = e.target.email.value;
    const password = e.target.password.value;

    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message || "Invalid email or password");
      toast.error(error.message || "Invalid email or password");
      return;
    }

    // create JWT token cookie for private APIs
    await getToken();
    toast.success("Login successful");
    router.push(redirect);
    router.refresh();
  };

  return (
    <div className="card bg-base-100 w-full max-w-md shadow-sm">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Login</h1>
        <p className="text-center text-gray-500 text-sm">
          Welcome back! Login to book your next car.
        </p>

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div>
            <label className="label mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              className="input input-bordered w-full"
              required
            />
          </div>
          <div>
            <label className="label mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Your password"
              className="input input-bordered w-full"
              required
            />
          </div>

          {error && <p className="text-error text-sm">{error}</p>}

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="divider">OR</div>
        <GoogleLogin />

        <p className="text-center text-sm mt-4">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-accent font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
