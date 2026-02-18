import { api } from "./api"

const API_KEY = "6b0843e5"

export async function getStock(symbol: string) {
  const { data } = await api.get(
    `/finance/stock_price?key=${API_KEY}&symbol=${symbol}`
  )

  return data.results[symbol]
}
