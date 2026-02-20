import { StyleSheet } from "react-native";
import { colors } from "@/theme/colors"

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        backgroundColor: colors.blue[500],
        padding: 20,
        borderRadius: 20,
    }, 
    text: {
        color: "white",
        textAlign: "center",
    }
})