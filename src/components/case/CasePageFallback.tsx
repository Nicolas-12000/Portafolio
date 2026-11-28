import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/Skeleton";

/** Mientras resuelve `params` en navegación parcial (DESIGN.md §8). */
export function CasePageFallback() {
  return (
    <article
      className="case-page pt-12 pb-10 lg:pt-20 lg:pb-12"
      aria-busy="true"
      aria-live="polite"
    >
      <Container className="flex flex-col gap-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-28" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <Skeleton className="h-12 w-full max-w-lg" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </Container>
      <Container className="mt-16 grid gap-12 border-t border-line pt-12 lg:mt-24 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <Skeleton className="hidden h-48 lg:block" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </Container>
    </article>
  );
}
