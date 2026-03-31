import Jogador from '../models/Jogador.js';

let listaJogadores = [ 
    new Jogador(1, 'Rodrigo Garro', 1000),
    new Jogador(2, 'Memphis Depay', 900),
    new Jogador(3, 'Yuri Alberto', 800),
    new Jogador(4, 'Gui Negão', 700),
];

const RankingController = {
    listar: (req, res) => {
        res.render('jogadores.ejs', {jogadores: listaJogadores, erro: null });
    },

    adicionar: (req, res) => {
        const nome = req.body.nome;
        const pontuacao = req.body.pontuacao;
    
     const novoJogador = new Jogador (
         listaJogadores.length + 1,
         nome,
         Number(pontuacao)
     )
     listaJogadores.push(novoJogador)
    
    }
 }
    
  

  export default RankingController;