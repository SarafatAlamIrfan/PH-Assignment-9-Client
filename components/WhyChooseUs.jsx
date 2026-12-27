import { FaShieldAlt, FaHandHoldingUsd, FaHeadset, FaUserTie } from "react-icons/fa";
import SectionTitle from "./SectionTitle";

const features = [
  {
    icon: <FaHandHoldingUsd />,
    title: "Fair Daily Price",
    text: "You see the daily rent before booking. No hidden charges at pickup.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Checked Cars",
    text: "Owners keep their cars clean and ready, so your trip starts without trouble.",
  },
  {
    icon: <FaUserTie />,
    title: "Driver on Request",
    text: "Don't want to drive? Ask for a driver while booking for a small extra cost.",
  },
  {
    icon: <FaHeadset />,
    title: "Quick Support",
    text: "Our support team is ready to help you before and during your trip.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-base-100 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle
          title="Why Choose DriveFleet"
          subtitle="We keep renting a car easy, safe and friendly for everyone."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-box bg-base-200 text-center hover:-translate-y-1 transition"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-primary text-secondary flex items-center justify-center text-2xl">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
              <p className="text-gray-500 mt-2 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
