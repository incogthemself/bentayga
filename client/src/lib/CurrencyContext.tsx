import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Currency, CurrencyInfo } from "@shared/schema";

interface CurrencyContextType {
  currency: Currency;
  country: string;
  isLoading: boolean;
  convertPrice: (priceUSD: number) => number;
  formatPrice: (price: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currencyInfo, setCurrencyInfo] = useState<CurrencyInfo>({
    currency: { code: "USD", symbol: "$", rate: 1.0 },
    country: "United States",
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCurrency() {
      try {
        const response = await fetch("/api/currency");
        if (response.ok) {
          const data: CurrencyInfo = await response.json();
          setCurrencyInfo(data);
        }
      } catch (error) {
        console.error("Failed to fetch currency:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCurrency();
  }, []);

  const convertPrice = (priceUSD: number): number => {
    return priceUSD * currencyInfo.currency.rate;
  };

  const formatPrice = (price: number): string => {
    return `${currencyInfo.currency.symbol}${price.toFixed(2)}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency: currencyInfo.currency,
        country: currencyInfo.country,
        isLoading,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
