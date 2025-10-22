import React, { useState } from "react";
import Header from "../components/ui/Header";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";

interface Transaction {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending";
  operator: string;
  departure: string;
  destination: string;
}

const Transactions: React.FC = () => {
  // 🔹 Raw dataset (can later be fetched via API)
  const transactionsData: Transaction[] = [
    {
      id: "TXN12345",
      date: "2024-07-26",
      amount: "$50.00",
      status: "Paid",
      operator: "VIP Jeoun",
      departure: "Accra",
      destination: "Kumasi",
    },
    {
      id: "TXN67890",
      date: "2024-07-25",
      amount: "$75.00",
      status: "Pending",
      operator: "Royal VVIP",
      departure: "Accra",
      destination: "Tamale",
    },
    {
      id: "TXN24680",
      date: "2024-07-24",
      amount: "$30.00",
      status: "Paid",
      operator: "OA Transport",
      departure: "Kumasi",
      destination: "Bolga",
    },
    {
      id: "TXN13579",
      date: "2024-07-23",
      amount: "$100.00",
      status: "Paid",
      operator: "VIP Jeoun",
      departure: "Accra",
      destination: "Sunyani",
    },
    {
      id: "TXN98765",
      date: "2024-07-22",
      amount: "$45.00",
      status: "Pending",
      operator: "Royal VVIP",
      departure: "Tamale",
      destination: "Accra",
    },
    {
      id: "TXN54321",
      date: "2024-07-21",
      amount: "$60.00",
      status: "Paid",
      operator: "STC Ghana",
      departure: "Kumasi",
      destination: "Takoradi",
    },
    {
      id: "TXN11223",
      date: "2024-07-20",
      amount: "$85.00",
      status: "Paid",
      operator: "OA Transport",
      departure: "Accra",
      destination: "Wa",
    },
    {
      id: "TXN33445",
      date: "2024-07-19",
      amount: "$25.00",
      status: "Pending",
      operator: "VIP Jeoun",
      departure: "Bolga",
      destination: "Accra",
    },
    {
      id: "TXN55667",
      date: "2024-07-18",
      amount: "$90.00",
      status: "Paid",
      operator: "VIP Jeoun",
      departure: "Accra",
      destination: "Sunyani",
    },
    {
      id: "TXN77889",
      date: "2024-07-17",
      amount: "$40.00",
      status: "Paid",
      operator: "STC Ghana",
      departure: "Accra",
      destination: "Koforidua",
    },
  ];

  // 🔹 Filter states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [date, setDate] = useState("");

  // 🔹 Apply filters dynamically
  const filteredTransactions = transactionsData.filter((txn) => {
    const matchesSearch =
      txn.id.toLowerCase().includes(search.toLowerCase()) ||
      txn.amount.toLowerCase().includes(search.toLowerCase()) ||
      txn.operator.toLowerCase().includes(search.toLowerCase()) ||
      txn.destination.toLowerCase().includes(search.toLowerCase()) ||
      txn.departure.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "All" || txn.status === status;
    const matchesDate = !date || txn.date === date;

    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50">
      <Header />

      <main className="flex-1 px-4 py-8 md:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
            <p className="mt-1 text-gray-600">
              View and manage all transactions, both paid and pending.
            </p>
          </div>

          {/* Filters (Controlled by Parent) */}
          <TransactionFilters
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            date={date}
            setDate={setDate}
          />

          {/* Filtered Table */}
          <TransactionTable transactions={filteredTransactions} />
        </div>
      </main>
    </div>
  );
};

export default Transactions;

// import React, { useState, useEffect } from "react";
// import Header from "../components/ui/Header";
// import TransactionFilters from "../components/transactions/TransactionFilters";
// import TransactionTable from "../components/transactions/TransactionTable";

// interface Transaction {
//   id: string;
//   date: string;
//   amount: string;
//   status: "Paid" | "Pending";
//   operator: string;
//   departure: string;
//   destination: string;
// }

// const Transactions: React.FC = () => {
//   const [transactionsData, setTransactionsData] = useState<Transaction[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // 🔹 Filter states
//   const [search, setSearch] = useState("");
//   const [status, setStatus] = useState("All");
//   const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]); // Default: today

//   // 🔹 Fetch transactions by date
//   useEffect(() => {
//     const fetchTransactions = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const res = await fetch(
//           `https://your-backend-domain.com/api/transactions?date=${date}`
//         );

//         if (!res.ok) {
//           throw new Error("Failed to fetch transactions");
//         }

//         const data = await res.json();
//         setTransactionsData(data);
//       } catch (err: any) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTransactions();
//   }, [date]); // Re-fetch whenever date changes

//   // 🔹 Client-side filtering
//   const filteredTransactions = transactionsData.filter((txn) => {
//     const matchesSearch =
//       txn.id.toLowerCase().includes(search.toLowerCase()) ||
//       txn.amount.toLowerCase().includes(search.toLowerCase()) ||
//       txn.operator.toLowerCase().includes(search.toLowerCase()) ||
//       txn.departure.toLowerCase().includes(search.toLowerCase()) ||
//       txn.destination.toLowerCase().includes(search.toLowerCase());

//     const matchesStatus = status === "All" || txn.status === status;

//     return matchesSearch && matchesStatus;
//   });

//   return (
//     <div className="flex min-h-screen w-full flex-col bg-gray-50">
//       <Header />

//       <main className="flex-1 px-4 py-8 md:px-6 lg:px-10">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-8">
//             <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
//             <p className="mt-1 text-gray-600">
//               View and manage all transactions, both paid and pending.
//             </p>
//           </div>

//           <TransactionFilters
//             search={search}
//             setSearch={setSearch}
//             status={status}
//             setStatus={setStatus}
//             date={date}
//             setDate={setDate}
//           />

//           {loading ? (
//             <div className="flex justify-center py-10 text-gray-500">
//               Loading transactions...
//             </div>
//           ) : error ? (
//             <div className="text-red-500 text-center py-10">
//               {error || "Something went wrong"}
//             </div>
//           ) : (
//             <TransactionTable transactions={filteredTransactions} />
//           )}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Transactions;
