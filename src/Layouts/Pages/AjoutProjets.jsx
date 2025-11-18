import { AiOutlineArrowLeft } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useTheme } from "../Components/theme";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function AjoutProjets({ projets, setProjets, id, setId }) {
  // Etat
  const { theme } = useTheme();
  const [ nom, setNom ] = useState("");
  const [ description, setDescription ] = useState("");
  const navigate = useNavigate();

  // Comportement
  const handleSubmit = (e) =>
  {
    e.preventDefault();
    try
    {
      setId( id + 1 );
      setProjets([...projets, {  id, nom, description } ]);
      setNom('');
      setDescription('');
      navigate('/Projets');
      Swal.fire({
        title: "Un projet a été ajouté avec succès.",
        icon:"success"
      })
    }
    catch(error)
    {
      console.log('error', error);
    }
  }

  // Affichage
  return (
    <div className={`w-full h-full overflow-hidden bg-base-200 lg:p-3 ${theme === 'light' ? 'bg-base-200' : 'bg-base-900'}`}>

      {/* Bouton retour ? */}
      <div className="w-full h-[10%] bg-base-800 rounded-3xl flex justify-between items-center relative overflow-hidden p-3">
        <Link className="ml-3 text-5xl text-white cursor-pointer no-underline" to='/Projets'>
          <AiOutlineArrowLeft />
        </Link>
        <div className="text-2xl lg:text-3xl mr-3 text-white font-bold">Ajout de nouveau projet</div>
      </div>

      {/* Formulaire d'ajout */}
      <div className="container w-full h-[90%] mt-2 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-[70%] h-[80%] bg-base-800 flex flex-col text-white px-3 py-5 space-y-5 rounded-3xl"
        >
          <label htmlFor="Nom" className="text-xl font-bold">Entrez le nom de votre projet</label>
          <input
            onChange={(e) => setNom(e.target.value)}
            type="text"
            required
            value={nom}
            placeholder="Nom"
            className="p-2 text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          />
          <label htmlFor="description" className="text-xl font-bold">Entrez la description du projet</label>
          <textarea
            onChange={(e)=> setDescription(e.target.value)}
            value={description}
            type="text"
            required
            placeholder="Description"
            className="p-2 h-full text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          ></textarea>
          <input type="submit" value="Enregistrer"  className="p-3 text-lg font-bold bg-base-100 text-black rounded-xl active:scale-90 duration-75" />
        </form>
      </div>

    </div>
  )
}