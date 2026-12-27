export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      <div className="w-16 h-1 bg-primary mx-auto mt-3 rounded-full"></div>
      {subtitle && <p className="mt-4 text-gray-500">{subtitle}</p>}
    </div>
  );
}
