"use client";

import { useRouter } from "next/navigation";
import { Button } from "./ui/Button";

export function BackButton() {
  const router = useRouter();

  return (
    <Button
      variant="default"
      name="Back"
      onClick={() => router.back()}
      className="-mt-2 mb-6 bg-orange-700 hover:bg-orange-500 border-orange-500 shadow-lg shadow-black/20"
    />
  );
}
