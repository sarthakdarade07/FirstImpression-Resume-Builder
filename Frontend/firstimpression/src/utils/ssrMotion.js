export const ssrInitial = (initial) =>
  typeof window === "undefined" ? false : initial;
