import React from 'react'

const Checkbox = ({ 
  id,
  checked = false, 
  onChange, 
  label,
  className = '',
  ...props 
}) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className="w-5 h-5 text-primary-600 bg-white border-2 border-gray-300 rounded focus:ring-primary-500 focus:ring-2 transition-colors duration-200"
        {...props}
      />
      {label && (
        <label 
          htmlFor={id} 
          className="text-sm font-medium text-gray-700 cursor-pointer select-none"
        >
          {label}
        </label>
      )}
    </div>
  )
}

export default Checkbox