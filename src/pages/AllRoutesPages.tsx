import React, { useState } from "react";
import Header from "../components/ui/Header";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

interface Route {
  operator: string;
  departure: string;
  destination: string;
  time: string;
  amount: string;
}

const routes: Route[] = [
  {
    operator: "Greyhound",
    departure: "Kumasi",
    destination: "Accra",
    time: "6:30 AM",
    amount: "$25",
  },
  {
    operator: "BoltBus",
    departure: "Kumasi",
    destination: "Tamale",
    time: "7:00 AM",
    amount: "$22",
  },
  {
    operator: "FlixBus",
    departure: "Accra",
    destination: "Bolga",
    time: "8:00 AM",
    amount: "$28",
  },
  {
    operator: "Megabus",
    departure: "Takoradi",
    destination: "Accra",
    time: "9:30 AM",
    amount: "$35",
  },
  {
    operator: "Greyhound",
    departure: "Accra",
    destination: "Kumasi",
    time: "10:00 AM",
    amount: "$38",
  },
  {
    operator: "Jefferson Lines",
    departure: "Accra",
    destination: "Wa",
    time: "11:15 AM",
    amount: "$45",
  },
  {
    operator: "Metro Express",
    departure: "Damongo",
    destination: "Accra",
    time: "12:00 PM",
    amount: "$40",
  },
  {
    operator: "VIP Bus",
    departure: "Bolga",
    destination: "Takoradi",
    time: "1:45 PM",
    amount: "$42",
  },
  {
    operator: "OA Transport",
    departure: "Nigeria",
    destination: "Accra",
    time: "2:30 PM",
    amount: "$55",
  },
  {
    operator: "STC Ghana",
    departure: "Hohoe",
    destination: "Accra",
    time: "4:00 PM",
    amount: "$48",
  },
];

const AllRoutesPage: React.FC = () => {
  const [selectedOperator, setSelectedOperator] = useState("All Operators");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const filteredRoutes =
    selectedOperator === "All Operators"
      ? routes
      : routes.filter((r) => r.operator === selectedOperator);

  const totalPages = Math.ceil(filteredRoutes.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRoutes = filteredRoutes.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePageClick = (page: number) => setCurrentPage(page);
  const handleNext = () =>
    currentPage < totalPages && setCurrentPage((p) => p + 1);
  const handlePrevious = () => currentPage > 1 && setCurrentPage((p) => p - 1);

  const operators = [
    "All Operators",
    ...Array.from(new Set(routes.map((r) => r.operator))),
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f6f7f8] font-display text-slate-800">
      <Header />

      <main className="flex-grow">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Routes by Price
            </h1>
            <p className="mt-2 text-lg text-slate-600">
              Streamlined view of routes for quick pricing details.
            </p>
          </div>

          {/* Filter */}
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center mb-6">
            <label
              htmlFor="operator-filter"
              className="font-medium text-slate-700"
            >
              Filter by Operator:
            </label>
            <div className="relative w-full sm:max-w-xs">
              <Menu as="div" className="relative inline-block w-full text-left">
                <div>
                  <MenuButton className="inline-flex w-full justify-between items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#137fec] focus:ring-offset-2">
                    {selectedOperator}
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="h-5 w-5 text-gray-400"
                    />
                  </MenuButton>
                </div>

                <MenuItems
                  transition
                  className="absolute z-10 mt-2 w-full origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none transition data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-100 data-[enter]:ease-out data-[leave]:duration-75 data-[leave]:ease-in"
                >
                  <div className="py-1 max-h-60 overflow-y-auto">
                    {operators.map((op) => (
                      <MenuItem key={op}>
                        {({ focus }) => (
                          <button
                            onClick={() => {
                              setSelectedOperator(op);
                              setCurrentPage(1);
                            }}
                            className={`block w-full px-4 py-2 text-left text-sm ${
                              focus
                                ? "bg-gray-100 text-gray-900"
                                : "text-gray-700"
                            }`}
                          >
                            {op}
                          </button>
                        )}
                      </MenuItem>
                    ))}
                  </div>
                </MenuItems>
              </Menu>
            </div>
            {/* <div className="relative w-full sm:max-w-xs">
              <select
                id="operator-filter"
                value={selectedOperator}
                onChange={(e) => {
                  setSelectedOperator(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 text-sm text-slate-900 font-medium shadow-sm hover:shadow-md focus:border-[#137fec] focus:ring-[#137fec] transition-all"
              >
                {operators.map((op) => (
                  <option key={op}>{op}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                expand_more
              </span>
            </div> */}
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-center">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Bus Operator
                    </th>
                    <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Departure
                    </th>
                    <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Destination
                    </th>
                    <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Time
                    </th>
                    <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {currentRoutes.map((route, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                        {route.operator}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                        {route.departure}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                        {route.destination}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                        {route.time}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-[#137fec]">
                        {route.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-200 bg-slate-50">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#137fec] text-white hover:bg-blue-600"
                }`}
              >
                Previous
              </button>

              {pageNumbers.map((num) => (
                <button
                  key={num}
                  onClick={() => handlePageClick(num)}
                  className={`px-3 py-1 text-sm rounded-md border transition-colors ${
                    currentPage === num
                      ? "bg-[#137fec] text-white border-[#137fec]"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#137fec] text-white hover:bg-blue-600"
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AllRoutesPage;

// import React, { useState } from "react";
// import Header from "../components/ui/Header";

// interface Route {
//   operator: string;
//   destination: string;
//   departure: string;
//   amount: string;
// }

// const routes: Route[] = [
//   {
//     operator: "Greyhound",
//     destination: "Accra",
//     departure: "Kumasi",
//     amount: "$25",
//   },
//   {
//     operator: "BoltBus",
//     destination: "Tamale",
//     departure: "Kumasi",
//     amount: "$22",
//   },
//   {
//     operator: "FlixBus",
//     destination: "Bolga",
//     departure: "Accra",
//     amount: "$28",
//   },
//   {
//     operator: "Megabus",
//     destination: "Accra",
//     departure: "Takoradi",
//     amount: "$35",
//   },
//   {
//     operator: "Greyhound",
//     destination: "Kumasi",
//     departure: "Accra",
//     amount: "$38",
//   },
//   {
//     operator: "Jefferson Lines",
//     destination: "Wa",
//     departure: "Accra",
//     amount: "$45",
//   },
//   {
//     operator: "Metro Express",
//     destination: "Accra",
//     departure: "Damongo",
//     amount: "$40",
//   },
//   {
//     operator: "VIP Bus",
//     destination: "Takoradi",
//     departure: "Bolga",
//     amount: "$42",
//   },
//   {
//     operator: "OA Transport",
//     destination: "Accra",
//     departure: "Nigeria",
//     amount: "$55",
//   },
//   {
//     operator: "STC Ghana",
//     destination: "Accra",
//     departure: "Hohoe",
//     amount: "$48",
//   },
// ];

// const AllRoutesPage: React.FC = () => {
//   const [selectedOperator, setSelectedOperator] = useState("All Operators");
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 5;

//   const filteredRoutes =
//     selectedOperator === "All Operators"
//       ? routes
//       : routes.filter((r) => r.operator === selectedOperator);

//   const totalPages = Math.ceil(filteredRoutes.length / rowsPerPage);
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const currentRoutes = filteredRoutes.slice(
//     startIndex,
//     startIndex + rowsPerPage
//   );

//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   const handlePageClick = (page: number) => setCurrentPage(page);
//   const handleNext = () =>
//     currentPage < totalPages && setCurrentPage((p) => p + 1);
//   const handlePrevious = () => currentPage > 1 && setCurrentPage((p) => p - 1);

//   const operators = [
//     "All Operators",
//     ...Array.from(new Set(routes.map((r) => r.operator))),
//   ];

//   return (
//     <div className="flex min-h-screen w-full flex-col bg-[#f6f7f8] font-display text-slate-800">
//       <Header />
//       {/* Main Content */}
//       <main className="flex-grow">
//         <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//           {/* Title */}
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//               Routes by Price
//             </h1>
//             <p className="mt-2 text-lg text-slate-600">
//               Streamlined view of routes for quick pricing details.
//             </p>
//           </div>

//           {/* Filter */}
//           <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center mb-6">
//             <label
//               htmlFor="operator-filter"
//               className="font-medium text-slate-700"
//             >
//               Filter by Operator:
//             </label>
//             <div className="relative w-full sm:max-w-xs">
//               <select
//                 id="operator-filter"
//                 value={selectedOperator}
//                 onChange={(e) => {
//                   setSelectedOperator(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 text-sm text-slate-900 shadow-sm focus:border-[#137fec] focus:ring-[#137fec]"
//               >
//                 {operators.map((op) => (
//                   <option key={op}>{op}</option>
//                 ))}
//               </select>
//               <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
//                 expand_more
//               </span>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-slate-200">
//                 <thead className="bg-slate-50 text-center">
//                   <tr>
//                     <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                       Bus Operator
//                     </th>
//                     <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                       Departure
//                     </th>
//                     <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                       Destination
//                     </th>
//                     <th className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-slate-500">
//                       Amount
//                     </th>
//                     <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
//                       Action
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-200 bg-white">
//                   {currentRoutes.map((route, i) => (
//                     <tr key={i} className="hover:bg-slate-50 transition-colors">
//                       <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
//                         {route.operator}
//                       </td>
//                       <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
//                         {route.destination}
//                       </td>
//                       <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
//                         {route.departure}
//                       </td>
//                       <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-[#137fec]">
//                         {route.amount}
//                       </td>
//                       <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
//                         <a
//                           href="#"
//                           className="rounded bg-[#137fec] px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-600"
//                         >
//                           View
//                         </a>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Pagination */}
//             <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-200 bg-slate-50">
//               <button
//                 onClick={handlePrevious}
//                 disabled={currentPage === 1}
//                 className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
//                   currentPage === 1
//                     ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                     : "bg-[#137fec] text-white hover:bg-blue-600"
//                 }`}
//               >
//                 Previous
//               </button>

//               {pageNumbers.map((num) => (
//                 <button
//                   key={num}
//                   onClick={() => handlePageClick(num)}
//                   className={`px-3 py-1 text-sm rounded-md border transition-colors ${
//                     currentPage === num
//                       ? "bg-[#137fec] text-white border-[#137fec]"
//                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//                   }`}
//                 >
//                   {num}
//                 </button>
//               ))}

//               <button
//                 onClick={handleNext}
//                 disabled={currentPage === totalPages}
//                 className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
//                   currentPage === totalPages
//                     ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                     : "bg-[#137fec] text-white hover:bg-blue-600"
//                 }`}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AllRoutesPage;
