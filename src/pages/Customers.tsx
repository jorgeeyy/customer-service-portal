import React from "react";
import Header from "../components/ui/Header";
// import SearchBar from "../components/ui/SearchBar";
import CustomerTable from "../components/customers/CustomerTable";

const Customers: React.FC = () => {
  return (
    <div className="flex h-screen w-full flex-col font-sans bg-gray-50">
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Customer Search
            </h1>
            <p className="mt-1 text-gray-600">
              Search for customers using name, ticket number, or contact
              details.
            </p>
          </div>

          {/* <SearchBar /> */}
          <CustomerTable />
        </div>
      </main>
    </div>
  );
};

export default Customers;
