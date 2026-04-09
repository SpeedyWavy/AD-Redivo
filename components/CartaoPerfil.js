// Feito por
//  Lucas Brulezzi dos Santos

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function CartaoPerfil({ nome, profissao, cidade, email }) {
  const handleEnviar = () => {
    Alert.alert("E-mail enviado para: " + email);
  };

  return (
    <View style={styles.screen}>
      {/* bloco geral do perfil */}
      <View style={styles.perfil}>
        {/* div onde fica o Prop do nome */}
        <Text style={styles.nome}>{nome}</Text>

        {/* div q mostra o prop de Profissao */}
        <View style={styles.linha}>
          <Text style={styles.titulo}>Profissao:</Text>
          <Text style={styles.valor}>{profissao}</Text>
        </View>

        {/* div q mostra o prop de Cidade */}
        <View style={styles.linha}>
          <Text style={styles.titulo}>Cidade/Regiao</Text>
          <Text style={styles.valor}>{cidade}</Text>
        </View>

        {/* div q mostra o prop de Email */}
        <View style={styles.linha}>
          <Text style={styles.titulo}>Email</Text>
          <Text style={styles.valor}>{email}</Text>
        </View>

        {/* botao de enviar */}
        <View style={styles.enviar}>
          <TouchableOpacity
            style={styles.botao}
            activeOpacity={0.7}
            onPress={handleEnviar}
          >
            <Text style={styles.botaoTexto}>Enviar E-Mail</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    minHeight: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#181A1B",
  },
  perfil: {
    width: "33.3%",
    height: "40%",
    backgroundColor: "#2c2c2c",
    borderRadius: 15,
    alignItems: "center",
    color: "#fff",
    shadowColor: "#000000af",
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },
  nome: {
    fontSize: 35,
    marginTop: "2%",
    color: "#fff",
    fontFamily: "Arial",
    fontWeight: "700",
  },
  linha: {
    marginTop: "5%",
    height: "10%",
    width: "80%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titulo: {
    fontSize: 20,
    color: "#e0e0e0",
    fontFamily: "Arial",
  },
  valor: {
    paddingTop: 3,
    color: "#ffffff",
    fontFamily: "Arial",
  },
  enviar: {
    width: "40%",
    height: "15%",
    marginTop: "5%",
    borderRadius: 20,
    backgroundColor: "#fff",
    shadowColor: "#ffffff56",
    shadowOffset: { width: 8, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  botao: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  botaoTexto: {
    fontSize: 20,
    color: "#000",
    fontFamily: "Arial",
  },
});
