import { Product } from '@/types';

export default function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-orange-50 ${className}`}>
      {product.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
      ) : (
        <div className="h-full w-full grid place-items-center text-6xl">{product.image}</div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/16 via-transparent to-white/10" />
    </div>
  );
}
