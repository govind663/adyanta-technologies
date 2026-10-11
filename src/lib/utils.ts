import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes without conflicts.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Supported query parameter values.
 */
export type Params = Record<
  string,
  string | number | boolean | null | undefined
>;

/**
 * Create an updated query string while preserving existing parameters.
 * Null or undefined values remove the corresponding parameter.
 */
export function createQueryString(
  params: Params,
  searchParams: URLSearchParams = new URLSearchParams(),
): string {
  const newSearchParams = new URLSearchParams(searchParams.toString());

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) {
      newSearchParams.delete(key);
    } else {
      newSearchParams.set(key, String(value));
    }
  }

  return newSearchParams.toString();
}

/**
 * Format a date using the specified locale and options.
 */
export function formatDate(
  date: Date | string | number,
  opts: Intl.DateTimeFormatOptions = {},
  locale = "en-IN",
): string {
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
    ...opts,
  }).format(parsedDate);
}