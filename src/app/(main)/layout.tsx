import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ClerkUserButton } from "../../components/clerk-user-button";
import { Sidebar } from "lucide-react";

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  const { userId, has } = await auth();
  if (!userId) {
    redirect("/sign-in");
  }
  const isPaidUser = has({ plan: "pro_max" });

  const navItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Monitoring", href: "/monitoring" },
    { label: "Settings", href: "/settings" },
    
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <aside className="hidden shrink-0 md:block md:w-64">
          <nav className="sticky top-6 flex max-h-[calc(100vh-3rem)] flex-col rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg backdrop-blur">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6c47ff]/15 ring-1 ring-[#6c47ff]/30">
                <Sidebar className="h-5 w-5 text-[#6c47ff]" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide">Execos</div>
                <div className="text-xs text-slate-400">Workspace</div>
              </div>
            </div>

            <div className="my-4 h-px w-full bg-white/10" />

            <ul className="flex flex-1 flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c47ff]/60"
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xs text-slate-500 transition group-hover:text-slate-300">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <Link
                href="/"
                className="block w-full rounded-xl bg-[#6c47ff] px-4 py-2 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#5b3ef0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c47ff]/60"
              >
                Home
              </Link>
              <p className="mt-3 text-center text-xs text-slate-400">
                {isPaidUser ? "Pro plan active" : "Free plan"}
              </p>

              <div className="mt-4 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <ClerkUserButton isPro={isPaidUser} />
              </div>
            </div>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur sm:p-7">
            {children}
          </div>
          
        </main>
      </div>
    </div>
  );
}