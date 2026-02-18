import { View, Text, ActivityIndicator } from "react-native"
import { useEffect, useState } from "react"
import { Button } from "@/components/Button"
import { router } from "expo-router"
import axios from "axios"

type Stock = {
  symbol: string
  company_name: string
  price: number
  change_percent: number
  dividend_yield: number
}

export default function API() {
  const [stock, setStock] = useState<Stock | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function loadStock() {
    try {
      const { data } = await axios.get(
        "https://api.hgbrasil.com/finance/stock_price",
        {
          params: {
            key: "6b0843e5", // <-- coloque sua chave
            symbol: "PETR4",
          },
        }
      )

      console.log("Resposta HG:", JSON.stringify(data, null, 2))

      if (!data || data.error) {
        throw new Error("Resposta inválida da API")
      }

      const stockData =
        data?.results?.PETR4 ||
        data?.results?.["PETR4"] ||
        data?.results?.[0]

      if (!stockData) {
        throw new Error("Dados da ação não encontrados")
      }

      setStock(stockData)
    } catch (err: any) {
      console.log("Erro API:", err)
      setError("Erro ao carregar dados da ação")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStock()
  }, [])

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
        <Text>{error}</Text>
        <Button title="Voltar" onPress={() => router.back()} />
      </View>
    )
  }

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 50 }}>
      <Text>Empresa: {stock?.company_name}</Text>
      <Text>Preço: R$ {stock?.price}</Text>
      <Text>Variação: {stock?.change_percent}%</Text>
      <Text>Dividend Yield: {stock?.dividend_yield}%</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  )
}
