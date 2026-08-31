const button = document.querySelector("button")
const inputPreco = document.getElementById("preco")
const inputQuantidade = document.getElementById("quantidade")
const inputDinheiroRecebido = document.getElementById("dinheiroRecebido")
const paragrafoResultado = document.getElementById("resultado")

button.onclick = calcularTroco

function calcularTroco() {
    const preco = inputPreco.valueAsNumber
    const quantidade = inputQuantidade.valueAsNumber
    const dinheiroRecebido = inputDinheiroRecebido.valueAsNumber
    
    if (inputPreco.value === "" || inputQuantidade.value === "" || inputDinheiroRecebido.value === "") {
        alert("Preencha todos os campos, infeliz!!")
        return
    }

    const valorTotalDaCompra = preco * quantidade
    
    if (dinheiroRecebido >= valorTotalDaCompra) {
        const troco = dinheiroRecebido - valorTotalDaCompra
        const trocoConvertidoAmem = troco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        paragrafoResultado.textContent = `Troco: ${trocoConvertidoAmem}`
    } else {
        const dinheiroFaltando = valorTotalDaCompra - dinheiroRecebido
        const dinheiroFaltandoConvertidoAleluia = dinheiroFaltando.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
        paragrafoResultado.textContent = `Dinheiro insuficiente, diabos. Contribua com mais ${dinheiroFaltandoConvertidoAleluia}.`
    }
}
   border-width: 90px;
}