import type { Currency, CurrencyInfo } from "@shared/schema";

const EXCHANGE_RATES = {
  USD: 1.0,
  GBP: 0.79,
  EUR: 0.92,
};

const CURRENCY_SYMBOLS = {
  USD: "$",
  GBP: "£",
  EUR: "€",
};

export async function getCurrencyFromIP(ip: string): Promise<CurrencyInfo> {
  try {
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,countryCode`);
    const data = await response.json();

    if (data.status === 'success') {
      const countryCode = data.countryCode;
      let currencyCode: "USD" | "GBP" | "EUR" = "USD";

      if (countryCode === 'GB') {
        currencyCode = 'GBP';
      } else if (['AT', 'BE', 'CY', 'EE', 'FI', 'FR', 'DE', 'GR', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'SK', 'SI', 'ES'].includes(countryCode)) {
        currencyCode = 'EUR';
      } else {
        currencyCode = 'USD';
      }

      return {
        currency: {
          code: currencyCode,
          symbol: CURRENCY_SYMBOLS[currencyCode],
          rate: EXCHANGE_RATES[currencyCode],
        },
        country: data.country,
      };
    }
  } catch (error) {
    console.error('Error fetching geolocation data:', error);
  }

  return {
    currency: {
      code: 'USD',
      symbol: '$',
      rate: 1.0,
    },
    country: 'United States',
  };
}

export function convertPrice(priceInUSD: number, targetCurrency: "USD" | "GBP" | "EUR"): number {
  return priceInUSD * EXCHANGE_RATES[targetCurrency];
}

export function formatPrice(price: number, currency: Currency): string {
  return `${currency.symbol}${price.toFixed(2)}`;
}
