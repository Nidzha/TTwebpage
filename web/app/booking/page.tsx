"use client";

import { useRouter } from "next/navigation";

export default function BookingPage() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/payment");
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Trip & Passenger Details</h1>
      <p className="text-sm text-gray-600 mt-1">
        Enter your contact and pickup details so the operator can confirm your route.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 bg-white p-6 rounded-xl border border-gray-200 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Rohan Verma"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Trip Type
          </label>
          <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option>Family Vacation / Pilgrimage</option>
            <option>Corporate Outing / Offsite</option>
            <option>Wedding / Event Guest Transport</option>
            <option>School / College Tour</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Exact Pickup Address
          </label>
          <input
            type="text"
            required
            placeholder="Street, Landmark, City"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination & Planned Stops
          </label>
          <textarea
            rows={3}
            required
            placeholder="e.g., New Delhi to Jaipur (2 days, 1 night halt near Amer Fort)"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg text-sm hover:bg-blue-700"
        >
          Proceed to Payment
        </button>
      </form>
    </main>
  );
}