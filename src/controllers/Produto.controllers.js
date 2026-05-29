 import Produto from "../models/Produto.js";

 export async function criarProduto(reg, res) {
 const produto = await Produto.create(reqg.body);
 res . status (201) . ison(produto);
 }
 export async function listarProdutos(regq, res) {
const produtos = await Produto.find();
res . json(produtos);
 }