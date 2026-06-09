const nomes=[], lanches=[], bebidas=[];
let contador=0, qtdCliente;
 
qtdCliente = Number (prompt("Quantos clientes estão cadastrados?"))
do {
    nomes[contador] = prompt("Digite seu nome");
lanches[contador] = (prompt("Informe seu lanche seguindo a tabela: X-Burguer | X-Egg | Misto Quente" ));
bebidas[contador] = (prompt("Informe sua bebida: Refrigerante | Suco | Água"));
contador++;
} while (contador != qtdCliente);
 
contado=0
do {
    alert("Nome do cliente:" + nomes [contador] + 
        "\n Lanche:" + lanches [contador] + 
        "\n Bebida:" + bebidas [contador]);
contador++;
} while (contador!=qtdCliente);