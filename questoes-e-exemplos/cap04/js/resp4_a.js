const frm = document.querySelector("form");
const resp1 = document.querySelector("h2");
const resp2 = document.querySelector("h3");
frm.addEventListener("submit", (e) => {
    e.preventDefault();
    resp1.textContent="";
    resp2.textContent="";
    const num = Number(frm.inNum.value);
    if(isNaN(num) || !Number.isInteger(num) || num < 1) {
        resp1.textContent="Número inválido";
        frm.inNum.focus();
        return;
    }
        resp1.textContent="Verificação Concluída!"
    if ((num % 2) === 0) {  
        resp2.textContent=`O número ${num} é par!`;
        frm.inNum.focus();
        return;
    } else {
        resp2.textContent=`O número ${num} é ímpar!`;
        frm.inNum.focus();
        return;
    }
})