//importando uma imagem local como um componente
import logoReact from '../assets/react.svg'
import "../styles/Cabecalho.css"

const Cabecalho = ({ aula }) => {
    return (
       <header className='cabecalho'>
        <img src={logoReact} alt="React Logo" />
        <div>
            <h1 className='titulo'>SENAI - Desenvolvimento de Sistemas</h1>
            <p>Aulas de Front-end - {aula} </p>
        </div>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsl-H0DORScifN9151IHNw_Zw5Kixrii3KeQ&s" alt="" />
       </header>
    )
}

export default Cabecalho