const Aula04_Filmes = ({ titulo, genero, foto}) => {
    return(
       <div style={estilos.filmeCard}>
        <img src={foto} alt="" style={estilos.filmeFoto} />
        <h3>{titulo}</h3>
        <p>{genero} </p>
        <a href="" style={estilos.botao} >Assistir</a>
       </div>
    )
}

const estilos ={
filmeCard: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    textAlign: 'center',
    maxWidth: '250px',
    boxShadow:  '0 4px 8px rgba(0, 0, 0, 0.2)'
},
filmeFoto:{
    width: '100%',
    height: '300px',
    borderRadius: 4 
},
botao:{
    textDecoration: 'none',
    width: '100%',
    backgroundColor: '#e30613',
    color: '#fff',
    padding: '3px',
    borderRadius: '4px',
},
}

export default Aula04_Filmes

