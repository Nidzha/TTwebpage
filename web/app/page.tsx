import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Hire a Bus with a Driver for Any Group Trip
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Family vacations, office outings, and group tours. Compare verified local bus operators and book directly.
        </p>
      </div>

      {/* Search Box */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pickup City
          </label>
          <input
            type="text"
            defaultValue="New Delhi"
            placeholder="e.g., Delhi, Mumbai, Pune"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Group Size (Seats)
          </label>
          <input
            type="number"
            defaultValue={20}
            min={8}
            max={60}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm"
          />
        </div>

        <Link
          href="/search"
          className="bg-blue-600 text-white text-center font-semibold rounded-lg px-6 py-2.5 text-sm hover:bg-blue-700"
        >
          Search Buses
        </Link>
      </div>

      {/* Value Props */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="font-semibold text-gray-900">1. Verified Drivers & Permits</h3>
          <p className="mt-2 text-sm text-gray-600">
            Every vehicle includes a commercial-licensed driver and valid interstate tourist permits.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="font-semibold text-gray-900">2. Clear Per-Day Rates</h3>
          <p className="mt-2 text-sm text-gray-600">
            See base rates, driver allowances, and included kilometers before submitting your itinerary.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="font-semibold text-gray-900">3. Built for Groups</h3>
          <p className="mt-2 text-sm text-gray-600">
            From 12-seater Force Urbanias to 45-seater Volvo coaches for corporate offsites and weddings.
          </p>
        </div>
      </div>
    </main>
  );
}