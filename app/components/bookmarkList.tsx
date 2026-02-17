"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function BookmarkList({ user }: { user: any }) {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

useEffect(() => {
  if (!user?.id) return;

  fetchBookmarks();

  const channel = supabase
    .channel("bookmarks-realtime")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "bookmarks",
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
        const newBookmark = payload.new;
        setBookmarks((prev) => [newBookmark, ...prev]);
      }
    )
    .on(
      "postgres_changes",
      {
        event: "DELETE",
        schema: "public",
        table: "bookmarks",
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
        const deletedId = payload.old.id;
        setBookmarks((prev) =>
          prev.filter((bookmark) => bookmark.id !== deletedId)
        );
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [user?.id]);



const fetchBookmarks = async () => {
  const { data, error } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (!error && data) {
    setBookmarks(data);
  }
};

const deleteBookmark = async (id: string) => {
  // Optimistic UI update (instant removal)
  setBookmarks((prev) => prev.filter((b) => b.id !== id));

  const { error } = await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Delete error:", error);
    fetchBookmarks(); // reload if error
  }
};

  return (
    <div className="mt-4 w-full max-w-md">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="flex justify-between border p-2 mb-2"
        >
          <div>
            <p className="font-bold">{bookmark.title}</p>
            <a
              href={bookmark.url}
              target="_blank"
              className="text-blue-600 text-sm"
            >
              {bookmark.url}
            </a>
          </div>

          <button
            onClick={() => deleteBookmark(bookmark.id)}
            className="text-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
