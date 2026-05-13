interface QuantitySelectorProps {
  quantity: number;
  maxQuantity: number;
  onChange: (quantity: number) => void;
  disabled?: boolean;
}

export default function QuantitySelector({
  quantity,
  maxQuantity,
  onChange,
  disabled = false,
}: QuantitySelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Quantity
      </label>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onChange(quantity - 1)}
          disabled={disabled || quantity <= 1}
          className={`
            w-10 h-10 rounded-md border-2 border-gray-300
            flex items-center justify-center text-xl font-bold
            transition-all
            ${disabled || quantity <= 1
              ? "opacity-50 cursor-not-allowed"
              : "hover:border-gray-400 hover:bg-gray-50 cursor-pointer"
            }
          `}
        >
          -
        </button>
        
        <span className="w-12 text-center text-xl font-semibold">
          {quantity}
        </span>
        
        <button
          onClick={() => onChange(quantity + 1)}
          disabled={disabled || quantity >= maxQuantity}
          className={`
            w-10 h-10 rounded-md border-2 border-gray-300
            flex items-center justify-center text-xl font-bold
            transition-all
            ${disabled || quantity >= maxQuantity
              ? "opacity-50 cursor-not-allowed"
              : "hover:border-gray-400 hover:bg-gray-50 cursor-pointer"
            }
          `}
        >
          +
        </button>
        
        <span className="text-sm text-gray-500 ml-2">
          (Max: {maxQuantity})
        </span>
      </div>
    </div>
  );
}
