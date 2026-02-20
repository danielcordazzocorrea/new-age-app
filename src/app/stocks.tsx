import { View, Text, ActivityIndicator, Alert, Modal } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

import { colors } from "@/theme/colors"
import { styles } from "./styles"

export default function Stocks() {
  return (
     <View style={ styles.container }>
                <LinearGradient
                    style={styles.header}
                    colors={[colors.blue[800], colors.blue[500]]}
                >
                    <Text style={styles.title }>Minhas Ações:</Text>
                </LinearGradient>
                <View style={ styles.bottom }>
                    <Text style={styles.titlebottom}>Resultado:</Text>   
                </View>
            </View>
  )
}
