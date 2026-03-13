// Algorithm 05

function dividirLucro(lucroTotal) {

  const socios = 3;

  const valorPorSocio = lucroTotal / socios;

  return {
    lucroTotal: Number(lucroTotal.toFixed(2)),
    quantidadeSocios: socios,
    valorPorSocio: Number(valorPorSocio.toFixed(2))
  };
}

// exemplo de uso
const resultado = dividirLucro(9000);

console.log("Lucro total:", resultado.lucroTotal);
console.log("Quantidade de sócios:", resultado.quantidadeSocios);
console.log("Valor para cada sócio:", resultado.valorPorSocio);

module.exports = dividirLucro;