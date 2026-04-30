"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

export default function CollegeDetail() {
  const { id } = useParams();
  const [college, setCollege] = useState<any>(null);

  useEffect(() => {
    if (id) fetchCollege();
  }, [id]);

  const fetchCollege = async () => {
    try {
      const res = await axios.get(
        "https://college-platform.onrender.com/api/colleges/" + id   // ✅ FIXED URL
      );
      setCollege(res.data);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  // 🔄 Loading state
  if (!college) {
    return (
      <div className="flex justify-center items-center h-screen text-white bg-slate-900">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900 p-6 text-white">

      <h1 className="text-4xl font-bold mb-6">
        🎓 {college.name}
      </h1>

      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20 max-w-xl">
        <p className="text-lg mb-2">📍 Location: {college.location}</p>
        <p className="text-lg mb-2">💰 Fees: {college.fees}</p>
        <p className="text-lg">⭐ Rating: {college.rating}</p>
      </div>

    </div>
  );
}