console.log("FUNCIONOU!!!")

function multiplicar() {
    let n1 = document.getElementById("n1").value //puxa o valor do input n1
    let n2 = document.getElementById("n2").value //puxa o valor do input n2
    let resultado = n1 * n2 //resultado = n1 * n2
    document.getElementById("resultado").value = resultado
}

function dividir() {
    let n1 = document.getElementById("n1").value //puxa o valor do input n1
    let n2 = document.getElementById("n2").value //puxa o valor do input n2
    let resultado = n1 / n2 //resultado = n1 / n2
    document.getElementById("resultado").value = resultado
}

function somar() {
    let n1 = document.getElementById("n1").value //puxa o valor do input n1
    let n2 = document.getElementById("n2").value //puxa o valor do input n2
    let resultado = parseFloat(n1) + parseFloat(n2) //resultado = n1 + n2
    document.getElementById("resultado").value = resultado
}

function subtrair() {
    let n1 = document.getElementById("n1").value //puxa o valor do input n1
    let n2 = document.getElementById("n2").value //puxa o valor do input n2
    let resultado = n1 - n2 //resultado = n1 - n2
    document.getElementById("resultado").value = resultado
}