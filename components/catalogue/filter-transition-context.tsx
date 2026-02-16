"use client";

import { createContext, useContext, useTransition } from "react";

const FilterTransitionContext = createContext<{
  startTransition: (fn: () => void) => void;
  isPending: boolean;
}>({ startTransition: (fn) => fn(), isPending: false });

export function FilterTransitionProvider({ children }: { children: React.ReactNode }) {
  const [isPending, startTransition] = useTransition();
  return (
    <FilterTransitionContext.Provider value={{ startTransition, isPending }}>
      {children}
    </FilterTransitionContext.Provider>
  );
}

export function useFilterTransition() {
  return useContext(FilterTransitionContext);
}
