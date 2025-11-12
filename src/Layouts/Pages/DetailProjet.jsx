import { Link, useParams } from "react-router-dom";
import { useTheme } from "../Components/theme";
export default function DetailProjet({ projets })
{
  // Etat
  const { theme } = useTheme();
  const { id } = useParams();

  // Comportement
  const projet = projets.find((p) => p.id === parseInt(id));

  if (!projet)
  {
    return(
      <div className="w-full h-[80vh] flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold text-red-500">Projet introuvable</h1>
        <Link
          to="/Projets"
          className="mt-5 px-6 py-2 bg-blue-600 text-white rounded-xl"
        >
          Retour à la liste
        </Link>
      </div>
    )
  }

  // Affichage
  return(
    <div
      className={`w-full h-screen p-10 ${theme === "light" ? "bg-base-200 text-white" : "bg-base-900 text-black"}`}
    >
      <h1 className={`text-4xl font-bold mb-5 ${theme === 'light' ? 'text-black' : 'text-white' }`}>Détail du projet</h1>

      <div className={` rounded-3xl p-8 shadow-xl space-y-5 text-xl ${theme === "light" ? 'bg-base-800' : 'bg-base-200' }`}>
        <p>
          <span className="font-bold text-2xl">Numéro : </span>
          {projet.id}
        </p>
        <p>
          <span className="font-bold text-2xl">Nom : </span>
          {projet.nom}
        </p>
        <p>
          <span className="font-bold text-2xl">Description : </span>
          {projet.description}
        </p>
        <p>
          <span className="font-bold text-xl">État : </span>
          {projet.fini ? "Terminé ✅" : "En cours ❌"}
        </p>

        <Link
          to="/Projets"
          className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white no-underline rounded-xl hover:bg-blue-700"
        >
          Retour à la liste
        </Link>
      </div>
    </div>
  )
}