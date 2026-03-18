import Produto from "../model/Produto"

export default class ProdutoService {

  constructor() {
  this.produtos = []
  this.id = 1
  console.log("Service criado")
}

  adicionarProduto(nome) {

  if (nome.trim().length < 3) {
    return { sucesso: false, mensagem: "Nome muito curto" }
  }

  const existe = this.produtos.some(
    p => p.nome.toLowerCase() === nome.toLowerCase()
  )

  if (existe) {
    return { sucesso: false, mensagem: "Produto duplicado" }
  }

  const produto = new Produto(this.id++, nome)
  this.produtos.push(produto)

  return { sucesso: true }
}

 listar() {
  return [...this.produtos]
}

 remover(id) {
  console.log("REMOVER FOI CHAMADO COM:", id)

  this.produtos = this.produtos.filter(p => p.id !== Number(id))

  console.log("LISTA DEPOIS:", this.produtos)
}

}