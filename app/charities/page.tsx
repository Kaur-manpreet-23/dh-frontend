const charities = [
  {
    name: "Hope Foundation",
    desc: "Supporting underprivileged children through education.",
  },
  {
    name: "Green Earth",
    desc: "Working towards environmental sustainability.",
  },
  {
    name: "Health First",
    desc: "Providing medical aid to rural communities.",
  },
];

export default function Charities() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-semibold">Charities</h1>
        <p className="mt-4 text-zinc-600">
          Choose a cause that matters to you.
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search charities..."
        className="w-full p-3 border rounded-lg mb-10"
      />

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {charities.map((charity, i) => (
          <div
            key={i}
            className="p-6 border rounded-2xl hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{charity.name}</h3>
            <p className="mt-3 text-zinc-600">{charity.desc}</p>

            <button className="mt-6 text-sm font-medium text-black underline">
              View Details
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}