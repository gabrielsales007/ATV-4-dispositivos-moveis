import ProdutoService from "../service/ProdutoService"

export default class ProdutoViewModel {

  constructor() {
    this.service = new ProdutoService()
  }

  adicionarProduto(nome) {
    if (!nome || nome.trim() === "") {
      return { sucesso: false, mensagem: "Nome vazio" }
    }

    const nomeLimpo = nome.trim()
    return this.service.adicionarProduto(nomeLimpo)
  }

  obterProdutos() {
    return this.service.listar()
  }

  removerProduto(id) {
    this.service.remover(id)
  }
}