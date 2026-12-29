import "./productCard.css";
import { Link } from "react-router-dom";

export default function ProductCard(props) {
  const product = props.product;

  const hasDiscount = product.labelledPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.labelledPrice - product.price) / product.labelledPrice) * 100,
      )
    : 0;

  const isOutOfStock = !product.isAvailable || product.stock <= 0;

  return (
    <Link
      to={`/overview/${product.productId}`}
      className="group w-[240px] h-[310px] shrink-0 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* Image Section */}
      <div className="relative w-full h-[155px] bg-gray-100 overflow-hidden shrink-0">
        <img
          src={
            product.images?.[0] || "https://placehold.co/300x200?text=No+Image"
          }
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/300x200?text=No+Image";
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {hasDiscount && !isOutOfStock && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
            -{discountPercent}%
          </span>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Details Section */}
      <div className="p-3 flex flex-col flex-1 justify-between">
        <div className="space-y-0.5">
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider truncate">
            {product.productId}
          </p>
          <h3 className="text-sm font-semibold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-[11px] text-gray-500 line-clamp-1">
            {product.description}
          </p>
        </div>

        {/* Price, Stock & Button */}
        <div className="space-y-2 pt-1.5 border-t border-gray-100">
          <div className="flex items-end justify-between gap-1">
            <div className="flex flex-col leading-tight min-h-[30px] justify-end">
              {hasDiscount && (
                <span className="text-[10px] text-gray-400 line-through">
                  LKR {product.labelledPrice.toLocaleString()}
                </span>
              )}
              <span className="text-sm font-bold text-gray-900">
                LKR {product.price.toLocaleString()}
              </span>
            </div>

            <span
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full whitespace-nowrap ${
                isOutOfStock
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {isOutOfStock ? "Unavailable" : `${product.stock} left`}
            </span>
          </div>

          <span
            className={`block w-full text-center text-[11px] font-semibold py-1 rounded-full transition-colors ${
              isOutOfStock
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            {isOutOfStock ? "Out of Stock" : "Buy Now"}
          </span>
        </div>
      </div>
    </Link>
  );
}
