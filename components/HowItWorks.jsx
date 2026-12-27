import SectionTitle from "./SectionTitle";

const steps = [
  {
    number: "01",
    title: "Find a Car",
    text: "Search by car name or filter by type to find the car that fits your trip.",
  },
  {
    number: "02",
    title: "Book It",
    text: "Open the details, choose if you need a driver and add a note for the owner.",
  },
  {
    number: "03",
    title: "Hit the Road",
    text: "Pick up the car from the pickup location and enjoy your journey.",
  },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <SectionTitle
        title="How It Works"
        subtitle="Renting a car with DriveFleet takes only three simple steps."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <div key={step.number} className="relative bg-secondary text-white p-8 rounded-box overflow-hidden">
            <span className="absolute -top-2 right-4 text-7xl font-bold text-white/10 font-heading">
              {step.number}
            </span>
            <h3 className="text-2xl font-semibold text-primary">{step.title}</h3>
            <p className="mt-3 text-gray-300">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
