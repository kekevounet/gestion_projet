import { AiOutlineArrowLeft } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../Components/theme";
import { useState } from "react";
import Swal from "sweetalert2";

export default function AjoutMembres({ membres, setMembres, idMembre, setIdMembre }) {
  // Etat
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [ formData, setFormData ] = useState(
    {
      nom: "",
      poste: "",
      projet: "",
      description: ""
    }
  )

  // Comportement
  const handleChange = (e) =>
  {
    setFormData((prev)=>({
      ...prev,
      [e.target.name]:e.target.value
    }));
  }
  const handleSubmit = (e) =>
  {
    e.preventDefault();

      const newId = idMembre + 1;
      setIdMembre(newId)
      const newMembre = {id:newId, ...formData}
      // setMembres([...membres, {id: newId, ...formData}]);
      setMembres([...(Array.isArray(membres) ? membres : []), newMembre]);
      setFormData({
        nom: "",
        poste: "",
        description: "",
        projet: ""
      });
      Swal.fire({
        title: "Gestion de projet",
        text: "Un membre a bien été ajouté",
        icon: "success"
      });
      navigate('/Membres');



  }

  // Affichage
  return (
    <div className={`w-full h-full overflow-hidden bg-base-200 lg:p-3 ${theme === 'light' ? 'bg-base-200' : 'bg-base-900'}`}>

      {/* Bouton retour ? */}
      <div className="w-full h-[10%] bg-base-800 rounded-3xl flex justify-between items-center relative overflow-hidden p-3">
        <Link className="ml-3 text-5xl text-white cursor-pointer no-underline" to='/Membres'>
          <AiOutlineArrowLeft />
        </Link>
        <div className="text-2xl lg:text-3xl mr-3 text-white font-bold">Ajout de nouveau membre</div>
      </div>

      {/* Formulaire d'ajout */}
      <div className="container w-full h-[90%] mt-2 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-[70%] h-[80%] bg-base-800 flex flex-col text-white px-[5%] py-3 space-y-5 rounded-3xl"
        >
          <label htmlFor="Nom" className="text-xl font-bold">Entrez le nom du membre</label>
          <input
            name="nom"
            value={formData.nom}
            type="text"
            required
            placeholder="Nom"
            onChange={handleChange}
            className="p-2 text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          />
          <label htmlFor="Nom" className="text-xl font-bold">Entrez son poste</label>
          <input
            name="poste"
            value={formData.poste}
            type="text"
            required
            placeholder="Poste"
            onChange={handleChange}
            className="p-2 text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          />
          <label htmlFor="Nom" className="text-xl font-bold">Entrez le nom du projet qu'il va aidez</label>
          <input
            name="projet"
            value={formData.projet}
            type="text"
            required
            placeholder="Projet"
            onChange={handleChange}
            className="p-2 text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          />
          <label htmlFor="description" className="text-xl font-bold">Entrez la description du membre</label>
          <textarea
            name="description"
            value={formData.description}
            type="text"
            required
            placeholder="Description"
            onChange={handleChange}
            className="p-2 h-full text-lg text-black rounded-xl outline-none bg-base-100 outline-2 focus:outline focus:outline-base-200 placeholder:text-black placeholder:opacity-55"
          ></textarea>
          <input type="submit" value="Enregistrer"  className="p-3 text-lg font-bold bg-base-100 text-black rounded-xl active:scale-90 duration-75" />
        </form>
      </div>

    </div>
  )
}