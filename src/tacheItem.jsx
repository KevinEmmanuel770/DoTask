
function Task(props) {
  return (
        <li className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex item-center gap-2">
                    <input type="checkbox"  className="checkbox checkbox-info checkbox-sm " />
                    <span className="text-md font-bold">
                        <span>{props.tache.description}</span>
                    </span>
                </div>
                <span className={`badge badge-sm badge-soft ${props.tache.priorite === "Urgente" ? "badge-error" : props.tache.priorite === "Moyenne" ? "badge-warning" : "badge-success"}`}>
                     Priorité: {props.tache.priorite}
                </span>
                <div className="flex justify-around gap-2">
                    <button className="btn btn-info btn-sm btn-soft">Modifier</button>
                    <button className="btn btn-error btn-sm btn-soft">Supprimer</button>
                </div>
                 
            </div>
           
        </li>
);
}

export default Task;