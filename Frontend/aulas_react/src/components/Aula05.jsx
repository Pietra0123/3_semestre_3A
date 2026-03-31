import {estilos} from "../styles/Estilos"

const Aula05 = () => {
    function botaoClique(){
        alert("Voce clicou no botão ");
        console.log('Evento Onclick');
    }

    function alteracao(event) {
        alert(event.target.value)
    }

    function entradaMouse (event){
        console.log('Mouse entrou');
        event.target.style.backgroundColor = '#BA55D3';
        
    }
    function saidaMouse (event){
        console.log('Mouse saiu');
        event.target.style.backgroundColor = '#7db5ff';       
    }

     function alterarCor (event) {
        if (event.key == 'a') {
            event.target.style.backgroundColor = '#87CEFA'
        } else if (event.key == 'v') {
            event.target.style.backgroundColor = '#93bf85'
        } else if (event.key == 'c') {
            event.target.style.backgroundColor = '#808080'
        } else if (event.key == 'r') {
            event.target.style.backgroundColor = '#dda0dd'
        }
    }
   

    return (
         <div style={estilos.cardAula}>
            <h2>Aula 05 - Eventos de um componente</h2>
            <h3>Os eventos são fundamentais para criar interatividade em aplicações</h3>
            <hr />
            <p>Evento onClick - Clique do usuario em qualquer elemento HTML</p>
            <p onClick={botaoClique} >Clique Aqui</p>

            <p onClick={() => alert('Clique botão 2')}>Este é o outro parágrafo clicável, mas com Arrow Function</p>

            <hr />

            <p onDoubleClique={() => alert('Duplo Clique')}>Este é um parágrafo que recebe um duplo clique</p>
            <hr />

            <p>Evento onChange - sempre que um campo de entrada é alterado</p>

            <input type="text" placeholder="Digite algo..." onChange={alteracao}/>

            <select onChange={alteracao}>
                <option value="1A">1º A EM</option>
                <option value="1A">2º A EM</option>
                <option value="1A">3º A EM</option>
                <option value="1A">4º B EM</option>
            </select>

            <hr />

            <p>Evento onMouseEnter / orMouseLeave</p>
            <p onMouseEnter={entradaMouse} onMouseLeave={saidaMouse} on >Passe o mouse aqui</p>

            <hr />

            <p>Evento onKeyDown - Adiciona um evento quando pressiona uma tecla</p>
            <input type="text" onKeyDown={(event) => alert(event.key) } />
            <input type="text" onKeyDown={alterarCor} placeholder="a - azul, v - verde, c - cinza, r - roxo" />



         </div>
       );
    };

export default Aula05;

