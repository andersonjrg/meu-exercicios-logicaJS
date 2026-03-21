const frm = document.querySelector("form")
const resp = document.querySelector("pre")
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    let num = Number(frm.inNum.value)
    const anos = Number(frm.inAnos.value)
    if( num <2 || isNaN(num)){
        alert("Por favor, insira um número válido(mínimo:2)")
        frm.inNum.focus()
        return
    }
    if(isNaN(anos)) {
        alert("Por favor, insira um ano válido")
        frm.inAno.focus()
        return
    } 
        resp.textContent = ``
        resp.textContent += ` 1º ano: ${num} Chinchilas`
    for(let i=2; i <= anos; i++){
        num = num * 3
        let anoFormatado = String(i).padStart(2, " ");
        let numFormatado = num.toLocaleString('pt-BR')
        resp.textContent += "\n" + anoFormatado + "º ano: " + numFormatado + " Chinchilas"
    }
})