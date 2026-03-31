class Bruxo{
    constructor(nome, nivelMagia, casa, idade, matricula){
        this.nome = nome
        this.nivelMagia = nivelMagia
        this.casa = casa
        this.idade = idade
        this.matricula = matricula
    }
}

const Hermione = new Bruxo("Hermione", 17, "Alto", "Grifinória", "HG1991")
console.log(Hermione.nome)
console.log(Hermione.idade)
console.log(Hermione.nivelMagia)
console.log(Hermione.casa)
console.log(Hermione.matricula)
