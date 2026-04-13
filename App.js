import React from "react";
import {NavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";
import home from "./Componentes/Home.js";
import CadList from "./Cad-List/Cad-list.js";

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={home}/>
                <Stack.Screen name="CadList" component={CadList}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}