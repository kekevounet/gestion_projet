import { Link, useParams } from "react-router-dom";
import { useTheme } from "../Components/theme";
export default function DetailMembre({ membres })
{
  // Etat
  const { theme } = useTheme();
  const { id } = useParams();

  // Comportement
  const membre = membres.find((p) => p.id === parseInt(id));

  if (!membre)
  {
    return(
      <div className="w-full h-[80vh] flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold text-red-500">Membre introuvable</h1>
        <Link
          to="/Membres"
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
      <h1 className={`text-4xl font-bold mb-5 ${theme === 'light' ? 'text-black' : 'text-white' }`}>Détail du membre du projet</h1>

      <div className={` rounded-3xl p-8 shadow-xl space-y-5 text-xl ${theme === "light" ? 'bg-base-800' : 'bg-base-200' }`}>
        <p>
          <span className="font-bold text-2xl">Nom : </span>
          {membre.nom}
        </p>
        <p>
          <span className="font-bold text-2xl">Poste : </span>
          {membre.poste}
        </p>
        <p>
          <span className="font-bold text-2xl">Description : </span>
          {membre.description}
        </p>
        <p>
          <span className="font-bold text-xl">Projet : </span>
          {membre.projet}
        </p>

        <Link
          to="/Membres"
          className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white no-underline rounded-xl hover:bg-blue-700"
        >
          Retour à la liste
        </Link>
      </div>
    </div>
  )
}