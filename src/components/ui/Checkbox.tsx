import React from "react";

interface CheckboxProps {
  id: string;
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ id, label }) => (
  <div className="flex items-center">
    <input
      id={id}
      name={id}
      type="checkbox"
      className="h-4 w-4 text-primary bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 focus:ring-primary rounded"
    />
    <label
      htmlFor={id}
      className="ml-2 block text-sm text-slate-900 dark:text-slate-300"
    >
      {label}
    </label>
  </div>
);

export default Checkbox;
