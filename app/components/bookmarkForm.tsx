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
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border px-2 py-1"
      />

      <input
        type="text"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border px-2 py-1"
      />

      <button
        onClick={addBookmark}
        className="bg-green-600 text-white px-3 py-1 rounded"
      >
        Add
      </button>
    </div>
  );
}
