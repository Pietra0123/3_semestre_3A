import { useState } from 'react'

const Aula06_Placar = () => {
    const [time1, setTime1] = useState(0)
    const [time2, setTime2] = useState(0)
    const [timeA, setTimeA] = useState(0)
    const [timeB, setTimeB] = useState(0)

    return (

        <div>

            <h2>Placar Eletronico</h2>
            <div>
                <h3>Corinthians</h3>
                <p>Pontos: {time1}</p>
                <button onClick={() => setTime1(time1 + 1)}>+1 Gol</button>
                <button onClick={() => setTime1(time1 - 1)}>-1 Gol</button>
            </div>
            <hr />
            <div>
                <h3>Time 2</h3>
                <p>Pontos: {time2}</p>
                <button onClick={() => setTime2(time2 + 1)}>+1 Gol</button>
                <button onClick={() => setTime2(time2 - 1)}>-1 Gol</button>
            </div>


            <hr />

            <h2> Basquete</h2>

            <div>
                <h3>Time A</h3>
                <p>Pontos: {timeA}</p>
                <button onClick={() => setTimeA(timeA + 1)}>+1</button>
                <button onClick={() => setTimeA(timeA + 2)}>+2</button>
                <button onClick={() => setTimeA(timeA + 3)}>+3</button>
            </div>

            <hr />

            <div>
                <h3>Time B</h3>
                <p>Pontos: {timeB}</p>
                <button onClick={() => setTimeB(timeB + 1)}>+1</button>
                <button onClick={() => setTimeB(timeB + 2)}>+2</button>
                <button onClick={() => setTimeB(timeB + 3)}>+3</button>
            </div>
        </div>
    )
}

export default Aula06_Placar


