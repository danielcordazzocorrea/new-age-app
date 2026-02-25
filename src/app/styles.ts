import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#eaeaea"
    },
    header: {
        justifyContent: "flex-end",
        paddingTop: 150,
        paddingBottom: 50,
        paddingHorizontal: 20,
    },
    bottom: {
        flex: 1,
        backgroundColor: "#eaeaea",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -24, 
        padding: 30,
    },
    title: {
        color: "white",
        fontSize: 24,
    },
    titlebottom: {
        textAlign: "center",
        fontSize: 20,
    },
    loading: {
        flex: 1,
        backgroundColor: "#eaeaea", 
        justifyContent: "center", 
        alignItems: "center" 
    }, 
    content: {
        flex: 1,
        padding: 20, 
        justifyContent: "center",
        alignItems: "center",
    },
    stock: {
        backgroundColor: "white",
        padding: 20,
        marginTop: -100,
        borderRadius: 20,
    },
    icons: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    titlestock: {
        fontSize: 20,
    },
    modal: {
        position: 'absolute',
        height: '70%',
        width: '100%',
        top: '30%',
        backgroundColor: '#eaeaea',
        padding: 30,
        borderTopEndRadius: 20,
        borderTopStartRadius: 20,
        gap: 10,
    },
    error: {
        fontSize: 20,
        marginVertical: 10,
    },
    result: {
        backgroundColor: "white",
        borderRadius: 20,
        margin: 5,
        height: 100,
        width: 150,
        justifyContent: "center",
    },
    results: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
    },
    resultText: {
        textAlign: "center",
    }
})