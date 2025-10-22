import React, { useState } from "react";
import TableRow from "./TableRow";
import SearchBar from "../ui/SearchBar";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Calendar from "../ui/Calendar";

type PaymentStatus = "Paid" | "Pending";

// interface Customer {
//   name: string;
//   ticket: string;
//   contact: string;
//   route: string;
//   amount: string;
//   paymentStatus: PaymentStatus;
//   operator: string;
// }

interface Customer {
  name: string;
  ticket: string;
  contact: string;
  route: string;
  amount: string;
  paymentStatus: PaymentStatus;
  operator: string;
  date: string; // ✅ new
}

const customers: Customer[] = [
  {
    name: "Sophia Clark",
    ticket: "TK12345",
    contact: "+233 555 123 456",
    route: "Accra - Kumasi",
    amount: "₵120.00",
    paymentStatus: "Paid",
    operator: "VIP",
    date: "2025-10-08",
  },
  {
    name: "Ethan Bennett",
    ticket: "TK67890",
    contact: "+233 555 987 654",
    route: "Accra - Takoradi",
    amount: "₵85.00",
    paymentStatus: "Pending",
    operator: "OA Travel",
    date: "2025-10-09",
  },
  {
    name: "Olivia Carter",
    ticket: "TK24680",
    contact: "+233 555 246 801",
    route: "Kumasi - Tamale",
    amount: "₵150.00",
    paymentStatus: "Paid",
    operator: "STC",
    date: "2025-10-10",
  },
  {
    name: "Liam Davis",
    ticket: "TK13579",
    contact: "+233 555 135 792",
    route: "Accra - Cape Coast",
    amount: "₵60.00",
    paymentStatus: "Pending",
    operator: "Metro Mass",
    date: "2025-10-10",
  },
  {
    name: "Ava Evans",
    ticket: "TK97531",
    contact: "+233 555 975 318",
    route: "Accra - Sunyani",
    amount: "₵110.00",
    paymentStatus: "Paid",
    operator: "VIP",
    date: "2025-10-11",
  },
];

// const customers: Customer[] = [
//   {
//     name: "Sophia Clark",
//     ticket: "TK12345",
//     contact: "+233 555 123 456",
//     route: "Accra - Kumasi",
//     amount: "₵120.00",
//     paymentStatus: "Paid",
//     operator: "VIP",
//   },
//   {
//     name: "Ethan Bennett",
//     ticket: "TK67890",
//     contact: "+233 555 987 654",
//     route: "Accra - Takoradi",
//     amount: "₵85.00",
//     paymentStatus: "Pending",
//     operator: "OA Travel",
//   },
//   {
//     name: "Olivia Carter",
//     ticket: "TK24680",
//     contact: "+233 555 246 801",
//     route: "Kumasi - Tamale",
//     amount: "₵150.00",
//     paymentStatus: "Paid",
//     operator: "STC",
//   },
//   {
//     name: "Liam Davis",
//     ticket: "TK13579",
//     contact: "+233 555 135 792",
//     route: "Accra - Cape Coast",
//     amount: "₵60.00",
//     paymentStatus: "Pending",
//     operator: "Metro Mass",
//   },
//   {
//     name: "Ava Evans",
//     ticket: "TK97531",
//     contact: "+233 555 975 318",
//     route: "Accra - Sunyani",
//     amount: "₵110.00",
//     paymentStatus: "Paid",
//     operator: "VIP",
//   },
// ];

const CustomerTable: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOperator, setSelectedOperator] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const itemsPerPage = 5;

  // // ✅ Filtering logic
  // const filteredCustomers = customers.filter((c) => {
  //   const operatorMatch = selectedOperator
  //     ? c.operator === selectedOperator
  //     : true;
  //   return operatorMatch; // date filtering can be added when backend data is real
  // });

  const filteredCustomers = customers.filter((c) => {
    const operatorMatch = selectedOperator
      ? c.operator === selectedOperator
      : true;
    const dateMatch = selectedDate ? c.date === selectedDate : true;
    return operatorMatch && dateMatch;
  });

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCustomers = filteredCustomers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageClick = (page: number) => setCurrentPage(page);
  const handleNext = () =>
    currentPage < totalPages && setCurrentPage((prev) => prev + 1);
  const handlePrevious = () =>
    currentPage > 1 && setCurrentPage((prev) => prev - 1);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const operators = ["All", "VIP", "OA Travel", "STC", "Metro Mass"];

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      {/* 🔹 Filters */}
      {/* 🔹 Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-gray-200 bg-gray-50">
        {/* Left section - Search */}
        <div className="flex flex-1 min-w-[280px] max-w-lg items-center">
          <SearchBar />
        </div>

        {/* Right section - Filters */}
        <div className="flex items-center gap-4 flex-wrap">
          {/* Date Filter */}
          <div className="flex items-center gap-2">
            {/* <label className="text-sm text-gray-700 font-medium whitespace-nowrap">
              Date:
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm w-40 focus:border-blue-500 focus:ring-blue-500"
            /> */}
            <Calendar
              onDateSelect={(date) => {
                setSelectedDate(date);
                setCurrentPage(1); // reset pagination when filtering
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700 font-medium whitespace-nowrap">
              Operator:
            </label>

            <Menu as="div" className="relative inline-block w-44 text-left">
              <div>
                <MenuButton className="inline-flex w-full justify-between items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                  {selectedOperator || "All"}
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
                            setSelectedOperator(op === "All" ? "" : op);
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
        </div>
      </div>

      {/* 🔹 Table */}
      <table className="w-full text-left">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-sm font-medium text-gray-700">
              Name
            </th>
            <th className="hidden sm:table-cell px-6 py-4 text-sm font-medium text-gray-700">
              Ticket No.
            </th>
            <th className="hidden md:table-cell px-6 py-4 text-sm font-medium text-gray-700">
              Contact
            </th>
            <th className="hidden lg:table-cell px-6 py-4 text-sm font-medium text-gray-700">
              Route
            </th>
            <th className="px-6 py-4 text-sm font-medium text-gray-700">
              Amount
            </th>
            <th className="px-6 py-4 text-sm font-medium text-gray-700">
              Date
            </th>

            <th className="px-6 py-4 text-sm font-medium text-gray-700">
              Payment Status
            </th>
            <th className="px-6 py-4 text-sm font-medium text-gray-700">
              Operator
            </th>
          </tr>
        </thead>
        <tbody>
          {currentCustomers.map((c) => (
            <TableRow key={c.ticket} {...c} />
          ))}
        </tbody>
      </table>

      {/* 🔹 Pagination */}
      <div className="flex justify-end items-center gap-2 px-6 py-4 border-t border-gray-200 bg-gray-50">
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

        <div className="flex items-center gap-1">
          {pageNumbers.map((num) => (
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
        </div>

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
  );
};

export default CustomerTable;
