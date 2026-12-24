// Pages at the same path with and without /en. The solutions have their own English path; blog, services and policies exist once.
const BOTH = ["/", "/workshop"];

export const hasBothLanguages = (pathname: string) =>
  BOTH.includes(pathname.replace(/^\/en(?=\/|$)/, "").replace(/\/$/, "") || "/");

// Policies hold both languages at one address: the text changes in place.
export const changesInPlace = (pathname: string) => /^\/(terms-of-service|privacy-policy|cookie-policy)\/?$/.test(pathname);
