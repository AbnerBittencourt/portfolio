import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

export function useEnhanced() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
