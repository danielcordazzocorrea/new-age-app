import { View, Text, ActivityIndicator, Alert, Modal } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { colors } from "@/theme/colors"
import { Input } from "@/components/Input"
import { Button } from "@/components/Button"
import { Icon } from "@/components/Icon"

import { MaterialIcons } from "@expo/vector-icons"

import { styles } from "./styles"
import { useState, useEffect } from "react"
import axios from "axios"

import { ItemStorage, ItemStorageType } from "@/ItemStorage/ItemStorage"

type Stock = {
  symbol: string
  name: string
  price: number
  pl: number | null
  dy: number | null
  pvp: number | null
}


export default function Screen() {

    const [symbol, setSymbol] = useState("")
    const [stock, setStock] = useState<Stock | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [quantity, setQuantity] = useState("1")

    async function Show(){
        if (!symbol.trim()) {
            Alert.alert("Espaço vazio", "Coloque o código se alguma ação!")
            return
        }
        try{
            setLoading(true)
            setStock(null)
            setError(null)

            const { data } = await axios.get(
                `https://brapi.dev/api/quote/${symbol}`,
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

            const res = data.results[0]
            const stockData: Stock = {
                symbol: res.symbol,
                name: res.longName,
                price: res.regularMarketPrice,
                pl: res.priceEarnings ?? null,
                dy: res.defaultKeyStatistics?.dividendYield ?? null,
                pvp: res.defaultKeyStatistics?.priceToBook ?? null,
            }
            console.log(res)
            setStock(stockData)

        } catch (err) {
            console.log("Erro API:", err)
            setError("Erro ao carregar dados da ação")
        } finally {
            setLoading(false)
        }
    }

    function onCancel(){
        setSymbol("")
        setStock(null)
    }

    async function onAdd() {
        if (!(quantity.trim() !== "" && !isNaN(Number(quantity)))){
            return Alert.alert("Erro", "Coloque um valor válido")
        }
        const item: ItemStorageType = {
            id: Math.random().toString(36).substring(2, 9),
            name: stock.name,
            symbol: stock.symbol,
            price: stock.price,
            quantity: Number(quantity),
            total: Number(quantity) * Number(stock.price)
        }
        await ItemStorage.add(item)
        const response = await ItemStorage.get()
        setShowModal(false)
        Alert.alert("Sucesso!", "Ação adicionada com sucesso!")
        console.log(response)
    }
    return (
        <View style={ styles.container }>
            <LinearGradient
                style={styles.header}
                colors={[colors.blue[800], colors.blue[500]]}
            >
                <Text style={styles.title }>Olá investidor!</Text>
            </LinearGradient>
            <View style={ styles.bottom }>
                <Text style={styles.titlebottom}>Em que você quer investir hoje?</Text>   
                <Input placeholder="Coloque o código da ação" onChangeText={setSymbol} value={symbol}/>
                <Button title="Buscar ação" onPress={() => Show()}/>
            </View>
            <Modal visible={showModal} animationType="slide" backdropColor='#79797904'>
                <View style={ styles.modal }>
                    <Text style={ styles.titlestock }>Coloque quantas ações você quer simular:</Text>
                    <Input placeholder="Quantas ações você quer simular?" onChangeText={setQuantity} keyboardType="numeric" value={quantity}/>
                    <Button title="Confirmar" onPress={() => onAdd()}/>
                    <Button title="Fechar" onPress={() => setShowModal(false)}/>
                </View>
            </Modal>
            { 
            stock && error === null &&
                (
                    <View style={ styles.content }>
                        <View style={styles.stock}>
                            <View style={ styles.icons }>
                                <Icon name="add" size={27} onPress={() => setShowModal(true)}/>
                                <Icon name="cancel" size={20} onPress={() => onCancel()}/>
                            </View>
                            <Text style={ styles.titlestock }>{stock.name}</Text>
                            <Text>Preço: {stock.price}</Text>
                            <Text>P/L: {stock?.pl?.toFixed(2) ?? "-"}</Text>
                            <Text>Dividend Yield: {stock?.dy?.toFixed(2)}%</Text>
                            <Text>P/VP: {stock?.pvp?.toFixed(2)}</Text>
                        </View>
                    </View>
                ) 
            }
            {
                error && (
                    <View style={ styles.content }>
                        <View style={ styles.stock }>
                            <MaterialIcons name="error" size={24} color="red"/>
                            <Text style={styles.error}>{error}</Text>
                            <Text>Verifique se você colocou o código certo</Text>
                        </View>
                    </View>
                )
            }
        </View>
    )
}