import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CalendarDaysIcon } from "@heroicons/react/24/outline";

interface CalendarProps {
  onDateSelect?: (date: string | "") => void;
}

const Calendar: React.FC<CalendarProps> = ({ onDateSelect }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleChange = (date: Date | null) => {
    setSelectedDate(date);

    if (!date) {
      onDateSelect?.(""); // clear date
      return;
    }

    // ✅ format to YYYY-MM-DD safely (no timezone shift)
    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    onDateSelect?.(localDate);
  };

  return (
    <div className="relative flex items-center">
      <CalendarDaysIcon className="absolute left-3 h-5 w-5 text-gray-400 pointer-events-none" />
      <DatePicker
        selected={selectedDate}
        onChange={handleChange}
        placeholderText="Select Date"
        dateFormat="yyyy-MM-dd"
        isClearable
        todayButton="Today"
        className="w-44 border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm text-gray-700 focus:border-blue-500 focus:ring-blue-500"
      />
    </div>
  );
};

export default Calendar;

// import React, { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { CalendarDaysIcon } from "@heroicons/react/24/outline";

// interface CalendarProps {
//   onDateSelect?: (date: string | "") => void;
// }

// const Calendar: React.FC<CalendarProps> = ({ onDateSelect }) => {
//   const [selectedDate, setSelectedDate] = useState<Date | null>(null);

//   const handleChange = (date: Date | null) => {
//     setSelectedDate(date);
//     onDateSelect?.(date ? date.toISOString().split("T")[0] : "");
//   };

//   return (
//     <div className="relative flex items-center">
//       {/* Calendar icon */}
//       <CalendarDaysIcon className="absolute left-3 h-5 w-5 text-gray-400 pointer-events-none" />

//       {/* Compact input field */}
//       <DatePicker
//         selected={selectedDate}
//         onChange={handleChange}
//         placeholderText="Select Date"
//         dateFormat="dd/MM/yyyy"
//         isClearable
//         todayButton="Today"
//         className="w-44 border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm text-gray-700 focus:border-blue-500 focus:ring-blue-500"
//       />
//     </div>
//   );
// };

// export default Calendar;

// import React, { useState } from "react";
// import { DayPicker } from "react-day-picker";
// import "react-day-picker/dist/style.css";
// import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
// import { CalendarDaysIcon } from "@heroicons/react/24/outline";

// interface CalendarProps {
//   onDateSelect?: (date: string | "") => void;
// }

// const Calendar: React.FC<CalendarProps> = ({ onDateSelect }) => {
//   const [selected, setSelected] = useState<Date>();

//   // helper to format ISO date
//   const formatDate = (date: Date) => date.toISOString().split("T")[0];

//   return (
//     <Popover className="relative">
//       {({ close }) => (
//         <>
//           {/* Button (same style as operator dropdown) */}
//           <PopoverButton className="inline-flex w-44 items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//             {selected ? selected.toLocaleDateString("en-GB") : "Select Date"}
//             <CalendarDaysIcon className="h-5 w-5 text-gray-400" />
//           </PopoverButton>

//           {/* Dropdown calendar */}
//           <PopoverPanel
//             transition
//             className="absolute z-10 mt-2 bg-white rounded-md shadow-lg ring-1 ring-black/5 p-3 data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75"
//           >
//             {/* Smaller calendar */}
//             <div className="scale-90 origin-top">
//               <DayPicker
//                 mode="single"
//                 selected={selected}
//                 onSelect={(date) => {
//                   if (date) {
//                     setSelected(date);
//                     onDateSelect?.(formatDate(date));
//                     close(); // ✅ close popover after selecting
//                   }
//                 }}
//                 className="text-sm"
//                 styles={{
//                   caption: { color: "#374151", fontWeight: 600 },
//                   day_selected: {
//                     backgroundColor: "#3B82F6",
//                     color: "white",
//                   },
//                 }}
//               />
//             </div>

//             {/* ✅ Footer actions */}
//             <div className="mt-2 flex justify-between text-xs text-gray-600 border-t pt-2">
//               <button
//                 className="hover:text-blue-600 font-medium"
//                 onClick={() => {
//                   const today = new Date();
//                   setSelected(today);
//                   onDateSelect?.(formatDate(today));
//                   close();
//                 }}
//               >
//                 Today
//               </button>
//               <button
//                 className="hover:text-red-600 font-medium"
//                 onClick={() => {
//                   setSelected(undefined);
//                   onDateSelect?.("");
//                   close();
//                 }}
//               >
//                 Clear
//               </button>
//             </div>
//           </PopoverPanel>
//         </>
//       )}
//     </Popover>
//   );
// };

// export default Calendar;
