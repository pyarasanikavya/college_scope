"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [colleges, setColleges] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [compareList, setCompareList] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    fetchColleges();

    const savedCompare = JSON.parse(localStorage.getItem("compare") || "[]");
    const savedFav = JSON.parse(localStorage.getItem("favorites") || "[]");

    setCompareList(savedCompare);
    setFavorites(savedFav);
  }, []);

  const fetchColleges = async () => {
    const res = await axios.get("https://college-platform.onrender.com/api/colleges");
    setColleges(res.data);
  };

  // 🔍 FILTER
  const filtered = colleges.filter((c: any) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // ⚖️ Compare
  const handleCompare = (college: any) => {
    let updated = [...compareList];

    if (updated.find((c) => c.id === college.id)) return;

    if (updated.length >= 3) {
      alert("Max 3 colleges only");
      return;
    }

    updated.push(college);
    setCompareList(updated);
    localStorage.setItem("compare", JSON.stringify(updated));
  };

  // ❌ Remove Compare
  const removeCompare = (id: number) => {
    const updated = compareList.filter((c) => c.id !== id);
    setCompareList(updated);
    localStorage.setItem("compare", JSON.stringify(updated));
  };

  // ❤️ Favorites
  const toggleFavorite = (college: any) => {
    let updated = [...favorites];

    if (updated.find((c) => c.id === college.id)) {
      updated = updated.filter((c) => c.id !== college.id);
    } else {
      updated.push(college);
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 text-white">

      {/* LOGIN */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => router.push("/login")}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 rounded-lg"
        >
          Login
        </button>
      </div>

      {/* TITLE */}
      <h1 className="text-5xl font-extrabold text-center mb-8">
        🎓 Discover Colleges
      </h1>

      {/* BUTTONS */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => router.push("/compare")}
          className="bg-green-500 px-5 py-2 rounded-xl"
        >
          Compare ({compareList.length})
        </button>

        <button
          onClick={() => router.push("/predictor")}
          className="bg-purple-500 px-5 py-2 rounded-xl"
        >
          Predictor
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search colleges..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-xl mb-6 text-black"
      />

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((college: any) => {
          const isSelected = compareList.find((c) => c.id === college.id);
          const isFav = favorites.find((c) => c.id === college.id);

          return (
            <div
              key={college.id}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20"
            >
              <h2 className="text-xl font-bold">{college.name}</h2>
              <p className="text-gray-300">📍 {college.location}</p>

              <div className="flex justify-between mt-3">
                <span>💰 {college.fees}</span>
                <span>⭐ {college.rating}</span>
              </div>

              {/* FIXED BUTTON STRUCTURE */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => router.push(`/college/${college.id}`)}
                  className="flex-1 bg-blue-500 py-2 rounded-xl"
                >
                  View
                </button>

                {!isSelected ? (
                  <button
                    onClick={() => handleCompare(college)}
                    className="flex-1 bg-green-500 py-2 rounded-xl"
                  >
                    Compare
                  </button>
                ) : (
                  <button
                    onClick={() => removeCompare(college.id)}
                    className="flex-1 bg-red-500 py-2 rounded-xl"
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* FAVORITE */}
              <button
                onClick={() => toggleFavorite(college)}
                className="mt-3 text-2xl"
              >
                {isFav ? "❤️" : "🤍"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}