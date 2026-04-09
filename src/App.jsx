import { useEffect, useState } from "react";
import Task from "./tacheItem";

function App() {
  const [tache, setTache] = useState("");
  const dataBaseToDo = localStorage.getItem("taches") ? JSON.parse(localStorage.getItem("taches")) : [];
  const [taches, setTaches] = useState(dataBaseToDo);
  const [priorite, setPriorite] = useState("Basse");
  const [filtre, setFiltre] = useState("Toutes");

  useEffect(() => { localStorage.setItem("taches", JSON.stringify(taches)) }, [taches]);

  function ajouterTache() {

    if (tache.trim() === "") {
      alert("Veuillez entrer une tache");
      return;
    }

    const nouvelleTache = {
      id: Date.now(),
      description: tache.trim(),
      priorite: priorite,
    };
    const tachesMiseAJour = [...taches, nouvelleTache];
    setTaches(tachesMiseAJour);
    console.log(nouvelleTache);
    setTache("");
    console.log(taches);
    console.log(tachesMiseAJour);

  }


  const tachesAffichees =
    filtre === "Toutes"
      ? taches
      : taches.filter((t) => t.priorite === filtre);


  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl" onClick={() => setFiltre("Toutes")}>DoTask</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li><a></a></li>
            <li>
              <details>
                <summary>Taches a finir</summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                  <li><a onClick={() => setFiltre("Urgente")}>Urgente</a></li>
                  <li><a onClick={() => setFiltre("Moyenne")}>Moyenne</a></li>
                  <li><a onClick={() => setFiltre("Basse")}>Basse</a></li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-200 p-5 rounded-2xl">
          <div className="flex gap-5">
            <input type="text" name="Ajout" placeholder="Ajouter une tache" className="input w-full" value={tache} onChange={(e) => setTache(e.target.value)} />
            <select className="select w-full" value={priorite} onChange={(e) => setPriorite(e.target.value)}>
              <option value="Urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
            </select>
            <button className="btn btn-primary" onClick={ajouterTache}>Valider</button>
          </div>

          <div className="space-y-2 flex-1 h-fit">
            <div>
              <p className="text-sm opacity-70">
                  Filtre actuel : {filtre}
              </p>
              {tachesAffichees.length > 0 ? (

                  <ul className="list bg-base-100 rounded-box shadow-md">  

                    {tachesAffichees.map((t) => (

                      <Task key={t.id} tache={t} />

                    ))}

                  </ul>
              ):(
                <p className="text-center text-sm opacity-50 mt-5">Aucune tache a afficher</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
