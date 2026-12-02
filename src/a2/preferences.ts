import { useState } from "react";

export function useLocalPreference<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) as T : fallback;
    } catch {
      return fallback;
    }
  });

  function update(next: T) {
    setValue(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* Works for the current page. */ }
  }

  return [value, update] as const;
}

export const currencies = {
  USD: { rate: 1, label: "US dollar" },
  EUR: { rate: 0.86, label: "Euro" },
  CNY: { rate: 7.10, label: "Chinese yuan" },
};
export type Currency = keyof typeof currencies;

export function useCurrency() {
  return useLocalPreference<Currency>("a2-currency", "USD");
}

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency, maximumFractionDigits: 0,
  }).format(amount * currencies[currency].rate);
}
