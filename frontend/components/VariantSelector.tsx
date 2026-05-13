import { VariantOption } from "@/types";

interface VariantSelectorProps {
  label: string;
  options: VariantOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function VariantSelector({
  label,
  options,
  selectedValue,
  onChange,
  disabled = false,
}: VariantSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onChange(option.value)}
            disabled={disabled}
            className={`
              px-4 py-2 rounded-md border-2 transition-all
              ${selectedValue === option.value
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
          >
            {option.displayName}
          </button>
        ))}
      </div>
    </div>
  );
}
