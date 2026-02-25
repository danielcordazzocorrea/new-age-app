import { View, Text, FlatList, ActivityIndicator } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Item } from "@/components/Item"
import { ItemStorage, ItemStorageType } from "@/ItemStorage/ItemStorage"
import { useState, useCallback } from "react"

import { useFocusEffect } from "expo-router"

import axios from "axios"

import { colors } from "@/theme/colors"
import { styles } from "./styles"

export default function Stocks() {

  const [items, setItems] = useState<ItemStorageType[]>()
  const [total, setTotal] = useState("")
  const [loading, setLoading] = useState(true)
  const [result, setResult] = useState("")

  async function everyFunction() {
    await getItems()
    await calculate()
    await getStocks()
    setLoading(false)
  }
  async function getItems() {
    try{
      const response = await ItemStorage.get()
      console.log(response)
      setItems(response) 
    } catch (error) {
      console.error("Erro ao carregar itens:", error)
    }
  }

  async function onRemove(id: string) {
      try {
        await ItemStorage.remove(id)
        await everyFunction()
      } catch (error) {
        console.error("Erro ao apagar item")
      }
  }

  async function calculate() {
    const response = await ItemStorage.get()
    var soma = 0
    response.map(item => soma += item.total)
    console.log("Saldo atual:", soma)
    
    setTotal(soma.toFixed(2))
    return soma
  }


  async function getStocks() {
    const response = await ItemStorage.get()
    var totalResult = 0
    if (response.length > 0){
      for (const item of response){
      try{
        const { data } = await axios.get(
        `https://brapi.dev/api/quote/${item.symbol}`,
                {
                    params: {
                        modules: "summaryProfile,defaultKeyStatistics,financialData",
                        token: process.env.EXPO_PUBLIC_API_TOKEN
                    },
                }
            )

            if (!data?.results?.length){
                throw new Error("Resposta inválida da API")
            }

            const res = data.results[0].regularMarketPrice * item.quantity
            totalResult += res

      } catch (error){
        console.log("Erro API", error)
      }
    }
    console.log(totalResult)
    const stocks = await calculate()
    const finalResult = stocks - totalResult
    setResult(finalResult.toFixed(2))
    }else{
      const finalResult = 0
      setResult(finalResult.toFixed(2))
    }
    
  }
  

  useFocusEffect(
    useCallback(() => {
      everyFunction()
    }, [])
  )

  if (loading){
    return(
      <View style={ styles.loading }>
        <ActivityIndicator size="large" />
      </View>
    )
  }else{
     return (
     <View style={ styles.container }>
          <LinearGradient
              style={styles.header}
              colors={[colors.blue[800], colors.blue[500]]}
          >
            <Text style={styles.title }>Minhas Ações:</Text>
        </LinearGradient>
        <View style={ styles.bottom }>
          <View>
            <Text style={styles.titlebottom}>Resultado total das ações:</Text> 
            <View style={ styles.results }>
              <View style={ styles.result}>
                <Text style={styles.resultText}>Total Investido:</Text>
                <Text style={styles.resultText}>R${ total }</Text>
              </View>
              <View style={ styles.result }>
                <Text style={styles.resultText}>Resultado</Text>
                <Text style={{ color: Number(result) >= 0 ? "green" : "red", textAlign: "center" }}>
                  R${ result }
                </Text>
              </View>
            </View>
          </View>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => 
              <Item name={item.name} quantity={item.quantity} price={item.price} total={item.total} onRemove={() => onRemove(item.id)}/>
            }
            
          />  
        </View>
        {
        loading && <View style={ styles.loading }>
            <ActivityIndicator size="large" />
        </View>
      }
      </View>
  )
  }
}
