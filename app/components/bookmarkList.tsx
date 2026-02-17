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
          setBookmarks((prev) => {
            const exists = prev.find((b) => b.id === payload.new.id);
            if (exists) return prev;
            return [payload.new, ...prev];
          });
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
          setBookmarks((prev) =>
            prev.filter((b) => b.id !== payload.old.id)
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
    // optimistic update
    setBookmarks((prev) => prev.filter((b) => b.id !== id));

    const { error } = await supabase
      .from("bookmarks")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      fetchBookmarks();
    }
  };

  return (
    <div className="mt-6">

      <div className="bg-white shadow rounded-xl p-5">

        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Your Bookmarks
        </h2>

        {bookmarks.length === 0 ? (
          <div className="text-center text-gray-500 py-6">
            No bookmarks yet
          </div>
        ) : (
          <div className="flex flex-col gap-3">

            {bookmarks.map((bookmark) => (
              <div
                key={bookmark.id}
                className="border rounded-lg p-3 flex justify-between items-center hover:bg-gray-50"
              >
                <div>
                  <div className="font-semibold">
                    {bookmark.title}
                  </div>

                  <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm hover:underline"
                  >
                    {bookmark.url}
                  </a>
                </div>

                <button
                  onClick={() => deleteBookmark(bookmark.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Delete
                </button>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}
