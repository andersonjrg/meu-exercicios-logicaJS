const frm = document.querySelector("form")
const resp = document.querySelector("pre")
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const num = Number(frm.inNum.value)
    if(num<=0 || isNaN(num) || !Number.isInteger(num)){
        alert("Por favor, insira um número inteiro positivo válido.")
        inNum.focus()
        return
    }
    let divisores = "1"
    let somaDiv = 1
    for(let i=2; i<=num/2; i++){
        if(num % i === 0) {
            divisores += ", " + i
            somaDiv += i
        }
    }
    let tipo
    if(num === somaDiv){
        tipo = `é perfeito!`
    } else {
        tipo = `não é perfeito...`
    }
    let resp1 = `Divisores de ${num}: ${divisores}.
(Soma: ${somaDiv}).`
    let resp2 = `O número ${num} ${tipo}`
    resp.textContent= resp1 + "\n" + resp2
})