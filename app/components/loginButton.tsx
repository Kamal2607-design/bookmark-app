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
    <button
      onClick={handleLogin}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Login with Google
    </button>
  );
}
