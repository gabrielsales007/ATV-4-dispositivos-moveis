import React, { useState, useRef } from "react"
import { View, TextInput, Button, FlatList, Text, StyleSheet, Pressable, Image, Alert } from "react-native"
import ProdutoViewModel from "../viewmodel/ProdutoviewModel"

export default function HomeView() {

  const viewModel = useRef(new ProdutoViewModel()).current

  const [nome, setNome] = useState("")
  const [produtos, setProdutos] = useState([])

  function adicionar() {
    const resultado = viewModel.adicionarProduto(nome)

    if (resultado.sucesso) {
      setProdutos([...viewModel.obterProdutos()])
      setNome("")
    } else {
      alert(resultado.mensagem)
    }
  }

  function removerProduto(id) {
    console.log("CLICOU NO BOTÃO", id)
    viewModel.removerProduto(id)
  }

  return (
    <View style={styles.container}>

      <View style={styles.tituloContainer}>
        <Text style={styles.titulo}>Lista de produtos</Text>

        <View style={styles.linhaLogos}>
          <Image source={require("../assets/vasco-da-gama-logo-png_seeklogo-147635.png")} style={styles.logo}/>
          <Image source={require("../assets/vasco-da-gama-logo-png_seeklogo-147635.png")} style={styles.logo}/>
          <Image source={require("../assets/vasco-da-gama-logo-png_seeklogo-147635.png")} style={styles.logo}/>
        </View>

        <View style={styles.containervasco}>
          <Text style={styles.txtvasco}>O MELHOR TIME DO BRASIL!</Text>
        </View>

      </View>

      <TextInput
        placeholder="Digite o produto"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <Button title="Adicionar" onPress={adicionar} />

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.item}>{item.nome}</Text>

            <Pressable 
                style={styles.botaoExcluir} 
                onPress={() => removerProduto(item.id)}
                >
                <Text style={styles.textoBotao}>🗑️</Text>
            </Pressable>
          </View>
        )}
      />

    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    padding: 8,
    backgroundColor: "#d3d3d3"
  },

  linhaLogos: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%"
  },

  containervasco: {
    flexDirection: "row",
    justifyContent: "center"
  },

  txtvasco: {
    color: "white",
    fontSize: 19
  },

  logo: {
    width: 30,
    height: 30,
    resizeMode: "contain"
  },

  tituloContainer: {
    backgroundColor: "black",
    padding: 10,
    marginBottom: 10
  },

  titulo: {
    fontSize: 40,
    textAlign: "center",
    color: "white"
  },

  botaoExcluir: {
    padding: 8,
    borderRadius: 6
  },

  textoBotao: {
    color: "white",
    fontWeight: "bold"
  },

  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10
  },

  input: {
    borderWidth: 2,
    borderRadius: 10,
    marginBottom: 10,
    padding: 10
  },

  item: {
    fontSize: 18
  }

})