import { useState } from "react"

const Aula07_Perfil = ({foto, nome}) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            border: '1px solid #ccc',
            padding: 20,
            width: 180,
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            borderRadius: 12,
            margin: 10
        }}>
            <Avatar foto={ foto } />
            <InfoUsuario nome={nome}  />
            <BotaoSeguir />
        </div>
    )
}

export const Avatar = ({ foto}) =>{
    return (
        <img src={foto} alt="" style={{ width: 99, height: 99, borderRadius:'50%' }} />
    )
}

export const InfoUsuario = ({nome}) =>{
    return (
        <h3>{nome}</h3>
    )
}

export const BotaoSeguir = () =>{
    const [seguindo, setSeguindo] = useState(false)

    return (
        <button onClick={()=> setSeguindo(!seguindo)}
        style={{
            backgroundColor: seguindo == false ? "#7b2ff7" : "#3b9fe6",
            color: 'white',
            border: 'none',
            padding: '8px 20px',
            borderRadius: '8px',
            cursor: 'pointer',
            }}>
            {seguindo == false ? 'Seguir' : 'Seguindo'}
        </button>

    )
}

export default Aula07_Perfil