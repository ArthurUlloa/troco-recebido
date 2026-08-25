const valorProduto = document.getElementById("preco")
const valorRecebido = document.getElementById("recebido")
const valorQuantidade = document.getElementById("quant")
const button = document.querySelector("button")
let resultado

button.addEventListener("click", calcular)

function calcular() {
    let preco = Number(valorProduto.value);
    let recebido = Number(valorRecebido.value);
    let quantidade = Number(valorQuantidade.value);

    let total = preco * quantidade;
    let resultado = total - recebido;

    if (resultado > 0) {
        alert("Está faltando R$ " + resultado);
    } 
    else {
        alert("O troco será R$ " + Math.abs(resultado));
    }
}