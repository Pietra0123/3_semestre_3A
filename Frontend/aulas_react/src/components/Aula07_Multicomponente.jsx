const Aula07_Multicomponente = () => {
    return (
        <div>
            <p>Meu componente padrão</p>
            <MeuComponenteNomeado1/>
        </div>
    )
}

export const MeuComponenteNomeado1 = () => {
    return(
        <p>Meu componente nomeado 1</p>
    )
        
    
}
export const MeuComponenteNomeado2 = () => {
    return(
        <p>Meu componente nomeado 2</p>
    )
        
    
}

export const enderecoServidor = "http://localhost:3000"



//Exporta componente padrão "principal"
export default Aula07_Multicomponente