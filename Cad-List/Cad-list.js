import React from "react";
import { View, TextInput, StyleSheet } from "react-native";

const CustomInput = ({ Valor, setValor, produto, erro }) => {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder={produto}  
                value={Valor}
                onChangeText={setValor}
                secureTextEntry={secureTextEntry}
            />
            {erro && <Text style={styles.erro}>{erro}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 10,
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