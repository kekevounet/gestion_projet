// // import { useTheme } from "../Components/theme";
// // import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

// // export default function Dashboard({ projets }) {
// //   const { theme } = useTheme();

// //   // Calcul des stats
// //   const totalProjets = projets.length;
// //   const projetsFinis = projets.filter((p) => p.fini === true).length;
// //   const projetsNonFinis = totalProjets - projetsFinis;

// //   // Données du graphe
// //   const data = [
// //     { name: "Tous les projets", value: totalProjets },
// //     { name: "Projets terminés", value: projetsFinis },
// //     { name: "Projets non terminés", value: projetsNonFinis },
// //   ];

// //   // Couleurs pour chaque catégorie
// //   const COLORS =
// //     theme === "light"
// //       ? ["#2563EB", "#22C55E", "#EF4444"] // bleu, vert, rouge (clair)
// //       : ["#93C5FD", "#86EFAC", "#FCA5A5"]; // teintes plus douces pour le mode sombre

// //   return (
// //     <div
// //       className={`w-full h-full overflow-y-auto ${
// //         theme === "light" ? "bg-base-200" : "bg-base-800"
// //       }`}
// //     >
// //       {/* Cartes de résumé */}
// //       <div className="w-full h-[50vh] p-3 flex justify-around gap-3">
// //         {/* Tous les projets */}
// //         <div
// //           className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
// //             theme === "light"
// //               ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
// //               : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
// //           }`}
// //         >
// //           <span className="text-4xl">Total des projets</span>
// //           <span className="text-5xl font-bold">{totalProjets}</span>
// //         </div>

// //         {/* Projets finis */}
// //         <div
// //           className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
// //             theme === "light"
// //               ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
// //               : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
// //           }`}
// //         >
// //           <span className="text-4xl">Projets terminés</span>
// //           <span className="text-5xl font-bold text-green-500">{projetsFinis}</span>
// //         </div>

// //         {/* Projets non finis */}
// //         <div
// //           className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
// //             theme === "light"
// //               ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
// //               : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
// //           }`}
// //         >
// //           <span className="text-4xl">Projets non terminés</span>
// //           <span className="text-5xl font-bold text-red-500">{projetsNonFinis}</span>
// //         </div>
// //       </div>

// //       {/* Graphe */}
// //       <div className="w-full h-[50vh] p-3">
// //         <div
// //           className={`w-full h-full rounded-3xl flex items-center justify-center ${
// //             theme === "light"
// //               ? "bg-base-800 shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)]"
// //               : "bg-base-200 shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
// //           }`}
// //         >
// //           <ResponsiveContainer width="80%" height="80%">
// //             <PieChart>
// //               <Pie
// //                 data={data}
// //                 cx="50%"
// //                 cy="50%"
// //                 labelLine={false}
// //                 outerRadius={150}
// //                 fill="#8884d8"
// //                 dataKey="value"
// //                 label={({ name, value }) => `${name} (${value})`}
// //               >
// //                 {data.map((entry, index) => (
// //                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
// //                 ))}
// //               </Pie>
// //               <Tooltip />
// //               <Legend />
// //             </PieChart>
// //           </ResponsiveContainer>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import { useTheme } from "../Components/theme";

// export default function Dashboard({ projets, membres })
// {
//   // Etat
//   const { theme } = useTheme();

//   // Comportement
//   const totalProjets = projets.length;
//   const projetsFinis = projets.filter((p) => p.fini === true).length;
//   const projetsNonFinis = totalProjets - projetsFinis;
//   // Affichage
//   return(
//     <div className={`w-full h-full overflow-y-auto ${theme ==='light' ? 'bg-base-200 ' : 'bg-base-800'}`}>
//       {/* Résumé du context */}
//       <div className="w-full h-[150vh] lg:h-[50vh] p-3 flex justify-around gap-3 flex-col lg:flex-row">
//         <div className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${theme ==='light' ? 'shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white' : 'bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]'}`}>
//           <span className="text-4xl text-center">Listes de tous les projets</span>
//           <span className="text-5xl font-bold">{totalProjets}</span>
//         </div>
//         <div className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl  ${theme ==='light' ? 'shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white' : 'bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]'}`}>
//           <span className="text-4xl text-center">Listes des projets terminés</span>
//           <span className="text-5xl font-bold">{projetsFinis}</span>
//         </div>
//         <div className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl  ${theme ==='light' ? 'shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white' : 'bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]'}`}>
//           <span className="text-4xl text-center">Listes des projets non terminés</span>
//           <span className="text-5xl font-bold">{projetsNonFinis}</span>
//         </div>
//       </div>

//       {/* Graphe représentant le résumé */}
//       <div className="w-full h-[100vh] lg:h-[50vh] p-3 flex justify-around gap-3 flex-col lg:flex-row">
//         <div className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${theme ==='light' ? 'shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white' : 'bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]'}`}>
//           <span className="text-4xl text-center">Listes de tous les membres</span>
//           <span className="text-5xl font-bold">{membres.length}</span>
//         </div>
//         <div className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl  ${theme ==='light' ? 'shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white' : 'bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]'}`}>
//           <span className="text-4xl text-center">Présentation graphique du résumé de projet et mebres</span>
//           <span className="text-5xl font-bold"></span>
//         </div>
//       </div>
//     </div>
//   )
// }
import { useTheme } from "../Components/theme";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard({ projets, membres }) {
  const { theme } = useTheme();

  // Calcul des statistiques
  const totalProjets = projets.length;
  const projetsFinis = projets.filter((p) => p.fini === true).length;
  const projetsNonFinis = totalProjets - projetsFinis;
  const totalMembres = membres.length;

  // Données du graphe circulaire
  const data = [
    { name: "Projets terminés", value: projetsFinis },
    { name: "Projets non terminés", value: projetsNonFinis },
    { name: "Membres", value: totalMembres },
  ];

  // Couleurs selon le thème
  const COLORS =
    theme === "light"
      ? ["#22C55E", "#EF4444", "#3B82F6"] // clair : vert, rouge, bleu
      : ["#86EFAC", "#FCA5A5", "#93C5FD"]; // sombre : teintes douces

  return (
    <div
      className={`w-full h-full overflow-y-auto ${
        theme === "light" ? "bg-base-200" : "bg-base-800"
      }`}
    >
      {/* Cartes de résumé */}
      <div className="w-full h-[150vh] lg:h-[50vh] p-3 flex justify-around gap-3 flex-col lg:flex-row">
        <div
          className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
            theme === "light"
              ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
              : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
          }`}
        >
          <span className="text-4xl text-center">Total des projets</span>
          <span className="text-5xl font-bold">{totalProjets}</span>
        </div>

        <div
          className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
            theme === "light"
              ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
              : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
          }`}
        >
          <span className="text-4xl text-center">Projets terminés</span>
          <span className="text-5xl font-bold text-green-500">{projetsFinis}</span>
        </div>

        <div
          className={`w-full h-full flex items-center justify-center space-y-7 flex-col rounded-3xl ${
            theme === "light"
              ? "shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)] bg-base-800 text-white"
              : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
          }`}
        >
          <span className="text-4xl text-center">Projets non terminés</span>
          <span className="text-5xl font-bold text-red-500">{projetsNonFinis}</span>
        </div>
      </div>

      {/* Graphique */}
      <div className="w-full h-[100vh] lg:h-[60vh] p-3 flex justify-around gap-3 flex-col lg:flex-row">
        <div
          className={`w-full h-full flex flex-col items-center justify-center rounded-3xl ${
            theme === "light"
              ? "bg-base-800 text-white shadow-[0px_2px_5px_0px_rgba(0,0,0,0.75)]"
              : "bg-base-200 text-black shadow-[0px_2px_5px_0px_rgba(255,255,255,0.75)]"
          }`}
        >
          <span className="text-3xl mb-4 text-center">
            Résumé des projets et membres
          </span>

          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius={150}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name} (${value})`}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
