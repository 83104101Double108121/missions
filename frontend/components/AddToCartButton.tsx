interface AddToCartButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
  isOutOfStock: boolean;
}

export default function AddToCartButton({
  onClick,
  disabled,
  isLoading,
  isOutOfStock,
}: AddToCartButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full py-4 px-6 rounded-lg text-lg font-semibold
        transition-all
        ${isOutOfStock
          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : disabled
          ? "bg-blue-400 text-white cursor-not-allowed"
          : "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer shadow-lg hover:shadow-xl"
        }
      `}
    >
      {isLoading ? (
        <span className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Adding...
        </span>
      ) : isOutOfStock ? (
        "Out of Stock"
      ) : (
        "Add to Cart"
      )}
    </button>
  );
}
