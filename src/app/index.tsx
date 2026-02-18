import { View, Text } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { colors } from "@/theme/colors"
import { Input } from "@/components/Input"
import { Button } from "@/components/Button"
import { router } from "expo-router"
import { styles } from "./styles"

export default function Screen() {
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
                <Input placeholder="Teste"/>
                <Button title="API" onPress={() => router.push("teste")}/>
            </View>
        </View>
    )
}