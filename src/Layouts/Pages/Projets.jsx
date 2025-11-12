import { FaExchangeAlt } from "react-icons/fa";
import { ImWarning } from "react-icons/im";
import { BiSearchAlt2 } from "react-icons/bi";
import { HiDocumentAdd } from "react-icons/hi";
import { FaTrashAlt } from "react-icons/fa";
import { AiFillEye } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useTheme } from "../Components/theme";
import Swal from "sweetalert2";
import { useState } from "react";

export default function Projets({projets, setProjets})
{
  // Etat
  const { theme } = useTheme();
  const [ searchTerm, setSearchTerm ] = useState("");

  // Comportement
  const handleStatus = (id) => {
    const updatedProjets = projets.map(projet =>
      projet.id === id ? { ...projet, fini: !projet.fini } : projet
    );
  setProjets(updatedProjets);
  Swal.fire({
    title:"Gestion de projet",
    text:"Son status a été bien motifié.",
    icon:"info"
    })
  };

  const handleDecision = (id) =>
  {
    Swal.fire({
      title: "Gestion de projet",
      text: "Voulez vous vraiment le supprimez, y pas de retour en arrière",
      icon: "warning",
      showCancelButton : true,
      showConfirmButton : true,
      confirmButtonText : "Oui, je le supprime",
      cancelButtonColor : "red",
      confirmButtonColor : "blue"
    }).then((result =>{
      if(result.isConfirmed)
      {
        setProjets(projets.filter(projet => projet.id !== id))
      }
    }));
  }

  const filteredProjet = projets.filter(projet =>
    // projet.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    // projet.description.toLowerCase().includes(searchTerm.toLowerCase())
    `${projet.nom} ${projet.description}`
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
  );

  return(
    <div className={`w-full h-full overflow-y-auto p-3 ${theme === 'light' ? 'bg-base-200' : 'bg-base-900' }`}>
      {/* Système de filtre de ajout de nouveau projet */}
      <div className={`w-[200%] lg:w-full h-[10%] rounded-3xl flex justify-between items-center relative overflow-hidden p-3 ${theme === "light" ? 'bg-base-800' : 'bg-base-200' }`}>
        <Link className={`ml-3 text-5xl cursor-pointer no-underline ${theme === "light" ? 'text-white' : 'text-black'}`} to='/Projets/Ajout_Projets'>
          <HiDocumentAdd className={`${theme === "light" ? 'hover:text-gray-300' : 'hover:text-gray-800' }`} />
        </Link>
        <section className="flex items-center w- right-[35%] lg:right-[25%] relative">
          <BiSearchAlt2 className={`text-2xl absolute ${theme === 'light' ? 'text-white' : 'text-black' }`} />
          {/* Recherche d'un projet */}
          <input
            type="text"
            value={searchTerm}
            placeholder="Recherchez ici"
            onChange={(e) =>setSearchTerm(e.target.value)}
            className={`absolute py-2 px-5 bg-transparent outline-none border-b text-lg ${theme === 'light' ? 'text-white border-white ' : 'text-black border-black' }`}
          />
        </section>
      </div>

      <section className="w-[200%] lg:w-full h-auto mt-10">
        <table className="table relative">
          <thead>
            <tr className="w-full">
              <th className="w-[20%] p-4 text-xl text-center rounded-ss-3xl">Numéro</th>
              <th className="w-[20%] p-4 text-xl border-x text-center">Nom</th>
              <th className="w-[20%] p-4 text-xl text-center">Description</th>
              <th className="w-[20%] p-4 text-xl border-x text-center text-blue-500">Etat</th>
              <th className="w-[20%] p-4 text-xl text-center rounded-se-3xl">Action</th>
            </tr>
          </thead>
          {projets.length === 0 ?
          (
          <div className="w-full h-[50vh] flex items-center justify-center text-center absolute mt-10 z-10">
            <div className="w-[50%] lg:w-[35%] h-full bg-base-800 rounded-3xl flex flex-col items-center justify-center space-y-5">
              <div className="bg-transparent border-none text-7xl animate-pulse"><ImWarning className="text-red-500" /></div>
              <div className="bg-transparent border-none text-4xl text-white font-bold ">Vous n'avez pas encore ajouter un projet</div>
              <p className="bg-transparent border-none text-2xl text-white mt-5">Cliquez <Link className="font-bold" to='/Projets/Ajout_Projets'>ici</Link> pour en ajouter !</p>
            </div>
          </div> )
          : (
            <tbody>
              {filteredProjet.map((projet, index)=>(
              <tr className="w-full text-lg" key={ index }>
                <td className="w-[20%] p-3 text-center">{ projet.id }</td>
                <td className="w-[20%] p-3 border-x text-center">{ projet.nom }</td>
                <td className="w-[20%] p-3 text-center">{ projet.description }</td>
                <td className="w-[20%] p-3 border-x text-center">
                  <div className="w-full h-full flex justify-center items-center space-x-5 relative">
                    <span>{projet.fini ? "✅️" : "❌️"}</span>
                    <span onClick={() =>handleStatus(projet.id)} className="text-xl cursor-pointer absolute -right-3"><FaExchangeAlt /></span>
                  </div>
                </td>
                <td className="w-[20%] p-3 h-full">
                  <div className="w-full h-full flex justify-center items-center text-2xl space-x-5">
                    <Link to={`/Projets/Detail_Projets/${projet.id}`} className="cursor-pointer text-green-500"><AiFillEye className="hover:text-green-300" /></Link>
                    <span className="cursor-pointer text-red-500" onClick={() =>handleDecision(projet.id)}><FaTrashAlt className="hover:text-red-300" /></span></div>
                </td>
              </tr>
           ))}
            </tbody>
          ) }
        </table>
      </section>

    </div>
  )
}