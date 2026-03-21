const prompt = require("prompt-sync")();
const salario = Number(prompt("Salário(R$)"));
const tempo = Number(prompt("Tempo de contrato(anos)"))
const quadrienios = Math.floor(tempo/4);
const salarioFinal = salario + (quadrienios/100 * salario);
console.log(`
Quantidade de quadriênios: ${quadrienios}
Salário Final: R$${salarioFinal}`)