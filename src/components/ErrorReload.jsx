import { useProducts } from "../context/Api";
import { useNavigate } from "react-router-dom";
export default function ErrorReload() {
  const navigate = useNavigate();
  const { FetchAllProducts } = useProducts();
  const handleReload = () => {
    FetchAllProducts();
    navigate('/')
  };
  return (
    <div
      className="absolute inset-0 mx-auto bg-zinc-800 border-2 border-zinc-700 rounded-md shadow-2xl
            w-max h-max p-12 children:transition-colors cursor-default text-center mt-auto mb-auto"
    >
      <h2 className="text-5xl text-center font-bold text-red-500">
        No Products Found!
      </h2>
      <button
        onClick={handleReload}
        className="bg-blue-200 text-blue-500 font-bold rounded-md px-12 py-6 mt-12 text-2xl hover:text-hover"
      >
        Reload Page
      </button>
    </div>
  );
}
