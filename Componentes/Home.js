import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";

export default function Home({ Rotulo, erro, setValor, secureTextEntry }) {
return (
    <View style={styles.container}>
        <Text style={styles.label}>{Rotulo}</Text>
        <TextInput
            style={styles.input}
            placeholder={Rotulo}
            value={valor}
            onChangeText={setValor}
            secureTextEntry={secureTextEntry}
        />
        {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
);
}
const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 5,
        padding: 10,
    },
    erro: {
        color: "red",
        fontSize: 14,
        marginTop: 5,
    },
});