"use client";

import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

import LoginButton from "../app/components/loginButton";
import LogoutButton from "../app/components/logoutButton";
import BookmarkForm from "../app/components/bookmarkForm";
import BookmarkList from "../app/components/bookmarkList";

export default function Home() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  };

  return (
    <main className="flex flex-col items-center mt-10 gap-4">
      <h1 className="text-3xl font-bold">Bookmark App</h1>

      {user ? (
        <>
          <p>Welcome, {user.email}</p>

          <LogoutButton />

          <BookmarkForm user={user} />

          <BookmarkList user={user} />
        </>
      ) : (
        <LoginButton />
      )}
    </main>
  );
}
