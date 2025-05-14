// import React, { useEffect, useState } from 'react';
// import { FaShoppingCart } from 'react-icons/fa';

// import { fetchCompanies } from '../../../features/app-settings/services/app-settings-service';

// const Header = () => {
//   const [company, setCompany] = useState({ title: '', logo: '' });

//   useEffect(() => {
//     const getCompanyData = async () => {
//       try {
//         const data = await fetchCompanies();
//         if (data && data.length > 0) {
//           setCompany({
//             title: data[0].title,
//             logo: data[0].logo, 
//           });
//         }
//       } catch (error) {
//         console.error('Failed to fetch company info:', error);
//       }
//     };

//     getCompanyData();
//   }, []);

//   return (
//     <div className="px-4">
//       <header className="flex items-center justify-between p-4 bg-white text-black flex-wrap">
//         <div className="flex items-center flex-grow md:flex-grow-0">
//           {company.logo && (
//             <img
//               src={company.logo}
//               alt="Logo"
//               className="h-12 mr-4 md:mr-9"
//             />
//           )}
//           <span className="text-2xl md:text-3xl font-bold">
//             <span className="text-title">{company.title?.split(' ')[0]}</span>{" "}
//             <span className="text-black">{company.title?.split(' ')[1]}</span>
//           </span>
//         </div>

//         <div className="flex items-center space-x-4 mt-4 md:mt-0">
//           <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 text-sm md:text-base">
//             Download Price List
//           </button>
//           <button className="flex items-center bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm md:text-base">
//             <FaShoppingCart className="mr-2" />
//             0
//           </button>
//         </div>
//       </header>

//       <div className="w-full bg-white">
//         <Marquee text="Welcome to Merit Crackers! Viruthunagar." />
//       </div>

//       <br />
//       <Navbar />
//     </div>
//   );
// };

// export default Header;
