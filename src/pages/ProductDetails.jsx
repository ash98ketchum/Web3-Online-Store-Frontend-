import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      });
    }
  };

  const handleBuyNow = () => {
    if (product) {
      navigate(`/checkout/${product.id}`);
    }
  };

  if (loading) return <Loader />;
  if (!product) return <div className="text-center mt-10">Product not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">

            {/* Image Section */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-96 object-contain"
              />
            </div>

            {/* Details Section */}
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>

              <div className="flex items-center mb-4">
                <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded">
                  <span className="font-semibold">{product.rating.rate}</span>
                  <Star className="h-4 w-4 ml-1 fill-current" />
                </div>
                <span className="ml-3 text-gray-600">
                  {product.rating.count.toLocaleString()} ratings
                </span>
              </div>

              <div className="border-t border-b border-gray-200 py-4 mb-4">
                <p className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Category</h2>
                <p className="text-gray-700 capitalize">{product.category}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Buttons */}
              <div className="mt-auto space-y-3">
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-orange-500 text-white py-3 rounded-lg 
                             hover:bg-orange-600 transition-colors font-semibold text-lg"
                >
                  Buy Now
                </button>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg 
                             hover:bg-yellow-500 transition-colors font-semibold text-lg 
                             flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
