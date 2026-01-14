import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function formatViews(views: number): string {
  if (views < 1000) return views.toString();
  if (views < 1_000_000) return (views / 1000).toFixed(1) + 'K';
  return (views / 1_000_000).toFixed(1) + 'M';
}

export function parseServerActionRequest<T>(response: T) {
  return JSON.parse(JSON.stringify(response));
}