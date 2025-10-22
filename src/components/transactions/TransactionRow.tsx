import React from "react";

interface TransactionRowProps {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending";
  operator: string;
  departure: string;
  destination: string;
}

const TransactionRow: React.FC<TransactionRowProps> = ({
  id,
  date,
  amount,
  status,
  operator,
  departure,
  destination,
}) => {
  const colorClasses =
    status === "Paid"
      ? "bg-green-100 text-green-800"
      : "bg-yellow-100 text-yellow-800";

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      {/* Transaction ID */}
      <td className="px-6 py-4 text-sm font-medium text-gray-900 text-center">
        {id}
      </td>

      {/* Date */}
      <td className="px-6 py-4 text-sm text-gray-600 text-center">{date}</td>

      {/* Amount */}
      <td className="px-6 py-4 text-sm text-gray-600 text-center">{amount}</td>

      {/* Status */}
      <td className="px-6 py-4 text-sm text-center">
        <span
          className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses}`}
        >
          {status}
        </span>
      </td>

      {/* Bus Operator */}
      <td className="px-6 py-4 text-sm font-medium text-gray-700 text-center">
        {operator}
      </td>

      {/* Route (Departure → Destination) */}
      <td className="px-6 py-4 text-sm text-gray-600 text-center">
        {departure} → {destination}
      </td>
    </tr>
  );
};

export default TransactionRow;

// import React from "react";

// interface TransactionRowProps {
//   id: string;
//   date: string;
//   customer: string;
//   amount: string;
//   status: "Paid" | "Pending";
//   operator: string;
// }

// const TransactionRow: React.FC<TransactionRowProps> = ({
//   id,
//   date,
//   // customer,
//   amount,
//   status,
//   operator,
// }) => {
//   const colorClasses =
//     status === "Paid"
//       ? "bg-green-100 text-green-800"
//       : "bg-yellow-100 text-yellow-800";

//   return (
//     <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
//       <td className="px-6 py-4 text-sm font-medium text-gray-900">{id}</td>
//       <td className="px-6 py-4 text-sm text-gray-600">{date}</td>
//       {/* <td className="px-6 py-4 text-sm text-gray-600">{customer}</td> */}
//       <td className="px-6 py-4 text-sm text-gray-600">{amount}</td>
//       <td className="px-6 py-4 text-sm">
//         <span
//           className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses}`}
//         >
//           {status}
//         </span>
//       </td>
//       <td className="px-6 py-4 text-sm text-gray-700 font-medium">
//         {operator}
//       </td>
//     </tr>
//   );
// };

// export default TransactionRow;

// // import React from "react";

// // interface TransactionRowProps {
// //   id: string;
// //   date: string;
// //   customer: string;
// //   amount: string;
// //   status: "Paid" | "Pending";
// // }

// // const TransactionRow: React.FC<TransactionRowProps> = ({
// //   id,
// //   date,
// //   customer,
// //   amount,
// //   status,
// // }) => {
// //   const colorClasses =
// //     status === "Paid"
// //       ? "bg-green-100 text-green-800"
// //       : "bg-yellow-100 text-yellow-800";

// //   return (
// //     <tr className="border-b border-gray-200">
// //       <td className="px-6 py-4 text-sm font-medium text-gray-900">{id}</td>
// //       <td className="px-6 py-4 text-sm text-gray-600">{date}</td>
// //       <td className="px-6 py-4 text-sm text-gray-600">{customer}</td>
// //       <td className="px-6 py-4 text-sm text-gray-600">{amount}</td>
// //       <td className="px-6 py-4 text-sm">
// //         <span
// //           className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses}`}
// //         >
// //           {status}
// //         </span>
// //       </td>
// //       <td className="px-6 py-4 text-right text-sm font-medium">
// //         <a href="#" className="text-blue-600 hover:text-blue-700">
// //           View
// //         </a>
// //       </td>
// //     </tr>
// //   );
// // };

// // export default TransactionRow;
