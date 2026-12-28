import { Suspense } from "react";
import LoginForm from "./LoginForm";
import Spinner from "@/components/Spinner";

export const metadata = {
  title: "Login | DriveFleet",
};

export default function LoginPage() {
  return (
    <div className="flex justify-center px-4 py-16">
      <Suspense fallback={<Spinner />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
