"use client";

import { useState } from "react";
import Link from "next/link";

export default function PaymentPage() {
  const [paymentPlan, setPaymentPlan] = useState<"deposit" | "full">("deposit");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const totalTripAmount = 7000;
  const amountDueNow = paymentPlan === "deposit" ? 1750 : totalTripAmount;

  if (isConfirmed) {
    return (
      <main className="max-w-xl mx-auto px-6 py-16 text-center">
        <div className="bg-white p-8 rounded-xl border border-gray-200">
          <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto font-bold text-xl">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mt-4">
            Booking Request Confirmed
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            We have notified Sharma Travels. You will receive your driver's contact details and vehicle number 24 hours before departure.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Review & Pay</h1>
      <p className="text-sm text-gray-600 mt-1">
        Choose how you want to secure your vehicle reservation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Payment Options */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
          <h2 className="font-semibold text-gray-900">Select Payment Option</h2>

          <label className="block border border-gray-200 p-4 rounded-lg cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="plan"
                checked={paymentPlan === "deposit"}
                onChange={() => setPaymentPlan("deposit")}
              />
              <div>
                <p className="font-medium text-sm text-gray-900">
                  Pay 25% Advance Deposit (₹1,750)
                </p>
                <p className="text-xs text-gray-500">
                  Pay the remaining ₹5,250 on the day of travel.
                </p>
              </div>
            </div>
          </label>

          <label className="block border border-gray-200 p-4 rounded-lg cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="plan"
                checked={paymentPlan === "full"}
                onChange={() => setPaymentPlan("full")}
              />
              <div>
                <p className="font-medium text-sm text-gray-900">
                  Pay Full Amount (₹7,000)
                </p>
                <p className="text-xs text-gray-500">
                  Zero balance due at pickup.
                </p>
              </div>
            </div>
          </label>
        </div>

        {/* Summary Card */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Booking Summary</h2>
            <p className="text-sm text-gray-700 mt-3 font-medium">
              Force Urbania Luxury Van (12-Seater)
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Operator: Sharma Travels • Driver Included
            </p>

            <div className="border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total Estimated Fare</span>
                <span>₹{totalTripAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-base">
                <span>Payable Now</span>
                <span>₹{amountDueNow.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsConfirmed(true)}
            className="mt-6 w-full bg-green-600 text-white font-semibold py-3 rounded-lg text-sm hover:bg-green-700"
          >
            Confirm & Pay ₹{amountDueNow.toLocaleString()}
          </button>
        </div>
      </div>
    </main>
  );
}