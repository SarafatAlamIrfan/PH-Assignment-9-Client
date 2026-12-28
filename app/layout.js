import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "DriveFleet | Car Rental",
  description: "Find and book the right car for your next trip with DriveFleet.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="drivefleet">
      <body className="min-h-screen flex flex-col bg-base-200">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
