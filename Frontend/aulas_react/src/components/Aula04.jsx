import {estilos} from "../styles/Estilos"
import Aula04_Filmes from "./Aula04_Filmes";
import Aula04_IMC from "./Aula04_IMC"

const Aula04 = () => {
    return(
     <div style={estilos.cardAula}>
        <h2>Aula 04 - Props</h2>
        <h3>Props são usados para passar dados de componentes pai para componentes pai para componentes filhos.</h3>
        <hr />
        <Aula04_IMC nome="Pietra" peso={45} altura={1.60} cor={'pink'}/>
        <Aula04_IMC nome="Pablo" peso={60} altura={1.77} cor={'blue'}/>
        <Aula04_IMC nome="Malu" peso={50} altura={1.50} cor={'purple'}/>
        <Aula04_IMC nome="Hara Lara" peso={70} altura={1.72} cor={'yellow'}/>
        <hr />

        <div style={{display: 'flex', gap: 20, flexWrap: 'wrap'}}>
        {/*Cards de Filmes */}
        <Aula04_Filmes titulo="De Férias com você" genero="Romance" foto="https://image.tmdb.org/t/p/w185/iIbUygGHcWmcfGJ3ZhUt2YO5vQK.jpg " />
        <Aula04_Filmes titulo="Zootopia" genero="Comédia" foto="https://image.tmdb.org/t/p/w500/4acLcG3TFrgZ82qZtrP9ZqJ8QZS.jpg" />
        <Aula04_Filmes titulo="Gente Grande" genero="Comédia" foto="https://image.tmdb.org/t/p/original/jJ15tYBtxeLxfMecbnQvgV0uoI5.jpg" />
        <Aula04_Filmes titulo="Toy Story 4" genero="Animação, aventura e comédia" foto="https://cdn.shopify.com/s/files/1/0310/7487/7577/products/00839ToyStory4_Blackstone__Rounded_57d7e853-30a7-4e7b-8ade-88b11b76680c_1280x.webp?v=1673447936" />
        <Aula04_Filmes titulo="Como eu era antes de você" genero="Drama/Romance" foto="https://media.fstatic.com/g5Hz59wKgY8yUxjyJ-_W5mYGfsw=/210x312/smart/media/movies/covers/2018/04/truoc-ngay-em-den-250x375-poster.jpg" />
       </div>

    </div>


    );
};


export default Aula04