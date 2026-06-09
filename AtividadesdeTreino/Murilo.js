//Lista de produtos

const produtos = [];
 //Criando uma variavel do tipo arrays (Lista, coleção) vazio

let contador = 0, qtdProdutos = 0;
//criaçao e atribuiçao das variaveis
 
qtdProdutos = Number(prompt("Quantos produtos a serem comprados hoje?"))
//atribuiçao da variavel QTDProdutos
//"4" -> 4
 
do {
    Produto[contador] = prompt("Digite o nome do produto")
    alert("Ok. Anotado!")
    contador++
} while (contador != qtdProdutos);
 
alert("Os Produtos anotados foram  " + produtos + ".")