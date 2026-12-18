import { useState } from 'react';

// Memoized formatCurrency hook - avoids creating new Intl.NumberFormat on every render
export const useFormatCurrency = (privacyMode: boolean) => {
  const [formatFn, setFormatFn] = useState(() => {
    return (amount: number) => {
      if (privacyMode) return '₹ •••••';
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };
  });

  return formatFn;
};