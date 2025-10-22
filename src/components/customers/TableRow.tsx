import React from "react";

interface TableRowProps {
  name: string;
  ticket: string;
  contact: string;
  route: string;
  amount: string;
  paymentStatus: "Paid" | "Pending";
  operator: string;
  date: string;
}

const TableRow: React.FC<TableRowProps> = ({
  name,
  ticket,
  contact,
  route,
  amount,
  paymentStatus,
  operator,
  date,
}) => {
  const statusClasses =
    paymentStatus === "Paid"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 text-sm font-medium text-gray-900">{name}</td>
      <td className="hidden sm:table-cell px-6 py-4 text-sm text-gray-600">
        {ticket}
      </td>
      <td className="hidden md:table-cell px-6 py-4 text-sm text-gray-600">
        {contact}
      </td>
      <td className="hidden lg:table-cell px-6 py-4 text-sm text-gray-600">
        {route}
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{amount}</td>
      <td className="px-6 py-4 text-sm text-gray-600">{date}</td>
      <td className="px-6 py-4 text-sm">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusClasses}`}
        >
          {paymentStatus}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{operator}</td>
    </tr>
  );
};

export default TableRow;
