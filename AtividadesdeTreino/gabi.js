const clientes = [], lanches = [], bebidas = [];
 
let contador = 0;
do {
    clientes[contador] = prompt("Digite o nome do cliente:");
    lanches[contador] = prompt("Digite o lanche escolhido:");
    bebidas[contador] = prompt("Digite a bebida escolhida:");
    contador++;
} while (confirm("Mais algum pedido?"));
 
let lista = "Pedido realizados: \n\n"
 
contador = 0;
 
do {
    lista += clientes [contador] + " - "
    + lanches [contador] + " - "
    + bebidas [contador] + "\n";
    contador++;
   
} while (contador < clientes.length); //length retorna a quantidade de itens do array
 
alert(lista);