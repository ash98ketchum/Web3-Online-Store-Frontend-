import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <Link to={`/product/${product.id}`}>
        <div className="relative h-64 bg-gray-100 flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 h-10 mb-2">
            {product.title}
          </h3>

          <div className="flex items-center mb-2">
            <div className="flex items-center">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm text-gray-600">{product.rating.rate}</span>
              <span className="ml-1 text-sm text-gray-400">({product.rating.count})</span>
            </div>
          </div>

          <p className="text-2xl font-bold text-gray-900 mb-3">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>

      <div className="px-4 pb-4 space-y-2">
        <Link
          to={`/product/${product.id}`}
          className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          View Details
        </Link>

        <button
          onClick={handleAddToCart}
          className="w-full bg-yellow-400 text-gray-900 py-2 rounded-lg hover:bg-yellow-500 transition-colors font-medium"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
