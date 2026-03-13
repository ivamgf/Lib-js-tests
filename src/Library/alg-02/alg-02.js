// Algorithm 02

function converterMoeda(valorUSD, cotacao) {

  const valorBRL = valorUSD * cotacao;

  return {
    valorUSD: Number(valorUSD.toFixed(2)),
    cotacao: Number(cotacao.toFixed(2)),
    valorBRL: Number(valorBRL.toFixed(2))
  };

}

// exemplo de uso
const produto = converterMoeda(50, 5.20);

console.log("Valor em dólar: $", produto.valorUSD);
console.log("Cotação do dólar: R$", produto.cotacao);
console.log("Valor em reais: R$", produto.valorBRL);

// EXPORTAÇÃO PARA O JEST
module.exports = converterMoeda;