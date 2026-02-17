"use client";

import LogoutButton from "./logoutButton";

export default function Header({ user }: { user: any }) {
  return (
    <div className="w-full bg-white shadow-sm border-b">
      <div className="max-w-2xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-blue-600">
          Bookmark App
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user.email}
          </span>

          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
