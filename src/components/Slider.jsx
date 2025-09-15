import React from 'react'

const Slider = ({ 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  step = 1, 
  className = '',
  ...props 
}) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange([parseInt(e.target.value)])
    }
  }

  return (
    <div className={`relative ${className}`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0] || value}
        onChange={handleChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        {...props}
      />
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-webkit-slider-track {
          height: 8px;
          border-radius: 4px;
          background: linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((value[0] || value) - min) / (max - min) * 100}%, #e5e7eb ${((value[0] || value) - min) / (max - min) * 100}%, #e5e7eb 100%);
        }
        
        .slider::-moz-range-track {
          height: 8px;
          border-radius: 4px;
          background: #e5e7eb;
        }
        
        .slider::-moz-range-progress {
          height: 8px;
          border-radius: 4px;
          background: #3b82f6;
        }
      `}</style>
    </div>
  )
}

export default Slider