import React from 'react'

const Input = ({ 
  type = 'text', 
  placeholder = '', 
  value, 
  onChange, 
  className = '',
  readOnly = false,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200'
  const readOnlyClasses = readOnly ? 'bg-gray-50 cursor-default' : 'bg-white'
  
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className={`${baseClasses} ${readOnlyClasses} ${className}`}
      {...props}
    />
  )
}

export default Input