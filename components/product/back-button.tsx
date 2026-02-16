"use client";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-sm text-dark-900/60 transition-colors hover:text-dark-900"
    >
      <ArrowLeftIcon className="h-4 w-4" />
      Retour
    </button>
  );
}
