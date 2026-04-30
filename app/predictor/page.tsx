"use client";

import { useState } from "react";

export default function Predictor() {
  const [rank, setRank] = useState("");
  const [result, setResult] = useState<any[]>([]);

  const predictCollege = () => {
    const r = parseInt(rank);

    let colleges: any[] = [];

    if (r <= 1000) {
      colleges = [
        {
          name: "IIT Hyderabad",
          location: "Hyderabad",
          fees: "₹2,00,000",
          placement: "92%",
          rating: 4.8,
          reason: "Top IIT for your rank",
        },
        {
          name: "IIT Bombay",
          location: "Mumbai",
          fees: "₹2,20,000",
          placement: "95%",
          rating: 4.9,
          reason: "Best IIT with top placements",
        },
      ];
    } else if (r <= 5000) {
      colleges = [
        {
          name: "NIT Warangal",
          location: "Warangal",
          fees: "₹1,50,000",
          placement: "85%",
          rating: 4.5,
          reason: "Strong NIT option",
        },
      ];
    } else {
      colleges = [
        {
          name: "Private Engineering College",
          location: "Various",
          fees: "₹1,00,000",
          placement: "70%",
          rating: 4.0,
          reason: "Safe option",
        },
      ];
    }

    setResult(colleges);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6 text-gray-900">

      <h1 className="text-4xl font-bold text-center mb-6">
        🎯 College Predictor
      </h1>

      {/* INPUT */}
      <div className="flex justify-center gap-3 mb-8">
        <input
          type="number"
          placeholder="Enter your rank"
          className="p-3 rounded-xl shadow border border-gray-300 text-black"
          onChange={(e) => setRank(e.target.value)}
        />

        <button
          onClick={predictCollege}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl"
        >
          Predict
        </button>
      </div>

      {/* RESULTS */}
      {result.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {result.map((c, i) => (
            <div
              key={i}
              className="bg-white text-black p-6 rounded-2xl shadow-xl border"
            >
              <h2 className="text-xl font-bold mb-2">
                🎓 {c.name}
              </h2>

              <p>📍 Location: {c.location}</p>
              <p>💰 Fees: {c.fees}</p>
              <p>📊 Placement: {c.placement}</p>
              <p>⭐ Rating: {c.rating}</p>

              <p className="mt-3 text-green-600 font-semibold">
                🧠 {c.reason}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}