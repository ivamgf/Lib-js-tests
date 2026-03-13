// Algorithm 06

function calcularTempoProducao(quantidadePecas, maquinas = 1) {

  const producaoPorHora = 15;

  const producaoTotalHora = producaoPorHora * maquinas;

  const horasNecessarias = quantidadePecas / producaoTotalHora;

  return {
    quantidadePecas: quantidadePecas,
    maquinas: maquinas,
    producaoPorHoraTotal: producaoTotalHora,
    horasNecessarias: Number(horasNecessarias.toFixed(2))
  };
}

// exemplo de uso
const resultado = calcularTempoProducao(150, 1);

console.log("Peças:", resultado.quantidadePecas);
console.log("Máquinas:", resultado.maquinas);
console.log("Produção por hora:", resultado.producaoPorHoraTotal);
console.log("Horas necessárias:", resultado.horasNecessarias);

module.exports = calcularTempoProducao;