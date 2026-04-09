// Feito por
//  Lucas Brulezzi dos Santos

import React from "react";
import { View, StyleSheet } from "react-native";
import CartaoPerfil from "./components/CartaoPerfil";

export default function App() {

  // as informações q aparecem dentro de perfil
  const perfil = {
    nome: "Mateus Redivo",
    profissao: "Professor",
    cidade: "São Paulo, SP",
    email: "mateus.redivo@email.com",
  };

  return (
    // chama o bloco de cartão perfil onde esta as informações
    <View style={styles.screen}>
      <CartaoPerfil
        nome={perfil.nome}
        profissao={perfil.profissao}
        cidade={perfil.cidade}
        email={perfil.email}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#181A1B",
  },
});
