import Ionicons from "@react-native-vector-icons/ionicons"
import { useColorScheme } from "react-native";

interface Props {
    iconName: string;
    size?: number;
    color?: string;
    white?: boolean;
}


export const MyIcon = ( { iconName, size = 30, color = "black" }:Props ) => {

  const colorScheme = useColorScheme()

  return (
    <Ionicons name={iconName} size={ size } color={ colorScheme === "dark" ? "white" :  color }/>
  )
}
