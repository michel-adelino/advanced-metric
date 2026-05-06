import { Skeleton } from "@/components/ui/skeleton";

export function KpiCardSkeleton() {
  return (
    <div className="rounded-2xl glass p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-12" />
      </div>
      <Skeleton className="mt-4 h-8 w-32" />
      <Skeleton className="mt-2 h-3 w-20" />
      <Skeleton className="mt-4 h-12 w-full" />
    </div>
  );
}

export function SectionSkeleton({ height = 320 }: { height?: number }) {
  return (
    <div className="rounded-2xl glass p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-7 w-24" />
      </div>
      <Skeleton className="mt-5 w-full" style={{ height }} />
    </div>
  );
}
