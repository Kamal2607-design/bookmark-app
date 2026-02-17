"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function BookmarkForm({ user }: { user: any }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

const addBookmark = async () => {
  if (!title || !url) {
    alert("Please enter title and URL");
    return;
  }

  const { data, error } = await supabase
    .from("bookmarks")
    .insert([
      {
        title: title.trim(),
        url: url.trim(),
        user_id: user.id,
      },
    ])
    .select();

  if (error) {
    console.error("Insert error:", error);
    alert(error.message);
  } else {
    setTitle("");
    setUrl("");
  }
};


return (
  <div className="bg-white p-4 rounded-lg shadow w-full">
    <h2 className="font-semibold mb-3">Add Bookmark</h2>

    <div className="flex flex-col gap-2">
      <input
        type="text"
        placeholder="Bookmark title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={addBookmark}
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
      >
        Add Bookmark
      </button>
    </div>
  </div>
);

}
