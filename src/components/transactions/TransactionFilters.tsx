import React from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  FunnelIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/20/solid";
import Calendar from "../ui/Calendar";

interface TransactionFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  date: string;
  setDate: (value: string) => void;
}

const TransactionFilters: React.FC<TransactionFiltersProps> = ({
  search,
  setSearch,
  status,
  setStatus,
  // date,
  setDate,
}) => {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      {/* Search Bar */}
      <div className="relative w-full md:w-1/2">
        <MagnifyingGlassIcon
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by transaction ID or amount"
          className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Right Section */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Date Picker */}
        {/* <div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div> */}
        <Calendar
          onDateSelect={(selectedDate) => {
            setDate(selectedDate);
          }}
        />
        {/* <Calendar /> */}

        {/* Status Dropdown */}
        <Menu as="div" className="relative inline-block text-left">
          <MenuButton className="inline-flex justify-center items-center gap-x-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1">
            <FunnelIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            {status === "All" ? "Filter Status" : status}
            <ChevronDownIcon
              className="h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </MenuButton>

          <MenuItems
            transition
            className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none transition data-[closed]:scale-95 data-[closed]:opacity-0"
          >
            <div className="py-1">
              {["All", "Paid", "Pending"].map((option) => (
                <MenuItem key={option}>
                  {({ focus }) => (
                    <button
                      onClick={() => setStatus(option)}
                      className={`block w-full px-4 py-2 text-left text-sm ${
                        focus ? "bg-gray-100 text-gray-900" : "text-gray-700"
                      }`}
                    >
                      {option}
                    </button>
                  )}
                </MenuItem>
              ))}
            </div>
          </MenuItems>
        </Menu>
      </div>
    </div>
  );
};

export default TransactionFilters;
