import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const padTo2Digits = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  return `${padTo2Digits(minutes)}:${padTo2Digits(seconds)}`;
}
