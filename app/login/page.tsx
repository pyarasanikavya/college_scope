"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email }));
    alert("Login successful");
    router.push("/");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-indigo-200 to-purple-200 text-gray-900">
      
      <div className="bg-white p-8 rounded-2xl shadow w-80">
        <h2 className="text-2xl font-bold mb-4 text-center text-black">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3 rounded text-black"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-4 rounded text-black"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}