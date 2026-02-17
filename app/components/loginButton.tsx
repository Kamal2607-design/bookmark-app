"use client";

import { supabase } from "../lib/supabaseClient";

export default function LoginButton() {
const handleLogin = async () => {
  await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo:
        process.env.NODE_ENV === "production"
          ? "https://bookmark-app-puce.vercel.app"
          : "http://localhost:3000",
    },
  });
};

return (
  <div className="flex items-center justify-center min-h-screen bg-gray-100">

    <div className="bg-white shadow-lg rounded-xl p-8 flex flex-col items-center gap-6 w-80">

      <h1 className="text-2xl font-bold text-gray-800 text-center">
        Bookmark App
      </h1>

      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg shadow transition"
      >
        Login with Google
      </button>

    </div>

  </div>
);

}
