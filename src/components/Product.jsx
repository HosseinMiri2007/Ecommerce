import { useCart } from "../context/Cart";
import { useNavigate } from "react-router-dom";

export default function Product({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
  return (
    <div
      key={product.id}
      className="bg-zinc-800 border-2  border-zinc-700 rounded-xl shadow-xl hover:scale-105 transition-all
               duration-300 overflow-hidden flex flex-col p-2"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 w-full object-cover"
        onClick={() => navigate(`/productdetail/${product.id}`)}
      />
      <div className="p-4 flex flex-col justify-between flex-grow">
        <h2 className="text-lg font-semibold mb-1">{product.title}</h2>
        <p className="text-sm text-neutral-400 line-clamp-2 mb-3">
          {product.description}
        </p>
        <div className="flex justify-between text-xs text-neutral-500 my-5 ">
          <span className="bg-blue-200  text-zinc-900 px-3 py-1 rounded-md">
            {product.category}
          </span>
          <span className="text-zinc-300">
            <span
              className={`${
                product.stock >= 50
                  ? "bg-green-300 text-zinc-900"
                  : product.stock >= 20
                  ? "bg-yellow-100 text-zinc-900"
                  : "bg-red-300 text-zinc-900"
              } mr-2 p-2 rounded-md`}
            >
              {product.stock}
            </span>
            in stock
          </span>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-xl font-bold text-green-300">
            ${product.price}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-500 hover:bg-blue-600 text-white 
            text-sm px-4 py-1 rounded-md transition-all hover:scale-110"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
