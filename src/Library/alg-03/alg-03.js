// Algorithm 03

function calcularImposto(preco) {

  let percentual = 0;

  if (preco <= 50) {
    percentual = 0.05;
  } else if (preco <= 100) {
    percentual = 0.08;
  } else if (preco <= 500) {
    percentual = 0.12;
  } else if (preco <= 1000) {
    percentual = 0.15;
  } else {
    percentual = 0.18;
  }

  const valorImposto = preco * percentual;
  const precoFinal = preco + valorImposto;

  return {
    precoOriginal: Number(preco.toFixed(2)),
    percentualImposto: percentual,
    valorImposto: Number(valorImposto.toFixed(2)),
    precoFinal: Number(precoFinal.toFixed(2))
  };
}

// exemplo de uso
const produto = calcularImposto(200);

console.log("Preço original:", produto.precoOriginal);
console.log("Percentual de imposto:", produto.percentualImposto * 100 + "%");
console.log("Valor do imposto:", produto.valorImposto);
console.log("Preço final:", produto.precoFinal);

// EXPORTAÇÃO PARA O JEST
module.exports = calcularImposto;