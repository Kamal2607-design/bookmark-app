"use client";

import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";

import LoginButton from "../app/components/loginButton";
import LogoutButton from "../app/components/logoutButton";
import BookmarkForm from "../app/components/bookmarkForm";
import BookmarkList from "../app/components/bookmarkList";
import Header from "../app/components/header";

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
  <>
    {user ? (
      <>
        <Header user={user} />

        <main className="max-w-2xl mx-auto mt-6 px-4">

          <BookmarkForm user={user} />

          <BookmarkList user={user} />

        </main>
      </>
    ) : (
      <main className="flex items-center justify-center h-screen">
        <LoginButton />
      </main>
    )}
  </>
);

}
