import { Link } from 'react-router-dom'

function NotFound() {
    return (
        <div>
            <h1>Pagina não encontrada</h1>
           <Link to='/'>Voltar para a Página Principal</Link>
        </div>
    )
}

export default NotFound