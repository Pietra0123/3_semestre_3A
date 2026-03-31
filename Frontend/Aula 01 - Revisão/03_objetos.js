let produto = {
    'nome': 'Iphone',
    'modelo': '17',
    'preco': 10000,
    'memória': 256
}

console.log(produto.preco);

let aluno = {
    "nome": "Pietra",
    "idade": 17,
    "turma": "3º A",
    "mae": {
        "nome": "Marli",
        "telefone" : "18 89888989"
    }
    
}
console.log(aluno.nome);//Pietra
console.log(aluno.mae.nome);//Marli

//desfrutando um objeto
let nomeAluno = aluno.nome;
//let idade = aluno.idade;
//let turma = aluno.turma;
//let mae = aluno.mae;
let {idade, turma, mae } = aluno;