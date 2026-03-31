const Aula09_Numero = ({numero, index, excluir}) => {
    return(
        <div>
            <p>{index}º Sorteado - {numero}

                <button onClick={excluir}>Excluir</button>
            </p>
        </div>
    )
}

export default Aula09_Numero