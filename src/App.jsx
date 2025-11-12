import { TbLayoutSidebarLeftCollapse } from "react-icons/tb";
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";
import { Routes, Route } from 'react-router-dom';

import SideBar from "./Layouts/Components/SideBar";
import Dashboard from "./Layouts/Pages/Dashboard";
import Projets from "./Layouts/Pages/Projets";
import AjoutProjets from "./Layouts/Pages/AjoutProjets";
import Membres from "./Layouts/Pages/Membres";
import AjoutMembres from './Layouts/Pages/AjoutMembres';
import DetailProjet from "./Layouts/Pages/DetailProjet";
import Recherche from './Layouts/Pages/Recherche';
import DetailMembre from './Layouts/Pages/DetailMembre';
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export default function App()
{
  // Etat
  const [ projets, setProjets ] = useState([]);
  const [ membres, setMembres ] = useState([]);
  const [ username, setUsername ] = useState('');
  const [ password, setPassword ] = useState('');
  const [ id, setId ] = useState(1);
  const [ idMembre, setIdMembre ] = useState(1);
  const [ isAuthentifie, setIsAuthentifie] = useState(false);
  const [ sideOuvert, setSideOuvert ] = useState(true);



  // Comportement

  const handleSubmit = (e) =>
  {
    e.preventDefault();
    try
    {
      if(username === "niavo" && password === "kevin")
      {
        Swal.fire({
          title: "Namaste !",
          icon: "success"
        });
        setIsAuthentifie(true);
        setUsername('');
        setPassword('');
      }
      else
      {
        Swal.fire({
          title: "L'authentification a échoué.",
          text: "Le nom d'utilisateur est niavo et le mot de passe est kevin",
          icon: "info"
        });
        setUsername('');
        setPassword('');
      }
    }catch (error)
    {
      console.log(error)
    }
  }

  useEffect(()=>
  {
    Swal.fire({
          title: "Gestion de projet ",
          text: "Le nom d'utilisateur est niavo et le mot de passe est kevin",
          icon: "info"
        });
  },[])

  if(!isAuthentifie){
    return(
      <div className="w-full h-screen bg-base-900 text-white flex items-center justify-center">
        <div className="lg:w-[30%] w-[95%] h-[60%] lg:h-[50%] rounded-3xl bg-base-900 shadow-[0px_2px_5px_rgba(255,255,255)]">
          <div className="w-full h-[20%] border-b text-3xl font-bold flex items-center justify-center">Connexion</div>

          {/* Ogin forma */}
          <form className="w-full h-[80%] flex flex-col justify-center text-xl px-3 space-y-5" onSubmit={handleSubmit}>
            <label htmlFor="Nom">Entrez votre nom</label>
            <input type="text" placeholder='Nom' value={username} id='Nom' className='p-2 rounded-2xl outline-none text-black px-4 focus:outline-white outline-2' onChange={(e) =>setUsername(e.target.value)} required/>
            <label htmlFor="Mdp">Entrez votre mot de passe</label>
            <input type="password" placeholder='Mot de passe' value={password} id='Mdp'  className='p-2 rounded-2xl outline-none text-black px-4 focus:outline-white outline-2'  onChange={(e) =>setPassword(e.target.value)} required/>
            <div className="w-full flex justify-center h-[20%] items-end">
              <input type="submit" className="p-2 w-1/2 h-[80%] rounded-3xl bg-white text-black font-bold shadow-[3px_5px_5px_rgba(255,255,255)] active:scale-95 active:shadow-[1px_3px_5px_rgba(255,255,255)]" />
            </div>
          </form>

        </div>
      </div>
    )
  }



  // Affichage
  return(
    <>
      <div className={`flex w-full h-screen overflow-hidden`}>
        <SideBar isAuthentifie ={ isAuthentifie } setIsAuthentifie={setIsAuthentifie} sideOuvert={sideOuvert} setSideOuvert={setSideOuvert} />
        <div className="fixed top-4 left-3 text-5xl lg:hidden text-red-500 z-50" onClick={() =>setSideOuvert(!sideOuvert)}>
          {sideOuvert ? (<TbLayoutSidebarLeftCollapse />):(<TbLayoutSidebarLeftExpand />)}
        </div>
        <Routes>
          <Route path='/' element={ <Dashboard projets={ projets } membres={membres} /> } />
          <Route path='/Projets' element={ <Projets projets={ projets } setProjets={ setProjets } /> } />
          <Route path='/Membres' element={ <Membres membres={ membres } setMembres={ setMembres } /> } />
          <Route path='/Recherche' element={ <Recherche projets={ projets } membres={ membres } /> } />

          <Route path='/Projets/Ajout_Projets' element={ <AjoutProjets projets={ projets } setProjets={ setProjets } id={ id } setId={ setId } /> } />
          <Route path='/Projets/Detail_Projets/:id' element={ <DetailProjet projets={ projets } setProjets={ setProjets } id={ id } setId={ setId } /> } />

          <Route path='/Membres/Ajout_Membres' element={<AjoutMembres membres={ membres } setMembres={ setMembres } idMembre={ idMembre } setIdMembre={setIdMembre} />} />
          <Route path='/Membres/Detail_Membres/:id' element={<DetailMembre membres={ membres } setMembres={ setMembres } idMembre={ idMembre } setIdMembre={setIdMembre} />} />
        </Routes>
      </div>
    </>
  )
}