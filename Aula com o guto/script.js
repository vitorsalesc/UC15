//alert("seja bem vindo ao meu primeiro site usando javascript")
//alert("estou aprendendo ainda, mas ja estou conseguindo fazer algumas coisas")

console.log("feito por Vitor")
console.log("Gostou? Entre em contato comigo pelo meu email: vsales.cavalcanti@gmail.com")

 let nome_cliente,email_cliente,cidade_cliente,estado_cliente,telefone_cliente
  
 
 nome_cliente = "Vitor Sales Cavalcanti"
 email_cliente = "vsales.cavalcanti@gmail.com"
 cidade_cliente = "Nova Odessa"
 estado_cliente = "SP"
 telefone_cliente = "(19) 99219-2210"

 console.log("================== FICHE DO CLIENTE ==================")
 console.log("Nome: " + nome_cliente)
 console.log("Email: " + email_cliente)
 console.log("Cidade: " + cidade_cliente)
 console.log("Estado: " + estado_cliente)
 console.log("Telefone: " + telefone_cliente)
console.log("=======================================================")


let nome_funcionario,idade_funcionario,estado_funcionario,cidade_funcionario,telefone_funcionario

nome_funcionario = prompt("Digite o nome do funcionário(a).: ")
idade_funcionario = prompt("Digite a idade do funcionário(a).: ")
estado_funcionario = prompt("Digite o estado do funcionário(a).: ")
cidade_funcionario = prompt("Digite a cidade do funcionário(a).: ")
telefone_funcionario = prompt("Digite o telefone do funcionário(a).: ")

document.write("<h1>Fiche do Cliente</h1>")
document.write("<strong>Nome: </strong>" + nome_funcionario)
document.write("<br>")
document.write("<strong>Idade: </strong>" + idade_funcionario)
document.write("<br>")
document.write("<strong>Estado: </strong>" + estado_funcionario)
document.write("<br>")
document.write("<strong>Cidade: </strong>" + cidade_funcionario)
document.write("<br>")
document.write("<strong>Telefone: </strong>" + telefone_funcionario)

//console.log("================ FICHE DO FUNCIONÁRIO ================")
//console.log("Nome: " + nome_funcionario)
//console.log("Idade: " + idade_funcionario)
//console.log("======================================================")

