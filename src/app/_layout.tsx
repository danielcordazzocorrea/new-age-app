import { Tabs } from "expo-router"
import { MaterialIcons } from "@expo/vector-icons"

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Procurar",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="search" size={size} color={color}/>
                    )
                }}
            />  
            <Tabs.Screen
                name="stocks"
                options={{
                    title: "Minhas ações",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="attach-money" size={size} color={color}/>
                    )
                }}
            />
        </Tabs>
    )
}