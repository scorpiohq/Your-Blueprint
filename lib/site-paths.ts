/** Soft landing (ex–/landing2) — canonical marketing routes. */
export const HOME_PATH = "/";
export const FORM_PATH = "/form";
export const BLOG_PATH = "/blog";
export const POLICIES_PATH = "/policies";
export const SIGNIN_PATH = "/signin";

export function isSoftMarketingHome(basePath: string) {
  return basePath === HOME_PATH || basePath === "/landing2";
}