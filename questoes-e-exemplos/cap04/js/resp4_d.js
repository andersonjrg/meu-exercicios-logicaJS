const frm = document.querySelector("form");
const resp1 = document.querySelector("h2");
const resp2 = document.querySelector("#outTipo");
frm.addEventListener("submit", (e) => {
    e.preventDefault();
    resp1.textContent=``;
    resp2.textContent=``;
    const a = Number(frm.inA.value);
    const b = Number(frm.inB.value);
    const c = Number(frm.inC.value);
    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0){
        resp1.textContent=`Por favor, digite apenas valores númericos e positivos.`
        return;
    }
    if (a >= (b + c) || b >= (a + c) || c >= (a + b)) {
        resp1.textContent=`Não é possível formar um triângulo com estes lados.`
        return;
    }
    resp1.textContent=`Estes lados podem formar um triângulo!`;
    const tipo = 
    a === b && b === c
    ?`Equilátero`
    : a === b || b === c || a === c
    ?`Isósceles`
    : `Escaleno`;
    resp2.textContent=`Tipo: ${tipo}`
})