import { useState } from "react";

type Props ={
    aoAdicionar: (tarefa:string) => void;
};

export default function FormularioTarefa({aoAdicionar}:Props){
    const [texto, setTexto] = useState("");

    function enviar(){
        if(texto.trim().length === 0) return;
        aoAdicionar(texto);
        setTexto("");
    }

    return(
        <div>
            <input value={texto}
            onChange={e => setTexto(e.target.value)}
              />
              <button onClick={enviar}> Adicionar </button>
        </div>
    )


}