frm = document.querySelector("form")
resp = document.querySelector("h3")
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    const fruta = frm.inFruta.value
    const num = Number(frm.inNum.value)
    for (let i = 1; i <= num; i++){
resp.textContent = resp.textContent + fruta + "\n"
    }
})