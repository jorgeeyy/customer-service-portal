import React, { useState } from "react";
import TransactionRow from "./TransactionRow";

interface Transaction {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending";
  operator: string;
  departure: string;
  destination: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalPages = Math.ceil(transactions.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentTransactions = transactions.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handlePageClick = (page: number) => setCurrentPage(page);
  const handleNext = () =>
    currentPage < totalPages && setCurrentPage((p) => p + 1);
  const handlePrevious = () => currentPage > 1 && setCurrentPage((p) => p - 1);
  const handleRowsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-50">
          <tr>
            {[
              "Transaction ID",
              "Date",
              "Amount",
              "Status",
              "Bus Operator",
              "Route (From → To)",
            ].map((head) => (
              <th
                key={head}
                className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500"
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {currentTransactions.length > 0 ? (
            currentTransactions.map((txn) => (
              <TransactionRow key={txn.id} {...txn} />
            ))
          ) : (
            <tr>
              <td
                colSpan={6}
                className="px-6 py-8 text-center text-sm text-gray-500 italic"
              >
                No transactions found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={handleRowsChange}
            className="rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:ring-blue-500"
          >
            {[5, 10, 15].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => handlePageClick(num)}
              className={`px-3 py-1 text-sm rounded-md border transition-colors ${
                currentPage === num
                  ? "bg-blue-500 text-white border-blue-500"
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
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;

// import React, { useState } from "react";
// import TransactionRow from "./TransactionRow";

// interface Transaction {
//   id: string;
//   date: string;
//   amount: string;
//   status: "Paid" | "Pending";
//   operator: string;
//   departure: string;
//   destination: string;
// }

// const transactions: Transaction[] = [
//   {
//     id: "TXN12345",
//     date: "2024-07-26",
//     amount: "$50.00",
//     status: "Paid",
//     operator: "VIP Jeoun",
//     departure: "Accra",
//     destination: "Kumasi",
//   },
//   {
//     id: "TXN67890",
//     date: "2024-07-25",
//     amount: "$75.00",
//     status: "Pending",
//     operator: "Royal VVIP",
//     departure: "Accra",
//     destination: "Tamale",
//   },
//   {
//     id: "TXN24680",
//     date: "2024-07-24",
//     amount: "$30.00",
//     status: "Paid",
//     operator: "OA Transport",
//     departure: "Kumasi",
//     destination: "Bolga",
//   },
//   {
//     id: "TXN13579",
//     date: "2024-07-23",
//     amount: "$100.00",
//     status: "Paid",
//     operator: "VIP Jeoun",
//     departure: "Accra",
//     destination: "Sunyani",
//   },
//   {
//     id: "TXN98765",
//     date: "2024-07-22",
//     amount: "$45.00",
//     status: "Pending",
//     operator: "Royal VVIP",
//     departure: "Tamale",
//     destination: "Accra",
//   },
// ];

// const TransactionTable: React.FC = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [rowsPerPage, setRowsPerPage] = useState(5);

//   const totalPages = Math.ceil(transactions.length / rowsPerPage);
//   const startIndex = (currentPage - 1) * rowsPerPage;
//   const currentTransactions = transactions.slice(
//     startIndex,
//     startIndex + rowsPerPage
//   );

//   const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

//   const handlePageClick = (page: number) => setCurrentPage(page);
//   const handleNext = () =>
//     currentPage < totalPages && setCurrentPage((p) => p + 1);
//   const handlePrevious = () => currentPage > 1 && setCurrentPage((p) => p - 1);
//   const handleRowsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     setRowsPerPage(Number(e.target.value));
//     setCurrentPage(1);
//   };

//   return (
//     <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
//       <table className="min-w-full border-collapse">
//         <thead className="bg-gray-50">
//           <tr>
//             {[
//               "Transaction ID",
//               "Date",
//               "Amount",
//               "Status",
//               "Bus Operator",
//               "Route (From → To)",
//             ].map((head) => (
//               <th
//                 key={head}
//                 className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500"
//               >
//                 {head}
//               </th>
//             ))}
//           </tr>
//         </thead>

//         <tbody className="divide-y divide-gray-200">
//           {currentTransactions.map((txn) => (
//             <TransactionRow key={txn.id} {...txn} />
//           ))}
//         </tbody>
//       </table>

//       {/* Pagination Controls */}
//       <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
//         <div className="flex items-center gap-2 text-sm text-gray-600">
//           <span>Rows per page:</span>
//           <select
//             value={rowsPerPage}
//             onChange={handleRowsChange}
//             className="rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:ring-blue-500"
//           >
//             {[5, 10, 15].map((num) => (
//               <option key={num} value={num}>
//                 {num}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={handlePrevious}
//             disabled={currentPage === 1}
//             className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
//               currentPage === 1
//                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                 : "bg-blue-500 text-white hover:bg-blue-600"
//             }`}
//           >
//             Previous
//           </button>

//           {pageNumbers.map((num) => (
//             <button
//               key={num}
//               onClick={() => handlePageClick(num)}
//               className={`px-3 py-1 text-sm rounded-md border transition-colors ${
//                 currentPage === num
//                   ? "bg-blue-500 text-white border-blue-500"
//                   : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//               }`}
//             >
//               {num}
//             </button>
//           ))}

//           <button
//             onClick={handleNext}
//             disabled={currentPage === totalPages}
//             className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
//               currentPage === totalPages
//                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                 : "bg-blue-500 text-white hover:bg-blue-600"
//             }`}
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TransactionTable;
