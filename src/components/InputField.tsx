import React from "react";

interface InputFieldProps {
  id: string;
  type: string;
  placeholder: string;
  autoComplete?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  id,
  type,
  placeholder,
  //   autoComplete,
}) => {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        // autoComplete={autoComplete}
        required
        placeholder={placeholder}
        className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-300 dark:border-slate-700 placeholder-slate-500 dark:placeholder-slate-400 text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
      />
    </div>
  );
};

export default InputField;
