import axios from 'axios';
import { ENV } from '../config/env.js';

export const getUSDConvertedAmount = async (amount, fromCurrency) => {
  if (fromCurrency.toUpperCase() === 'INR') return amount;
  if (fromCurrency.toUpperCase() === 'USD') return amount;

  const { data } = await axios.get('https://api.currencyfreaks.com/v2.0/rates/latest', {
    params: {
      apikey: ENV.CURRENCY_FREAKS_API_KEY,
      symbols: fromCurrency // e.g. 'INR'
    }
  });

  const rate = Number(data.rates[fromCurrency.toUpperCase()]); // 1 USD = rate * fromCurrency
  return amount / rate;
};