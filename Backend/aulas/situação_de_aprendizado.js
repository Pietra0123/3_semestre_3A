
class Heroi {
  nome;
  poder;
  vida;
  #energia; 

  constructor(nome, poder, vida, energia) {
    this.nome = nome;
    this.poder = poder;
    this.vida = vida;
    this.#energia = energia;
  }

  atacar() {
    console.log(`${this.nome} está atacando com ${this.poder}`);
    this.#energia -= 10;
  }

  defender() {
    console.log(`${this.nome} está se defendendo`);
  }

  getEnergia() {
    return this.#energia;
  }
}


class Vingador extends Heroi {
  golpeEspecial() {
    console.log(`${this.nome} usa o golpe especial: Martelo Supremo `);
  }
}

class XMen extends Heroi {
  golpeEspecial() {
    console.log(`${this.nome} usa o golpe especial: Mutação Explosiva `);
  }
}


const heroi1 = new Vingador("Thor", "Relâmpago", 100, 80);
const heroi2 = new XMen("Wolverine", "Garras", 120, 90);

heroi1.golpeEspecial();
console.log("Energia:", heroi1.getEnergia());

heroi2.golpeEspecial();
console.log("Energia:", heroi2.getEnergia());