interface ProductInfoProps {
  name: string;
  description: string;
  price: number;
  stock: number;
  isOutOfStock: boolean;
}

export default function ProductInfo({
  name,
  description,
  price,
  stock,
  isOutOfStock,
}: ProductInfoProps) {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
      
      <div className="flex items-center space-x-4">
        <span className="text-3xl font-bold text-gray-900">
          ${price.toFixed(2)}
        </span>
        
        {isOutOfStock ? (
          <span className="px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
            Out of Stock
          </span>
        ) : (
          <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
            In Stock ({stock} available)
          </span>
        )}
      </div>

      <div className="prose prose-gray">
        <h3 className="text-lg font-semibold text-gray-900">Description</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
