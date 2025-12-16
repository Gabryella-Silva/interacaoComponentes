type Props = {
    tarefas: string[];
};

export default function ListaTarefas({tarefas}: Props){

    return (
        <ul>
            {tarefas.map((tarefa, index) => (
                <li key={index}> {tarefa} </li>
            ))}
        </ul>
    );
}
