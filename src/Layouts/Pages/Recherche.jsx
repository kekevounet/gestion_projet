import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useTheme } from "../Components/theme";
import { Link } from "react-router-dom";

export default function Recherche({ projets }) {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    Swal.fire({
      title: "Page de recherche",
      text: "Ici, vous pouvez faire une recherche des projets",
      icon: "info",
    });
  }, []);

  // Filtrer les projets
  useEffect(() => {
    const filtered = projets.filter((projet) =>
      `${projet.nom} ${projet.description}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setResults(filtered);
  }, [searchTerm, projets]);

  return (
    <div
      className={`w-full h-screen p-5 ${
        theme === "light" ? "bg-base-200 text-black" : "bg-base-900 text-white"
      }`}
    >
      {/* Barre de recherche */}
      <div
        className={`w-full h-[10%] rounded-3xl px-10 flex items-center justify-center ${
          theme === "light" ? "bg-base-800" : "bg-base-200"
        }`}
      >
        <input
          type="text"
          placeholder="Recherchez un projet..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full p-3 bg-transparent text-lg outline-none font-bold border-b ${
            theme === "light"
              ? "text-white border-white placeholder:text-gray-300"
              : "text-black border-black placeholder:text-gray-600"
          }`}
        />
      </div>

      {/* Résultats */}
      <div className="w-full mt-10 space-y-5 overflow-y-auto h-[85%]">
        {searchTerm === "" ? (
          <p className="text-center text-xl opacity-70">
            Commencez à taper pour rechercher un projet...
          </p>
        ) : results.length === 0 ? (
          <p className="text-center text-xl text-red-500 font-semibold">
            Aucun projet trouvé pour "{searchTerm}"
          </p>
        ) : (
          results.map((projet) => (
            <div
              key={projet.id}
              className={`w-full p-5 rounded-2xl shadow-md flex flex-col space-y-3 transition ${
                theme === "light"
                  ? "bg-base-800 text-white hover:bg-base-700"
                  : "bg-base-200 text-black hover:bg-base-300"
              }`}
            >
              <h2 className="text-2xl font-bold">{projet.nom}</h2>
              <p className="text-lg">{projet.description}</p>
              <p className="text-sm">
                Statut :{" "}
                <span
                  className={`font-bold ${
                    projet.fini ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {projet.fini ? "Terminé ✅" : "En cours ❌"}
                </span>
              </p>
              <Link
                to={`/Projets/Detail_Projets/${projet.id}`}
                className="mt-2 inline-block text-blue-400 hover:text-blue-600 font-semibold"
              >
                Voir les détails →
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
