import {estilos} from "../styles/Estilos"
import { Link, useNavigate } from 'react-router-dom'

const Aula14 = () => {
    const navigate = useNavigate()

     return (
    <div style={estilos.cardAula}>
        <h2>Aula 14 - React Router - Navegação em React</h2>
        <h3>Biblioteca que permite criar e gerenciar rotas em React</h3>
        <hr />
        <h3>Navegação com Link</h3>
        {/* <a href='/'> Página Principal </a> */}
        <Link to='/'>Pagina Principal</Link>
        <br />
        <Link to='/sobre'>Pagina Sobre</Link>
        <br />
        <Link to='/mais'>Pagina não encontrada</Link>
        <br />
        <Link to='/inicio'>Inicio</Link>
        <h3>Navegação com programação utilizando o useNavigate</h3>
        <button onClick={() => navigate('/sobre')}>Sobre</button>
        <hr />
        <h3>Rotas dinâmicas / Rotas com Parâmetrosn(userParams)</h3>
        <button onClick={() => navigate('/perfil/Pietra')}>Perfil da Pietra</button>
        <button onClick={() => navigate('/perfil/Pablo')}>Perfil do Pablo</button>

        <hr />
        <h3>Exercícios</h3>
        <button onClick={() => navigate('/inicio')}>Pagina de Inicio</button>
        <button onClick={() => navigate('/detalhes')}>Pagina de Detalhes</button>
        <button onClick={() => navigate('/contato')}>Pagina de Contatos</button>
        <button onClick={() => navigate('/filme/10')}>Pagina do Filme 10</button>
    </div>
    )
}

export default Aula14