import { Suspense } from "react";
import Link from "next/link";

const BUS_DETAILS: Record<
  string,
  {
    name: string;
    seats: number;
    operator: string;
    driverName: string;
    driverExperience: string;
    ratePerDay: number;
    driverAllowance: number;
    description: string;
  }
> = {
  "1": {
    name: "Force Urbania Luxury Van (12-Seater)",
    seats: 12,
    operator: "Sharma Travels",
    driverName: "Rajesh Kumar",
    driverExperience: "11 years highway & hill-station experience",
    ratePerDay: 6500,
    driverAllowance: 500,
    description:
      "Ideal for family vacations and small executive teams. Individual reclining captain seats, dual AC vents, and dedicated rear luggage compartment.",
  },
  "2": {
    name: "BharatBenz 26-Seater Mini Coach",
    seats: 26,
    operator: "Capital Fleet Services",
    driverName: "Gurpreet Singh",
    driverExperience: "14 years commercial tour coach experience",
    ratePerDay: 11000,
    driverAllowance: 700,
    description:
      "Built for corporate offsites and wedding guest transfers. Air suspension, PA microphone system, and overhead parcel racks.",
  },
  "3": {
    name: "Tata 40-Seater Standard Bus",
    seats: 40,
    operator: "Metro Group Charters",
    driverName: "Mahesh Yadav",
    driverExperience: "9 years group & institutional transport",
    ratePerDay: 9500,
    driverAllowance: 600,
    description:
      "Budget-friendly high-capacity coach suitable for day trips, school/college outings, and local group events.",
  },
};

async function BusContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bus = BUS_DETAILS[id] || BUS_DETAILS["1"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
      <div className="md:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm mb-6">
            [Bus Photo Gallery Placeholder — ID #{id}]
          </div>

          <h1 className="text-2xl font-bold text-gray-900">{bus.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Operated by {bus.operator} • {bus.seats} Passenger Seats
          </p>
          <p className="mt-4 text-gray-700 text-sm leading-relaxed">
            {bus.description}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Assigned Driver</h2>
          <p className="mt-2 text-sm text-gray-800 font-medium">{bus.driverName}</p>
          <p className="text-sm text-gray-600">{bus.driverExperience}</p>
          <p className="mt-2 text-xs text-green-700 bg-green-50 inline-block px-2.5 py-1 rounded">
            Commercial Badge & Background Verified
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 h-fit">
        <h2 className="text-lg font-semibold text-gray-900">Fare Breakdown</h2>

        <div className="mt-4 space-y-2 text-sm text-gray-600 border-b border-gray-100 pb-4">
          <div className="flex justify-between">
            <span>Base Rate (1 Day)</span>
            <span>₹{bus.ratePerDay.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Driver Allowance</span>
            <span>₹{bus.driverAllowance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Tolls & State Tax</span>
            <span>Actuals</span>
          </div>
        </div>

        <div className="flex justify-between font-bold text-gray-900 mt-4">
          <span>Estimated Total</span>
          <span>₹{(bus.ratePerDay + bus.driverAllowance).toLocaleString()}</span>
        </div>

        <Link
          href="/booking"
          className="mt-6 block w-full bg-blue-600 text-white text-center font-semibold py-3 rounded-lg text-sm hover:bg-blue-700"
        >
          Continue to Booking
        </Link>
      </div>
    </div>
  );
}

export default function BusDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <Link href="/search" className="text-sm text-blue-600 hover:underline">
        ← Back to Search Results
      </Link>

      <Suspense fallback={<p className="mt-6 text-sm text-gray-500">Loading bus details...</p>}>
        <BusContent params={params} />
      </Suspense>
    </main>
  );
}