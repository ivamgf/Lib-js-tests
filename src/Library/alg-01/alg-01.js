// Algorithm 01

function calcularJurosCompostos(valorInicial, meses) {

  const taxa = 0.015;

  const valorFinal = valorInicial * Math.pow((1 + taxa), meses);

  const juros = valorFinal - valorInicial;

  return {
    valorInicial: valorInicial,
    meses: meses,
    valorFinal: Number(valorFinal.toFixed(2)),
    juros: Number(juros.toFixed(2))
  };
}

// exemplo de uso
const investimento = calcularJurosCompostos(1000, 12);

console.log("Valor inicial:", investimento.valorInicial);
console.log("Meses:", investimento.meses);
console.log("Valor final:", investimento.valorFinal);
console.log("Juros obtidos:", investimento.juros);

// EXPORTAÇÃO PARA O JEST
module.exports = calcularJurosCompostos;