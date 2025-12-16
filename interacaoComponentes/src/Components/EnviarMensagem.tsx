import { useState } from "react";

type Props = {
    aoEnviar: (mensagem:string) => void;
}

export default function EnviarMensagem({aoEnviar}: Props){
    const [texto, setTexto] = useState("");

    return(
        <div>
            <input
            type ="text"
            value = {texto}
            onChange = {e => setTexto(e.target.value)}
            />
            <button onClick={() => aoEnviar(texto)}> Enviar </button>
        </div>
    )


}