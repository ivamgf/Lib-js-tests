// Algorithm 04

function calcularVendaComFrete(valorProdutos) {

  const frete = 20;

  const valorTotal = valorProdutos + frete;

  return {
    valorProdutos: Number(valorProdutos.toFixed(2)),
    frete: Number(frete.toFixed(2)),
    valorTotal: Number(valorTotal.toFixed(2))
  };
}

// exemplo de uso
const compra = calcularVendaComFrete(150);

console.log("Valor dos produtos:", compra.valorProdutos);
console.log("Frete:", compra.frete);
console.log("Valor total da compra:", compra.valorTotal);

module.exports = calcularVendaComFrete;