const Aula04_IMC = ({nome, peso, altura, cor}) => {
    // const nome = 'Pietra'
    // const peso = 50;
    // const altura = 1.60 ;
    const imc = peso / (altura * altura);

    return(
        <div>
           <h3>Calculadora de IMC</h3>
           <p style={{color: cor}}>Olá {nome}</p>
           <p>Altura: {altura}m / peso {peso}kg</p>
           <p>Seu IMC é : {imc.toFixed(2)}</p>
        </div>
    );
};

export default Aula04_IMC