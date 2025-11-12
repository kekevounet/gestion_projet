import { BsToggleOn } from "react-icons/bs";
import { FiLogOut } from "react-icons/fi";
import { BsToggleOff } from "react-icons/bs";
import { BiSearchAlt2 } from "react-icons/bi";
import { FaUsers } from "react-icons/fa";
import { GoProject } from "react-icons/go";
import { MdSpaceDashboard } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTheme } from "./theme";
import Swal from "sweetalert2";


export default function SideBar({setIsAuthentifie, sideOuvert, setSideOuvert })
{
  // Etat
  const liens = [
    { nom: 'Dashboard', icon: <MdSpaceDashboard />, lien: '' },
    { nom: 'Projets', icon: <GoProject />, lien: 'Projets' },
    { nom: 'Membres', icon: <FaUsers />, lien: 'Membres' },
    { nom: 'Recherche', icon: <BiSearchAlt2 />, lien: 'Recherche' },
  ];
  const [thème, setThème] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const isMobile = useIsMobile();

  // Comportement
  const logout = () =>
  {
    Swal.fire({
      title: "Merci de votre visite",
      text: "Invitez d'autre personnes pour l'en profiter",
      icon: "success"
    })
    setIsAuthentifie(false);
  }

  useEffect(() =>
  {
    const handleResize = () =>
    {
      if(window.innerWidth<768)
      {
        setSideOuvert(false);
      }
      else
      {
        setSideOuvert(true);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize)
  }, [setSideOuvert]);

  // Affichage
  return(
    <div className={`h-full z-50 duration-300 absolute lg:static ${sideOuvert ? 'w-full lg:w-[20%]' : 'w-0 lg:w-[20%]' } ${theme === 'light' ? 'bg-base-800 text-white shadow-[3px_0px_5px_0px_rgba(30,41,59,1)]': 'bg-base-200 text-black shadow-[3px_0px_5px_0px_rgba(255,255,255,1)]' }`}>
      {sideOuvert && <div className={`w-full h-[10%] flex items-center justify-center font-bold text-3xl border-b ${theme === 'light' ? 'border-white' : 'border-black' }`}>Gestion de projet</div>}
      {/* Liens */}
      {sideOuvert && <div className="w-full h-[80%] flex flex-col items-center justify-center">
        {liens.map((lien, index)=>(
          <NavLink className={(({ isActive })=>`group no-underline duration-500 relative flex items-center w-full justify-center p-4 hover:font-extrabold ${theme === 'light' ? 'text-white' : 'text-black' } ${isActive ? `font-extrabold ${theme === 'light' ? 'bg-base-700' : 'bg-base-400' }`: ''}`)}
            key={index}
            to={`/${lien.lien}`}
            onClick={()=>
              {
                if(isMobile)
                {
                  setSideOuvert(false)
                }
              }}
          >
            <span className="left-5 absolute text-3xl z-40">{lien.icon}</span>
            <span className="text-2xl z-40">{lien.nom}</span>
            <span className={`absolute w-0 group-hover:w-full transition-all duration-500 h-full top-0 left-0 ${theme === 'light' ? 'bg-base-700' : 'bg-base-400' }`}></span>
          </NavLink>
        ))}
        <div className={`no-underline relative group flex items-center w-full justify-center p-4 duration-300 cursor-pointer hover:font-extrabold ${theme === "light" ? 'text-white' : 'text-black' }`}
          onClick={() =>{toggleTheme(); setThème(!thème)}}
        >
          <span className="left-5 absolute text-3xl duration-300 z-40">{thème ? (<BsToggleOff />):(<BsToggleOn />)}</span>
          <span className="text-2xl z-40">Thème</span>
          <span className={`absolute w-0 group-hover:w-full transition-all duration-500 h-full top-0 left-0 ${theme === 'light' ? 'bg-base-700' : 'bg-base-400' }`}></span>

        </div>
      </div>}
      {/* Déconnexion */}
      {sideOuvert && <div className="">
        <div onClick={logout} className={`no-underline relative group cursor-pointer hover:animate-pulse flex items-center w-full justify-center p-4 duration-300 hover:font-extrabold ${theme === 'light' ? 'text-white' : 'text-black' }`}>
          <span className="left-5 absolute text-3xl z-40 group-hover:text-red-500"><FiLogOut /></span>
          <span className="text-2xl z-40 group-hover:text-red-500">Déconnexion</span>
          <span className={`absolute w-0 group-hover:w-full transition-all duration-500 h-full top-0 left-0 ${theme === 'light' ? 'bg-base-700' : 'bg-base-400' }`}></span>
        </div>
      </div>}

    </div>
  )
}

function useIsMobile()
{
  const [ isMobile, setIsMobile ] =  useState(window.innerWidth < 768);
  useEffect(()=>
  {
    const handleResize = () =>
    {
      setIsMobile( window.innerWidth < 768 )
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [])
  return isMobile;
}