type Props = {
    titulo: string;
    cor: string;
};

export default function Titulo({titulo, cor}: Props){
    return <h1 style={{color:cor}}> {titulo} </h1>


}