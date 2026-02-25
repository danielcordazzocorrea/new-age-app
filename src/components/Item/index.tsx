import { View, Text, TouchableOpacityProps } from "react-native"
import { Icon } from "@/components/Icon"

import { styles } from "./styles"

import { ItemStorage } from "@/ItemStorage/ItemStorage"

type Props ={
    name: string
    quantity: number
    price: number
    total: number
    onRemove: () => void
}
export function Item({name, quantity, price, total, onRemove}: Props){
    return (
        <View style={ styles.container }>
            <View style={{ flex: 1}}>
                <Text style={ styles.title }>{name}</Text>
                <Text>Quantidade: {quantity}</Text>
                <Text>Preço: {price}</Text>
                <Text>Total: {total}</Text>
            </View>
            <Icon name="delete" size={30} onPress={onRemove} color="red"/>
        </View>
    )
}