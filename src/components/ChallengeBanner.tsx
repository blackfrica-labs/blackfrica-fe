"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Megaphone, X } from "lucide-react";

export const CHALLENGE_PATH = "/december-challenge";

export const ChallengeBanner = () => {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || pathname?.startsWith(CHALLENGE_PATH)) return null;

  return (
    <div className="relative bg-[#673301] text-[#F5EEEE]">
      <Link
        href={CHALLENGE_PATH}
        className="group flex items-center justify-center gap-2 sm:gap-3 px-10 py-2 text-xs sm:text-sm text-center"
      >
        <Megaphone className="hidden sm:block w-4 h-4 shrink-0 text-[#F2B705]" />
        <span>
          <span className="font-semibold">Registration is live:</span>{" "}
          The BLACKfrica December Challenge, A Naija Christmas Story.{" "}
          <span className="hidden md:inline">₦150k+ in prizes.</span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#F2B705] whitespace-nowrap">
          Learn more
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-white/10"
        aria-label="Dismiss announcement"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
