import { MaterialIcons } from "@expo/vector-icons"
import { TouchableOpacity, TouchableOpacityProps } from "react-native"

type Props = TouchableOpacityProps & {
    name: keyof typeof MaterialIcons.glyphMap
    color?: string
    size?: number
}

export function Icon({name, color, size, ...rest}: Props){
    return(
        <TouchableOpacity {...rest}>  
            <MaterialIcons name={name} color={color} size={size}/>
        </TouchableOpacity>
    )
}
