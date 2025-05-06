// import { useEffect, useState } from "react";
// import DataTable from "react-data-table-component";
// import { Pencil, Trash2 } from "lucide-react";
// import Swal from "sweetalert2";
// import useAppSettings from "../hooks/use-app-settings";

// export default function AppSettingsDisplay() {
//   const {
//     headers,
//     deleteHeader,
//     setEditingHeader,
//     setFormVisible,
//     setMode,
//   } = useAppSettings();

//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (Array.isArray(headers)) {
//       setLoading(false);
//       console.log("Fetched headers:", headers);
//     }
//   }, [headers]);

//   const handleEdit = (header) => {
//     setEditingHeader(header);
//     setMode("edit");
//     setFormVisible(true);
//   };

//   const handleDelete = (header) => {
//     Swal.fire({
//       title: "Are you sure?",
//       html: `<strong>${header.title}</strong> will be permanently deleted.`,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!",
//     }).then(async (result) => {
//       if (result.isConfirmed) {
//         try {
//           await deleteHeader(header.id);
//           Swal.fire({
//             icon: "success",
//             title: "Deleted!",
//             html: `<strong>${header.title}</strong> has been deleted.`,
//             confirmButtonText: "OK",
//           });
//         } catch (error) {
//           Swal.fire({
//             icon: "error",
//             title: "Cannot Delete",
//             text:
//               error?.message ||
//               "This setting cannot be deleted due to a server error.",
//           });
//         }
//       }
//     });
//   };

//   const columns = [
//     {
//       name: "Title",
//       selector: (row) => row.title,
//       sortable: true,
//     },
//     {
//       name:  <div className="w-full text-center font-bold">Logo</div>,
//       selector: (row) => row.logo,
//       cell: (row) =>
//         row.logo ? (
//           <div className="flex justify-center items-center w-full">
//             <img
//               src={row.logo}
//               alt="logo"
//               className="w-[60px] h-[60px] object-cover rounded"
//             />
//           </div>
//         ) : (
//           <div className="text-gray-400 italic w-full text-center">No logo</div>
//         ),
//     },
//     {
//       name: <div className="w-full text-right font-bold">Actions</div>,
//       cell: (row) => (
//         <div className="flex justify-end items-center space-x-3 w-full">
//           <button
//             onClick={() => handleEdit(row)}
//             className="text-blue-600 hover:text-blue-800 transition"
//             title="Edit"
//           >
//             <Pencil size={22} />
//           </button>
//           <button
//             onClick={() => handleDelete(row)}
//             className="text-red-600 hover:text-red-800 transition"
//             title="Delete"
//           >
//             <Trash2 size={22} />
//           </button>
//         </div>
//       ),
//       ignoreRowClick: true,
//     },
//   ];

//   if (loading) return <p className="text-gray-500">Loading settings...</p>;

//   return (
//     <div className="mt-8 bg-white p-4 rounded-md shadow-lg w-full overflow-x-auto">
//       <DataTable
//         columns={columns}
//         data={headers}
//         pagination
//         paginationPerPage={5}
//         paginationRowsPerPageOptions={[5, 10, 15, 20]}
//         highlightOnHover
//         striped
//         responsive
//         noHeader
//         customStyles={{
//           headCells: {
//             style: {
//               backgroundColor: "#374151",
//               color: "white",
//               fontWeight: "700",
//               fontSize: "15px",
//               paddingLeft: "20px",
//               paddingRight: "20px",
//             },
//           },
//           rows: {
//             style: {
//               minHeight: "60px",
//             },
//           },
//         }}
//       />
//     </div>
//   );
// }
