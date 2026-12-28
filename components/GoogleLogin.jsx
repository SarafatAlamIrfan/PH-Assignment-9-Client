"use client";

import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";

export default function GoogleLogin() {
  const handleGoogle = async () => {
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (error) {
      toast.error(error.message || "Google login failed");
    }
  };

  return (
    <button type="button" onClick={handleGoogle} className="btn btn-outline w-full">
      <FcGoogle className="text-xl" /> Continue with Google
    </button>
  );
}
