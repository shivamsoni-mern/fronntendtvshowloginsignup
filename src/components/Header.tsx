"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { logoutUser } from "@/services/authService";
import { Button } from "./ui/Button";

const Header: React.FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    await logoutUser();
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/home" className="text-2xl font-bold hover:text-orange-500 text-orange-700">
          📺 TV Show Explorer
        </Link>

        <div className="flex items-center gap-4">
          {user && (
            <>
              <span className="text-gray-200">Welcome, {user.name}!</span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="text-white border-white hover:bg-gray-700"
              >
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export { Header };
