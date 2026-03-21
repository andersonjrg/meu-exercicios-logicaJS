const frm = document.querySelector("form");
const resp1 = document.querySelector("h2");
const resp2 = document.querySelector("h3");
frm.addEventListener("submit", (e) => {
    e.preventDefault(e);
    resp1.textContent="";
    resp2.textContent="";
    const vel = Number(frm.inVel.value);
    const lim = Number(frm.inLim.value);
    if(isNaN(vel) || vel <= 0) {
        resp1.textContent=`Insira uma velocidade válida`;
        frm.inVel.focus();
        return;
    }
        if(isNaN(lim) || lim <= 0) {
        resp1.textContent=`Insira um limite válido`;
        frm.inLim.focus();
        return;
    }
    resp1.textContent=`Velocidade verificada!`
    if (vel <= lim){
        resp2.textContent=`Sem multa!`
        return;
    } else if (vel <= 6/5 * lim ) {
        resp2.textContent=`Multa Leve!`;
        return;
    } else {
        resp2.textContent=`Multa Grave!`
        return;
    }
})