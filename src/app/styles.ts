import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white"
    },
    header: {
        height: "25%",
        justifyContent: "flex-end",
        paddingVertical: 40,
        paddingHorizontal: 10,
    },
    bottom: {
        flex: 1,
        backgroundColor: "#eaeaea",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -24, // sobe pra encaixar no gradiente
        padding: 20,
    },
    title: {
        color: "white",
        fontSize: 24,
    },
    titlebottom: {
        textAlign: "center",
        fontSize: 20,
    }   
})