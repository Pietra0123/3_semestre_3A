//Função nomeada

function saudacao(nome) {
    console.log (`Tenha um bom dia${nome}`);
}
//Chamando a Função nomeada
saudacao("Douglas");

//Função anônima
const saudacao2 = function (nome) {
    console.log (`Tenha um bom dia${nome}`);
}
saudacao2('Douglas');




//Crie uma função nomeada de Somar 2 numeros
function soma (n1, n2){
   return n1 + n2;   
}

//Transforme essa função em anonima 
const soma2 = function (n1, n2){
   return n1 + n2;   
}