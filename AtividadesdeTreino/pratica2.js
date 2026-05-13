let cliente=[], lanches=[], bebidas=[];

let quantidade = number(prompt("Quantos pedidos deseja cadastrar?"))

for (let i = 0; i < quantidade; i++) {
    
let nome = prompt("Nome do cliente:");
cliente.push(nome);

let lanche = prompt("Qual lanche deseja? X-burger | Misto quente | X-bacon");
lanches.push(lanche);

let bebida = prompt("Qual bebida deseja? Coca | Chá | Água");
bebidas.push(bebida);
    
}

let resultado ="";
