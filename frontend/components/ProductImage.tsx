interface ProductImageProps {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className="aspect-square rounded-lg overflow-hidden bg-white shadow-lg">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain object-center"
      />
    </div>
  );
}
