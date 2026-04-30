"use client";

import { useEffect, useState } from "react";

export default function ComparePage() {
  const [colleges, setColleges] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("compare") || "[]");
    setColleges(data);
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 text-gray-900">
      
      <h1 className="text-3xl font-bold mb-6 text-center">
        ⚖️ Compare Colleges
      </h1>

      {colleges.length === 0 ? (
        <p className="text-center text-lg">No colleges selected</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow text-gray-900">
            
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3">Feature</th>
                {colleges.map((c, i) => (
                  <th key={i} className="p-3">{c.name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="p-3 font-semibold">Location</td>
                {colleges.map((c, i) => (
                  <td key={i} className="p-3">{c.location}</td>
                ))}
              </tr>

              <tr className="border-b">
                <td className="p-3 font-semibold">Fees</td>
                {colleges.map((c, i) => (
                  <td key={i} className="p-3">{c.fees}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold">Rating</td>
                {colleges.map((c, i) => (
                  <td
                    key={i}
                    className={`p-3 font-medium ${
                      c.rating >= 4.7 ? "bg-green-200" : ""
                    }`}
                  >
                    ⭐ {c.rating}
                  </td>
                ))}
              </tr>
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}