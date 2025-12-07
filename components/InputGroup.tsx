import React from 'react';

interface InputGroupProps {
  label: string;
  prefix?: string;
  suffix?: React.ReactNode;
  value: string | number;
  onChange: (val: string) => void;
  type?: 'text' | 'number';
  placeholder?: string;
  step?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({
  label,
  prefix,
  suffix,
  value,
  onChange,
  type = 'text',
  placeholder = '0,00',
  step
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-gray-600 text-sm font-medium">{label}</label>
      <div className="flex items-center border border-gray-300 rounded bg-white overflow-hidden focus-within:ring-2 focus-within:ring-red-800 focus-within:border-transparent transition-all">
        {prefix && (
          <div className="bg-gray-100 text-gray-500 px-4 py-2.5 font-medium select-none border-r border-gray-200">
            {prefix}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          step={step}
          className="flex-1 px-4 py-2.5 outline-none text-gray-800 w-full min-w-0"
        />
        {suffix && (
          <div className="bg-white border-l border-gray-200">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
};

export default InputGroup;