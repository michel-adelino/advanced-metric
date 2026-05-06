"use client";

import dynamic from "next/dynamic";
import { KpiCardSkeleton, SectionSkeleton } from "@/components/dashboard/dashboard-skeleton";

const Dashboard = dynamic(
  () => import("@/components/dashboard/dashboard").then((m) => m.Dashboard),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen w-full">
        <div className="hidden lg:block w-60 shrink-0 border-r border-border/60" />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-30 flex h-[120px] items-center border-b border-border/60 bg-background/40 px-6 backdrop-blur-xl" />
          <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <KpiCardSkeleton key={i} />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <SectionSkeleton height={320} />
                </div>
                <div className="lg:col-span-4">
                  <SectionSkeleton height={320} />
                </div>
              </div>
              <SectionSkeleton height={420} />
              <SectionSkeleton height={360} />
            </div>
          </main>
        </div>
      </div>
    ),
  }
);

export default function Page() {
  return <Dashboard />;
}
