"use client";

import { UserButton } from "@clerk/nextjs";

export function ClerkUserButton({ isPro }: { isPro?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {isPro ? (
        <span className="rounded-full bg-[#6c47ff]/15 px-2 py-1 text-xs font-semibold text-[#b9a7ff] ring-1 ring-[#6c47ff]/30">
          Pro
        </span>
      ) : null}
      <UserButton
        appearance={{
          elements: {
            avatarBox: "h-9 w-9",
          },
        }}
      />
    </div>
  );
}

